
# T+0 Settlement Finality Standard (T0S) v1

T0S defines structural control and governance requirements for **immediate or near-immediate settlement** environments
(T+0), where execution and settlement compress into a single decision window.

T0S is designed to pair with:
- **Irreversible Execution Standard (IES)**: structural invariants for irreversible execution
- **Execution-Time Governance (ETG)**: pre-execution risk-to-policy semantics

In T+0 environments, **post-execution remediation is structurally insufficient**. Controls MUST exist at the
execution boundary.

Version: **T0S v1** (2026-02-23)

## What this repo contains

- Core doctrine for T+0 settlement and finality
- Threat model focused on compressed settlement windows
- Profiles for common T+0 contexts:
  - RTGS / instant payment rails (FedNow/RTP-like)
  - On-chain finality (stablecoins, tokenized assets)
  - Tokenized securities same-day/instant settlement
- Canonical schemas, test vectors, and minimal reference verifier patterns

## Normative language

The key words **MUST**, **MUST NOT**, **SHOULD**, **SHOULD NOT**, and **MAY** are to be interpreted as described in RFC 2119.

## Directory layout

- `/core` doctrine + semantics + conformance
- `/profiles` rail / market structure profiles
- `/schemas` canonical JSON Schemas
- `/test-vectors` deterministic fixtures
- `/reference` minimal verifier patterns and examples
- `/diagrams` reference visuals
