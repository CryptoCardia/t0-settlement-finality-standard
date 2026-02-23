
# Threat Model (T0S)

## Scope
Threats specific to T+0 settlement: compressed decision windows and reduced remediation capacity.

## Threats and Mitigations

| Threat | Primary Risk | Required Mitigations |
|---|---|---|
| Latency-induced fail-open | Unvetted execution | Fail-closed behavior; bounded timeouts |
| Verification bypass | Unauthorized settlement | Non-bypassable execution boundary |
| Race condition double-submit | Duplicate settlement | Idempotency keys; nonce; atomic checks |
| Stale context | Incorrect allow | TTL <= decision window; contextual state hash (optional) |
| Partial system outage | Incomplete checks | Degrade to STEP_UP/DENY; circuit-breakers |
| Clock skew | TTL misuse | Trusted time source; leeway policy; monotonic checks |
| Data poisoning (fast feeds) | Bad risk signals | Deterministic guardrails; provenance; minimum baselines |
| Signing key compromise | Valid fake auth | Key rotation; multi-sig; governance override |

## Notes
T0S implementations MUST perform environment-specific threat modeling for their rails and institutions.
