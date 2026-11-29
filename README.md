# Vein Miner — Horizon native-mod scaffold

This repository now has the basic Rust code-mod layout for Horizon 26.3.

## Status
**Not functional as a vein miner yet.** It registers a block-break hook but deliberately does not break additional blocks. Horizon's API currently lacks a stable helper for breaking extra blocks as the same player while preserving tool wear, drops, checks and stats (see issue #12195/#12259).

## Layout
- `horizon-mod.toml` — mod manifest
- `Cargo.toml` — Rust crate
- `src/lib.rs` — hook scaffold

## Build
This requires a Horizon checkout/launcher environment that supplies the pinned `.horizon/sdk` and its mod build tooling. This repository alone is not a ready-to-import `.hmod` or `.hnmod` binary.

The next implementation step is to use a supported player block-break helper, then add bounded connected-block traversal, sneak gating, ore/log filtering and durability handling.
