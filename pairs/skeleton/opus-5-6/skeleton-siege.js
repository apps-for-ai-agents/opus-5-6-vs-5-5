g.title("Skeleton Siege", {
  goal: "Survive five waves and keep the castle banner standing",
  controls: "WASD move, Mouse aim, Click fire, Shift dash",
})
g.world({ sky: "golden", sun: 48, ground: "grass", decor: false })
g.music("epic")

// ---------- tuning ----------
const enemySpeed = g.tune("enemy_speed", 2.8, { min: 1.5, max: 5 })
const waveSize = g.tune("wave_size", 5, { min: 2, max: 10 })
const fireDelay = g.tune("fire_delay", 0.18, { min: 0.1, max: 0.4 })
const WAVES = 5
const HALF = 16      // courtyard half-width: centre line of the walls
const BANNER_MAX = 20

// ---------- castle ----------
g.spawn("block", { at: [0, 0, 0], size: [HALF * 2, 0.04, HALF * 2], color: "#75777f", body: "none" })
for (let x = -14; x <= 14; x += 4) {
  for (let z = -14; z <= 14; z += 4) {
    if (g.chance(0.45)) g.spawn("block", { at: [x, 0.02, z], size: [3.7, 0.04, 3.7], color: "#868891", body: "none" })
  }
}
// each side is two wall segments with a 4 m gateway between them
for (const s of [-1, 1]) {
  for (const k of [-9, 9]) {
    g.spawn("castle_wall", { at: [k, 0, s * HALF], params: { length: 14 } })
    g.spawn("castle_wall", { at: [s * HALF, 0, k], rot: 90, params: { length: 14 } })
  }
  for (const t of [-1, 1]) {
    g.spawn("castle_tower", { at: [s * HALF, 0, t * HALF] })
    g.spawn("torch", { at: [s * 3, 0, t * 14.4], light: { color: "orange", range: 8 } })
  }
}
g.spawn("well", { at: [-10, 0, 10], rot: 135 })
g.spawn("market_stall", { at: [11, 0, 11.5], rot: 180 })
for (const [p, x, z] of [["crate", -11, -11], ["crate", -12.3, -10.6], ["barrel", -10.6, -12.4], ["barrel", 11.5, -11.5], ["crate", 10.2, -12]]) {
  g.spawn(p, { at: [x, 0, z] })
}
g.scatter(["pine", "tree", "bush", "rock"], { count: 110, radius: 60, inner: 27 })

// ---------- the banner to defend ----------
g.spawn("cylinder", { at: [0, 0, 0], size: [3, 0.12, 3], color: "gold", body: "none" })
const banner = g.spawn("flag", { at: [0, 0.1, 0], scale: 1.3, color: "crimson", body: "none", tag: "banner" })
let bannerHp = BANNER_MAX

// ---------- robot ----------
const player = g.spawn("robot", { at: [0, 0, -4], control: "twinstick", tag: "player", health: 6 })
g.camera.topdown(player, { height: 8.5, distance: 12.5 })
let cooldown = 0
let spread = 0
player.onHit(() => { g.shake(0.35); g.flash("red", 0.15, 0.3) })

function fire() {
  player.shoot()
  if (spread > 0) {
    for (const a of [-14, 14]) {
      const r = g.rad(player.yaw + a)
      const d = [Math.sin(r), 0, Math.cos(r)]
      g.shoot([player.x + d[0] * 0.8, player.pos.y + 0.8, player.z + d[2] * 0.8], [d[0] * 24, 0, d[2] * 24], { damage: 1, owner: player })
    }
  }
}

// ---------- skeletons ----------
const KINDS = {
  grunt: { variant: 0, health: 2, speed: 1, size: 1.5, points: 10 },
  shield: { variant: 1, health: 4, speed: 0.75, size: 1.6, points: 20 },
  raider: { variant: 2, health: 2, speed: 1.4, size: 1.5, points: 20 },
  king: { variant: 2, health: 30, speed: 0.8, size: 3.2, points: 200 },
}
const kinds = new Map()   // entity id -> kind; e.data can already be cleared when onDeath runs
const GATES = [[0, 1], [1, 0], [0, -1], [-1, 0]]

function spawnSkeleton(kind, gate) {
  const k = KINDS[kind]
  const [gx, gz] = GATES[gate]
  const side = g.rand(-0.9, 0.9)
  const at = [gx * 19 + gz * side, 0, gz * 19 + gx * side]
  const e = g.spawn("skeleton", {
    at, size: k.size, tag: "enemy", health: k.health, bar: kind === "king",
    params: { variant: k.variant },
    // walk in through the gateway first, then pick a target
    ai: { type: "chase", target: [gx * 11 + gz * side, 0, gz * 11 + gx * side], speed: enemySpeed * k.speed, range: 100 },
  })
  e.data.kind = kind
  kinds.set(e.id, kind)
  e.data.inside = false
  e.data.bite = 0
  // raiders go for the banner, shields for the robot, grunts split
  e.data.raid = kind === "raider" || (kind === "grunt" && g.chance(0.5))
}

