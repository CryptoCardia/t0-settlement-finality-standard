
/**
 * Minimal T0S verifier notes (TypeScript pseudocode)
 *
 * - Ensure TTL <= decision window
 * - Verify audience/domain
 * - Verify nonce / idempotency key for replay safety
 * - Verify intent_hash and optional exec_hash
 *
 * This repo intentionally does not include a signing scheme implementation.
 */
export const NOTE = "See IES repo for a minimal TS verifier implementation pattern.";
