
# T0S Tokenized Securities Profile v1

## 1. Scope
Applies to tokenized securities or venue-based settlement where settlement is immediate or same-day,
and remediation is constrained by legal and operational finality.

## 2. Decision Window
Decision windows MUST account for:
- venue cutoffs,
- compliance checks,
- auction/matching windows (if any),
while still preventing post-commit remediation reliance.

## 3. Intent Requirements
Intent MUST include:
- security_id
- venue / settlement domain
- quantity
- counterparties
- jurisdiction
- created_at
- idempotency_key (recommended)

## 4. Binding Requirements
Authorization MUST bind:
- venue/domain
- security_id + quantity
- counterparties
- ttl + nonce + audience

## 5. Enforcement
Executors MUST verify authorization and record audit evidence before commit.