let wave = 0
let queue = []
let nextSpawn = 0
let resting = true

function startWave() {
  wave++
  resting = false
  const n = Math.round(waveSize + (wave - 1) * 3)
  queue = []
  for (let i = 0; i < n; i++) {
    let kind = "grunt"
    if (wave >= 2 && i % 4 === 3) kind = "raider"
    if (wave >= 3 && i % 4 === 1) kind = "shield"
    queue.push(kind)
  }
  if (wave === WAVES) queue.push("king")
  nextSpawn = 0
  g.banner(wave === WAVES ? "Final wave: the Bone King!" : "Wave " + wave, 2)
  g.sfx("cannon", { volume: 0.5 })
  g.musicIntensity(0.4 + 0.12 * wave)
}
g.after(2.5, startWave)

g.onDeath("enemy", (e) => {
  const kind = kinds.get(e.id)
  if (!kind) return
  kinds.delete(e.id)
  const k = KINDS[kind]
  g.score += k.points
  g.popup(e.pos, "+" + k.points, "gold")
  g.fx("puff", e.pos)
  if (kind === "king") { g.fx("explosion", e.pos); g.shake(0.7); g.slowmo(0.3, 0.8) }
  const at = [g.clamp(e.x, -13, 13), 0.5, g.clamp(e.z, -13, 13)]   // always reachable
  const roll = g.rand()
  if (roll < 0.07) g.spawn("heart", { at, tag: "heal", body: "sensor", spin: 90, bob: 0.15, life: 12 })
  else if (roll < 0.14) g.spawn("gem", { at, tag: "power", body: "sensor", spin: 90, bob: 0.15, life: 12 })
})
player.onTouch("heal", (h) => { player.heal(1); g.sfx("coin"); g.fx("heal", player.pos); g.popup(player.pos, "+1 health", "pink"); h.destroy() })
player.onTouch("power", (p) => { spread = 8; g.sfx("coin"); g.popup(player.pos, "Triple shot!", "cyan"); p.destroy() })

// ---------- main loop ----------
g.onUpdate((dt) => {
  g.ui.text("Wave " + Math.max(1, wave) + " / " + WAVES, { at: "top", y: 16, size: 26 })
  g.ui.text("Banner", { at: "bottom", y: -44, size: 20 })
  g.ui.bar(bannerHp / BANNER_MAX, { at: "bottom", y: -16, color: bannerHp > 6 ? "gold" : "crimson" })
  if (spread > 0) g.ui.text("Triple shot " + Math.ceil(spread), { at: "bottom", y: -76, size: 20, color: "cyan" })
  if (g.state !== "playing") return

  cooldown -= dt
  spread = Math.max(0, spread - dt)
  if (g.input.fire && cooldown <= 0) { fire(); cooldown = fireDelay }

  // the robot never leaves the courtyard, even through a gateway
  const lim = HALF - 1.6
  if (Math.abs(player.x) > lim) player.x = g.clamp(player.x, -lim, lim)
  if (Math.abs(player.z) > lim) player.z = g.clamp(player.z, -lim, lim)

  nextSpawn -= dt
  if (queue.length && nextSpawn <= 0) {
    // early waves use fewer gates
    spawnSkeleton(queue.shift(), g.randInt(0, Math.min(3, wave)))
    nextSpawn = Math.max(0.45, 1.1 - wave * 0.12)
  }

  for (const e of g.all("enemy")) {
    if (!e.data.inside && Math.max(Math.abs(e.x), Math.abs(e.z)) < 12.5) {
      e.data.inside = true
      e.ai = { type: "chase", target: e.data.raid ? banner : player, speed: enemySpeed * KINDS[e.data.kind].speed, range: 100 }
    }
    if (e.pos.y > 0.3) e.pos.y = 0   // never perch on props or each other, out of the line of fire
    e.data.bite -= dt
    if (g.distXZ(e.pos, banner.pos) < 2 && e.data.bite <= 0) {
      e.data.bite = 1
      bannerHp--
      g.sfx("hit", { volume: 0.6 })
      g.fx("hit", [0, 1.5, 0])
      g.popup([0, 3, 0], "-1", "crimson")
      if (bannerHp <= 0) { g.lose("The banner has fallen"); return }
    }
  }

  if (!resting && !queue.length && g.count("enemy") === 0) {
    resting = true
    if (wave >= WAVES) { g.win("The courtyard is safe!"); return }
    player.heal(1)
    g.banner("Wave cleared", 1.5)
    g.after(2.5, startWave)
  }
  g.metric("wave", wave)
  g.metric("banner", bannerHp)
})
