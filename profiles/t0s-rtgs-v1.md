
# T0S RTGS Profile v1

## 1. Scope
Applies to real-time gross settlement / instant payment rails where settlement occurs immediately
or within seconds (e.g., instant payment systems).

## 2. Decision Window
Implementations MUST define a maximum decision window, typically <= 5 seconds, and enforce TTL <= window.

## 3. Intent Requirements
Intent MUST include:
- rail: "RTGS"
- amount + currency
- sender account id
- recipient account id (or routing)
- recipient bank/routing identifiers (if applicable)
- idempotency_key
- created_at

## 4. Binding Requirements
Authorization MUST bind:
- amount + currency
- recipient identifiers
- idempotency_key
- ttl + nonce + audience

## 5. Enforcement
The executor MUST verify authorization before submitting to the rail.
If rail submission retries occur, idempotency MUST prevent duplicate settlement.
