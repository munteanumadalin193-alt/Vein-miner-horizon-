# Vein Miner Horizon

A legacy JavaScript mod starter for Horizon / Inner Core on Minecraft Pocket Edition.

## Intended behaviour
- Sneak while using a tool on a supported ore or log to mine a connected cluster.
- Searches all 26 neighbouring positions around each matching block.
- Limits each activation to 64 blocks.
- Requests drops through `World.destroyBlock(..., true)`.

## Files
- `main.js` — vein-mining logic
- `mod.info` — mod metadata
- `build.config` — build metadata

## Compatibility warning
Horizon and Inner Core APIs differ between versions. The callback signature, metadata format, block IDs, and drop behaviour have not been verified against your exact build. This starter does not yet include tool validation or durability protection. Test in a copied world first.

## Legacy block IDs currently included
Coal 16, iron 15, gold 14, diamond 56, emerald 129, lapis 21, redstone 73/74, quartz 153, logs 17/162.
