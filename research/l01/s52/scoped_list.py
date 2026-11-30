"""Research sandbox: trusted tenant scope supplied by caller; not authorization."""

# SQL identifiers and optional predicates come only from this internal allowlist.
_RESOURCES = {
    'products': ('products', 'id, name', '', ()),
    'orders': ('orders', 'id, total_cents, status', '', ()),
    'paid_orders': ('orders', 'id, total_cents, status', ' AND status = ?', ('paid',)),
}


def _list_scoped(db, resource, tenant_id, *, after, limit):
    if not isinstance(tenant_id, str) or not tenant_id:
        raise ValueError("tenant scope required")
    if type(after) is not int or not 0 <= after <= 2**63 - 1 or type(limit) is not int or not 1 <= limit <= 50:
        raise ValueError("invalid pagination")
    table, fields, predicate, params = _RESOURCES[resource]
    return db.execute(
        f"SELECT {fields} FROM {table} WHERE tenant_id = ? AND id > ?{predicate} ORDER BY id LIMIT ?",
        (tenant_id, after, *params, limit),
    ).fetchall()


def list_products(db, tenant_id, *, after=0, limit=20):
    return _list_scoped(db, 'products', tenant_id, after=after, limit=limit)


def list_orders(db, tenant_id, *, after=0, limit=20):
    return _list_scoped(db, 'orders', tenant_id, after=after, limit=limit)


def list_paid_orders(db, tenant_id, *, after=0, limit=20):
    return _list_scoped(db, 'paid_orders', tenant_id, after=after, limit=limit)
