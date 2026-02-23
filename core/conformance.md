
# Conformance

## T0S Conformance (Normative)

An implementation is T0S-conformant if it:

1. Enforces authorization verification at a non-bypassable execution boundary.
2. Uses strict TTLs <= defined decision windows.
3. Prevents replay via nonce or equivalent mechanism.
4. Enforces idempotency under concurrency.
5. Fails closed when verification or required checks cannot complete in time.
6. Produces audit records sufficient for reconstruction of decisions.

## Profile Conformance
Implementations SHOULD claim profile conformance for specific environments, e.g.:
- "T0S RTGS Profile v1 conformant"
- "T0S On-Chain Finality Profile v1 conformant"
