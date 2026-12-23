// Bunny Bop: click the bunnies before they eat the carrot patch bare.
const GOAL = 40
const stay = g.tune("stay", 1.8, { min: 1.2, max: 4 })   // seconds a bunny waits before it eats
const gap = g.tune("gap", 1.1, { min: 0.6, max: 2.5 })  // seconds between bunnies at the start

g.title("Bunny Bop", {
  goal: `Bop ${GOAL} bunnies before they eat all the carrots`,
  controls: "Click bop a bunny",
})
g.world({ sky: "day", ground: "grass", decor: false })
const EYE = [0, 10.5, 12.5]
g.camera.fixed(EYE, [0, 0.3, 0.2], { fov: 43 })
g.hud({ score: false })
g.music("cozy")

// --- The garden: 3 beds, each with 4 burrows and 4 carrots ---
const BED_TOP = 0.3
const holes = []
const carrots = []
for (const z of [-3.6, 0, 3.6]) {
  g.spawn("soil", { at: [0, 0, z], params: { size: [13.4, 0.3, 2.3] } })
  for (let c = 0; c < 4; c++) {
    const x = (c - 1.5) * 3.2
    g.spawn("cylinder", { at: [x - 0.7, BED_TOP - 0.06, z], size: [1.6, 0.12, 1.6], color: "#8a5a34", body: "none" })
    g.spawn("cylinder", { at: [x - 0.7, BED_TOP + 0.05, z], size: [1.25, 0.03, 1.25], color: "#2b1a10", body: "none" })
    holes.push({ x: x - 0.7, z, bunny: null })
    plant({ x: x + 0.85, z, e: null })
  }
}
function plant(spot) {
  if (!carrots.includes(spot)) carrots.push(spot)
  spot.claimed = false
  spot.e = g.spawn("carrot", { at: [spot.x, BED_TOP + 0.3, spot.z], scale: 1.5, params: { stage: 3 }, body: "none", tag: "carrot" })
}

// --- Scenery around the beds ---
for (const x of [-6.2, -3.1, 0, 3.1, 6.2]) g.spawn("fence", { at: [x, 0, -6.1] })
g.spawn("barn", { at: [-9, 0, -13], rot: 25 })
g.spawn("windmill", { at: [10, 0, -15], rot: -20 })
g.spawn("scarecrow", { at: [8.3, 0, -3.5], rot: -20 })
g.spawn("watering_can", { at: [-8, 0, 2.5], rot: 40, scale: 1.4 })
g.spawn("pumpkin", { at: [8.2, 0, 1.6], params: { stage: 3 }, scale: 1.3 })
g.spawn("pumpkin", { at: [-8.3, 0, -1.5], params: { stage: 3 }, scale: 1.5 })
g.scatter({ flowers: 3, grass: 4, bush: 1 }, { count: 110, radius: 24, inner: 10, seed: 3 })
g.scatter({ tree: 2, pine: 1 }, { count: 35, area: [-36, -45, 36, -19], seed: 5 })

// --- Bunnies ---
const DOWN = -2.1
const UP = BED_TOP - 0.1
let bops = 0, combo = 0, best = 0, wait = 1.5, spawned = 0

const left = () => carrots.filter((c) => c.e).length
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)

function popBunny() {
  const hole = g.pick(holes.filter((h) => !h.bunny))
  if (!hole) return
  spawned++
  const golden = spawned % 12 === 0
  const target = carrots.filter((c) => c.e && !c.claimed).sort((a, b) => flat(a, hole) - flat(b, hole))[0]
  if (!target) return
  target.claimed = true
  const speedup = g.clamp(bops / GOAL, 0, 1)
  hole.bunny = {
    e: g.spawn("bunny", {
      at: [hole.x, DOWN, hole.z], size: 1.9, body: "kinematic", tag: "target",
      color: golden ? "gold" : g.pick(["white", "#c9a27c", "#b8b8c4", "#f0c9a8"]),
      emissive: golden ? 0.35 : 0,
    }),
    hole, target, golden, state: "up", t: 0,
    stay: stay * g.lerp(1, 0.62, speedup) * (golden ? 0.8 : 1),
  }
  g.fx("dirt", [hole.x, BED_TOP + 0.1, hole.z])
  g.sfx("jump", { volume: 0.35, pitch: golden ? 1.7 : 1.3 })
}

