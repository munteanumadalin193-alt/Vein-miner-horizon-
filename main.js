// Vein Miner Horizon — legacy Inner Core / Horizon starter.
// API signatures and block IDs vary by Horizon version; test in a copied world.
var VM_MAX_BLOCKS = 64;
var VM_TARGET_IDS = [16, 15, 14, 56, 129, 21, 73, 74, 153, 17, 162];

function vm_isTarget(id) { return VM_TARGET_IDS.indexOf(Number(id)) !== -1; }
function vm_getId(x, y, z) {
    try { return Number(World.getBlock(x, y, z).id); }
    catch (e) { return -1; }
}
function vm_mineConnected(sx, sy, sz, targetId) {
    var queue = [[sx, sy, sz]], visited = {};
    function key(x, y, z) { return x + ',' + y + ',' + z; }
    visited[key(sx, sy, sz)] = true;
    var mined = 0;
    while (queue.length && mined < VM_MAX_BLOCKS) {
        var p = queue.shift();
        if (vm_getId(p[0], p[1], p[2]) !== targetId) continue;
        World.destroyBlock(p[0], p[1], p[2], true);
        mined++;
        for (var dx = -1; dx <= 1; dx++) {
            for (var dy = -1; dy <= 1; dy++) {
                for (var dz = -1; dz <= 1; dz++) {
                    if (dx === 0 && dy === 0 && dz === 0) continue;
                    var nx = p[0] + dx, ny = p[1] + dy, nz = p[2] + dz;
                    var k = key(nx, ny, nz);
                    if (!visited[k] && vm_getId(nx, ny, nz) === targetId) {
                        visited[k] = true;
                        queue.push([nx, ny, nz]);
                    }
                }
            }
        }
    }
}
Callback.addCallback('ItemUse', function(coords, item, block) {
    try {
        if (!Entity.getSneaking(Player.get())) return;
        if (!block || !vm_isTarget(block.id)) return;
        vm_mineConnected(coords.x, coords.y, coords.z, Number(block.id));
    } catch (err) { Logger.log('[Vein Miner] ' + err); }
});
