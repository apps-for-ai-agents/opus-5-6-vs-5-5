g.title("Coconut Cup", { goal: "Beat five rivals over three laps of the island" })
g.world({ sky: "day", terrain: "island" })

const lo = g.tune("rival_min", 0.66, { min: 0.2, max: 0.9 })
const hi = g.tune("rival_max", 0.78, { min: 0.4, max: 1 })

// East straight, north sweeper, a dip into the infield, west hairpin, southern esses.
// Scaled so the outer corners run close to the beach (the island is about 190 m in radius).
const SCALE = 1.55
g.track({
  points: [
    [85, -20], [85, 30], [68, 68], [30, 78], [5, 52], [-22, 40], [-48, 62],
    [-82, 52], [-88, 14], [-62, -8], [-56, -36], [-72, -66], [-40, -88],
    [-4, -66], [32, -58], [62, -78], [82, -58],
  ].map(([x, z]) => [x * SCALE, z * SCALE]),
  width: 11,
})
g.race({ laps: 3, rivals: 5, boosts: 6, music: "racing", skill: [lo, hi] })

// Height of the land under a point, so landmarks sit on the shaped island.
const land = (x, z) => {
  const hit = g.ray([x, 80, z], [0, -1, 0], 120)
  return hit ? hit.point[1] ?? hit.point.y : 0
}
const place = (prefab, x, z, opts = {}) =>
  g.spawn(prefab, { at: [x, land(x, z) - 0.1, z], ...opts })

// Volcano and a beach village beside the start straight
place("mountain", 10, -12, { size: 80, params: { snow: false, color: "#6b4a3a" } })
place("hut", 110, 2, { rot: 80 })
place("hut", 108, 20, { rot: 90 })
place("hut", 106, 38, { rot: 105 })
place("market_stall", 114, -16, { rot: 90 })
place("windmill", -66, -30, { rot: 250 })

g.scatter({ palm: 6, bush: 2, rock: 1, flowers: 2 }, { count: 300 })

g.onLap((lap) => { if (lap === 3) g.sfx("go") })
g.onWin(() => { if (g.player) g.fx("confetti", g.player.pos) })
