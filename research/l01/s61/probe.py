"""Compare the observable outputs of three read strategies on one static fixture."""
import sqlite3
from contextlib import closing

import scoped_list


def observe(db, label, read, expected_ids, expected_reads):
    statements = []
    db.set_trace_callback(statements.append)
    try:
        ids = [row[0] for row in read()]
    finally:
        db.set_trace_callback(None)
    reads = sum(sql.lstrip().upper().startswith("SELECT ") for sql in statements)
    if (ids, reads) != (expected_ids, expected_reads):
        raise AssertionError((label, ids, reads, expected_ids, expected_reads))
    print(f"{label}: ids={ids}, SELECTs={reads}")


def read_paid_across_pages(db):
    matches = []
    after = 0
    while len(matches) < 2:
        page = scoped_list.list_orders(db, "A", after=after, limit=2)
        matches.extend(row for row in page if row[2] == "paid")
        if len(page) < 2:
            break
        after = page[-1][0]
    return matches[:2]


with closing(sqlite3.connect(":memory:")) as db:
    db.execute("CREATE TABLE orders (tenant_id TEXT, id INTEGER, total_cents INTEGER, status TEXT)")
    db.executemany("INSERT INTO orders VALUES (?, ?, ?, ?)", [
        ("A", 1, 500, "paid"), ("A", 4, 800, "open"), ("A", 6, 100, "cancelled"),
        ("A", 8, 200, "paid"), ("A", 9, 300, "paid"), ("B", 2, 400, "paid"),
    ])
    observe(db, "filter one visible page",
            lambda: [r for r in scoped_list.list_orders(db, "A", limit=2) if r[2] == "paid"],
            [1], 1)
    observe(db, "scan generic pages", lambda: read_paid_across_pages(db), [1, 8], 2)
    if hasattr(scoped_list, "list_paid_orders"):
        observe(db, "read a paid page", lambda: scoped_list.list_paid_orders(db, "A", limit=2),
                [1, 8], 1)
    else:
        print("read a paid page: capability absent in this source revision")
