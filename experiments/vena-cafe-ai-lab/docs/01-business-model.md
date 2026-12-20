# 01 — VENA CAFE business model (experimental reference)

## Purpose

Represent a small cafe as a complete but bounded business system so model experiments are grounded in business outcomes rather than isolated algorithms.

This is an experimental reference model. It is not a verified copy of VENA CAFE's current production configuration. Prices, menu, staffing, volumes, recipes and financial values must be supplied or approved before any claim about the real venue is made.

## Business actors

- Guest/customer: browses menu, orders, pays, receives items and may provide feedback.
- Cashier/service staff: assists ordering, confirms eligible orders and serves guests.
- Barista: prepares beverage items at the bar station.
- Kitchen staff: prepares food items at the kitchen station.
- Shift lead: resolves exceptions, overrides and operational bottlenecks.
- Owner/operator: defines menu, prices, staffing, operating hours and commercial policies.
- Platform: records orders/events, exposes authorized context, runs recommendations and logs decisions.

## Value and revenue streams

- On-premise food and beverage sales.
- Takeaway and delivery orders.
- Add-ons and option groups.
- Repeat visits and membership benefits.
- Event, group and pre-order services (future scope).

Revenue recognition, discounts, taxes, refunds, tips, payment settlement and accounting remain deterministic and require explicit source records. A recommendation model must never calculate authoritative money or post ledger entries.

## Cost structure

- Ingredients and packaging.
- Labour and shift coverage.
- Rent, utilities and equipment.
- Delivery/channel fees.
- Payment processing.
- Waste, spoilage and remakes.
- Software and operational support.

Cost values are intentionally not invented in this reference model. The demo uses clearly marked synthetic values only where required.

## Operating value chain

Discover menu → compose cart → validate options and availability → submit order → validate payment/order state → queue → prepare → quality check → serve/hand off → close order → reconcile.

The first model experiment focuses only on queue dispatch priority after an order is accepted and before preparation begins.

## Business success measures

1. On-time fulfilment rate.
2. Median and p90 order wait time.
3. Remake/cancellation rate.
4. Queue starvation and fairness across channels.
5. Staff override rate.
6. Waste caused by avoidable delay.
7. Incremental throughput during peak periods.

For the synthetic experiment, only measurable proxy metrics are permitted. Real business impact requires consented operational data and a prospective shadow-mode pilot.

## Business assumptions to validate

- The cafe has at least two preparation work centres (bar and kitchen).
- Orders can contain multiple item classes.
- Each order has an accepted timestamp and, where applicable, a promised/target time.
- Stock readiness is authoritative outside the model.
- Queue priority is a recommendation, not a customer-facing promise.
- Staff retain override authority.

If any assumption is false for the intended VENA CAFE workflow, revise this model before collecting labels.
