use mod_api::{self, Hooks, BreakBlockEvent, ServerHost, Flow};

#[derive(Default)]
struct VeinMiner;

#[mod_api::horizon_mod]
impl Hooks for VeinMiner {
    fn break_block(&self, _host: &mut dyn ServerHost, _event: &mut BreakBlockEvent<'_>) -> Flow {
        // Placeholder hook: the API currently lacks a stable helper for breaking
        // additional blocks as the same player (preserving tool wear, drops,
        // checks and statistics). Implement the vein traversal only once that
        // helper or an equivalent supported API is available.
        Flow::Pass
    }
}
