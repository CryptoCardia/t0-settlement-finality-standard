
# T0S On-Chain Finality Profile v1

## 1. Scope
Applies to on-chain execution where confirmation/finalization creates cryptographic finality.

## 2. Decision Window
Decision window is bounded by:
- mempool exposure time,
- block inclusion,
- finality threshold (chain-specific).

Implementations MUST define TTL semantics consistent with chain context (e.g., unix seconds).

## 3. Intent Requirements
Intent MUST include:
- chain_id
- target contract / token
- method / action
- parameters sufficient to uniquely identify outcome
- created_at
- idempotency_key (recommended for relayers)

## 4. Binding Requirements
Authorization MUST bind:
- chain_id
- target + parameters (or exec_hash)
- ttl + nonce + audience

## 5. Enforcement
Enforcement MAY be:
- off-chain executor (custody/relayer) verifying AO
- on-chain guarded executor validating signatures, ttl, nonce, exec_hash
