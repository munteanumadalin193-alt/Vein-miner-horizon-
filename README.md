# Vein Miner — Horizon 26.3 scaffold

This repository is being migrated from an old Inner Core JavaScript prototype to the Horizon Rust Edition 26.3 mod format.

## Current status
This is a scaffold, **not a functional vein-miner yet**. The currently documented Horizon mod APIs do not establish a supported block-break hook that would allow this project to safely implement connected-block mining. No working mining behavior is claimed.

## Format
Horizon mods use `.hmod` packages containing `horizon-mod.toml` and assets/data, or code modules using the Rust/WebAssembly mod SDK where supported.

## Next development step
When a supported block-break/world access hook is available in the SDK, implement and test the mining behavior against that API. Avoid installing this scaffold as if it were a finished mod.

## Legacy files
`main.js`, `mod.info`, and `build.config` are from the earlier Inner Core-style prototype and are not the Horizon Rust Edition mod format.
