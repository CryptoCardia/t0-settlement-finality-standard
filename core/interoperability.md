
# Interoperability

## Domains
Authorization MUST include an audience/domain identifier for the rail context, e.g.:
- executor:rtgs:v1
- executor:onchain:v1
- executor:securities:v1

## Time Semantics
Decision windows MUST be explicit and documented per profile.
Interoperability requires shared understanding of TTL semantics and time sources.

## Idempotency
Profiles SHOULD define idempotency key formats and replay rules to enable safe cross-system retries.