function bop(b) {
  b.state = "bopped"
  b.t = 0
  b.target.claimed = false
  if (b.target.e) b.target.e.yaw = 0
  b.e.untag("target")
  bops++
  combo++
  best = Math.max(best, combo)
  g.score = bops
  b.e.squash(0.6)
  const head = [b.hole.x, 2.1, b.hole.z]
  g.fx("hit", head)
  g.fx("sparkle", head)
  g.sfx("hit", { pitch: 1 + Math.min(combo, 12) * 0.05 })
  g.shake(0.12)
  g.hitstop(0.03)
  g.popup(head, combo >= 3 ? `Bop x${combo}` : "Bop!", b.golden ? "gold" : "white")
  if (b.golden) {
    const bare = carrots.find((c) => !c.e)
    if (bare) {
      plant(bare)
      g.popup([bare.x, 1.6, bare.z], "Carrot back!", "orange")
      g.sfx("plant")
    }
  }
  if (bops >= GOAL) g.win(`Garden saved! ${left()} of ${carrots.length} carrots left, best streak ${best}`)
}

function eat(b) {
  b.state = "leaving"
  b.t = 0
  b.e.untag("target")
  combo = 0
  const e = b.target.e
  b.target.e = null
  b.target.claimed = false
  if (e) {
    e.untag("carrot")
    e.tween({ pos: [b.hole.x, 1.2, b.hole.z + 0.5], scale: 0.3 }, { time: 0.25, then: () => e.destroy() })
  }
  g.sfx("harvest")
  g.popup([b.hole.x, 2.3, b.hole.z], "Crunch!", "orange")
  if (left() === 0) g.lose(`The bunnies ate every carrot. You bopped ${bops} of ${GOAL}`)
  else if (left() === 3) g.banner("Only 3 carrots left!", 1.5)
}

g.onClick((entity, point) => {
  if (g.state !== "playing") return
  const live = holes.map((h) => h.bunny).filter((b) => b && b.state === "up")
  let b = live.find((n) => n.e === entity)
  // Forgive near misses: a click landing close to a bunny counts.
  if (!b && point) {
    const [px, py, pz] = [...point]
    const p = { x: px, y: py, z: pz }
    // Follow the line of sight to the bunny's own depth, so clicks beside its head count too.
    const miss = (n) => {
      const s = (n.hole.z - EYE[2]) / (p.z - EYE[2])
      const x = EYE[0] + (p.x - EYE[0]) * s, y = EYE[1] + (p.y - EYE[1]) * s
      return Math.hypot(x - n.hole.x, (y - 1.2) * 0.8)
    }
    b = live.filter((n) => miss(n) < 1.4).sort((m, n) => miss(m) - miss(n))[0]
  }
  if (b) return bop(b)
  combo = 0
  if (point) g.fx("dust", point)
})

g.onUpdate((dt) => {
  if (g.state === "playing") {
    wait -= dt
    if (wait <= 0) {
      popBunny()
      wait = gap * g.lerp(1, 0.55, g.clamp(bops / GOAL, 0, 1)) * g.rand(0.8, 1.2)
    }
  }
  for (const hole of holes) {
    const b = hole.bunny
    if (!b) continue
    b.t += dt
    if (b.state === "up") {
      const k = g.clamp(b.t / 0.22, 0, 1)
      b.e.y = g.lerp(DOWN, UP, 1 - (1 - k) * (1 - k))
      // The carrot it wants trembles when it is about to be eaten.
      if (b.t > b.stay * 0.5 && b.target.e) b.target.e.yaw = Math.sin(b.t * 40) * 25
      if (b.t >= b.stay && g.state === "playing") eat(b)
    } else {
      const hold = b.state === "bopped" ? 0.12 : 0.45
      b.e.y = g.lerp(UP, DOWN, g.clamp((b.t - hold) / 0.2, 0, 1))
      if (b.t > hold + 0.2) {
        b.e.destroy()
        hole.bunny = null
      }
    }
  }
  g.ui.text(`Bopped ${bops} / ${GOAL}`, { at: "top-left", size: 30 })
  g.ui.text(`Carrots ${left()}`, { at: "top-right", size: 30, color: left() <= 3 ? "red" : "orange" })
  if (combo >= 3) g.ui.text(`Streak x${combo}`, { at: "top", size: 28, color: "gold" })
})
