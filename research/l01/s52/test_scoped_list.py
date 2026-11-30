import sqlite3
import unittest
from scoped_list import list_products, list_orders, list_paid_orders


class ListsTest(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.executescript("""
            CREATE TABLE products (tenant_id TEXT, id INTEGER, name TEXT,
                PRIMARY KEY (tenant_id, id));
            INSERT INTO products VALUES ('A',1,'pen'), ('A',3,'book'),
                ('A',7,'bag'), ('B',1,'other'), ('B',2,'hidden');
            CREATE TABLE orders (tenant_id TEXT, id INTEGER, total_cents INTEGER,
                status TEXT, internal_note TEXT, PRIMARY KEY (tenant_id, id));
            INSERT INTO orders VALUES ('A',1,500,'paid','private A'),
                ('A',4,800,'open','private A'), ('B',1,999,'paid','private B');
        """)

    def test_tenant_scope(self):
        self.assertEqual(list_products(self.db, 'A'), [(1,'pen'),(3,'book'),(7,'bag')])
        self.assertEqual(list_products(self.db, 'B'), [(1,'other'),(2,'hidden')])

    def test_pagination(self):
        first = list_products(self.db, 'A', limit=2)
        self.assertEqual(first, [(1,'pen'),(3,'book')])
        self.assertEqual(list_products(self.db, 'A', after=first[-1][0]), [(7,'bag')])
        self.assertEqual(list_products(self.db, 'A', after=7), [])

    def test_bound_tenant(self):
        self.assertEqual(list_products(self.db, "A' OR 1=1 --"), [])

    def test_invalid_arguments(self):
        for kwargs in ({'limit':0},{'limit':101},{'limit':True},{'after':-1},{'after':'0'}):
            with self.subTest(kwargs=kwargs), self.assertRaises(ValueError):
                list_products(self.db, 'A', **kwargs)
        with self.assertRaises(ValueError):
            list_products(self.db, '')

    def test_order_scope_and_projection(self):
        self.assertEqual(list_orders(self.db, 'A'), [(1,500,'paid'),(4,800,'open')])
        self.assertEqual(list_orders(self.db, 'B'), [(1,999,'paid')])

    def test_order_pagination(self):
        first = list_orders(self.db, 'A', limit=1)
        self.assertEqual(first, [(1,500,'paid')])
        self.assertEqual(list_orders(self.db, 'A', after=first[-1][0]), [(4,800,'open')])
        self.assertEqual(list_orders(self.db, 'A', after=4), [])

    def test_order_invalid_arguments_and_bound_tenant(self):
        self.assertEqual(list_orders(self.db, "A' OR 1=1 --"), [])
        for kwargs in ({'limit':0},{'limit':101},{'limit':True},{'after':-1},{'after':'0'}):
            with self.subTest(kwargs=kwargs), self.assertRaises(ValueError):
                list_orders(self.db, 'A', **kwargs)
        with self.assertRaises(ValueError):
            list_orders(self.db, '')

    def test_paid_filter_before_limit(self):
        self.db.executemany("INSERT INTO orders VALUES (?,?,?,?,?)", [
            ('A',6,100,'cancelled','private'), ('A',8,200,'paid','private'),
            ('A',9,300,'paid','private'), ('B',8,400,'paid','private'),
        ])
        self.assertEqual(list_paid_orders(self.db, 'A', limit=2), [(1,500,'paid'),(8,200,'paid')])
        self.assertEqual(list_paid_orders(self.db, 'A', after=8, limit=2), [(9,300,'paid')])
        self.assertEqual(list_paid_orders(self.db, 'A', after=9), [])

    def test_paid_scope_and_projection(self):
        self.assertEqual(list_paid_orders(self.db, 'A'), [(1,500,'paid')])
        self.assertEqual(list_paid_orders(self.db, 'B'), [(1,999,'paid')])
        self.assertEqual(list_paid_orders(self.db, 'C'), [])
        self.assertEqual(list_paid_orders(self.db, "A' OR 1=1 --"), [])

    def test_paid_invalid_arguments(self):
        for kwargs in ({'limit':0},{'limit':101},{'limit':True},{'after':-1},{'after':'0'}):
            with self.subTest(kwargs=kwargs), self.assertRaises(ValueError):
                list_paid_orders(self.db, 'A', **kwargs)
        with self.assertRaises(ValueError):
            list_paid_orders(self.db, '')

    def test_shared_page_size_policy(self):
        for method in (list_products, list_orders, list_paid_orders):
            with self.subTest(method=method.__name__):
                self.assertEqual(method(self.db, 'A', limit=50),
                                 method(self.db, 'A'))
                for limit in (51, 100):
                    with self.assertRaises(ValueError):
                        method(self.db, 'A', limit=limit)

    def test_cursor_integer_boundary(self):
        for method in (list_products, list_orders, list_paid_orders):
            with self.subTest(method=method.__name__):
                self.assertEqual(method(self.db, 'A', after=2**63-1), [])
                for cursor in (2**63, 2**100):
                    with self.assertRaises(ValueError):
                        method(self.db, 'A', after=cursor)


if __name__ == '__main__':
    unittest.main()
