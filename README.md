# Vein Miner — Horizon native-mod scaffold

This repository has the basic Rust code-mod layout for Horizon 26.3.

## Status
**Not functional as a vein miner yet.** The block-break hook currently returns `Flow::Pass` and does not break additional blocks.

Horizon issue #12195/#12259 reports that the player-break helper was implemented. The old scaffold's statement that the API lacks that helper is outdated; however, the exact SDK version and method signature have not yet been verified against this repository's target build.

## Layout
- `horizon-mod.toml` — mod manifest
- `Cargo.toml` — Rust crate
- `src/lib.rs` — hook scaffold

## Build
This requires a Horizon checkout/launcher environment that supplies the exact-build SDK and mod tooling. This repository alone is not a ready-to-import binary.

Next: verify the SDK method signature and build target, then implement and test bounded connected-block traversal, sneak gating, filtering, and normal player-break handling.
