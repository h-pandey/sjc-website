// three.js scene for the home hero: a steel plant bay and the BF-2 furnace are erected live,
// a crawler crane tracks each lift, and every member is tagged with the SJC job it stands for.
// Loaded with a dynamic import so three.js is only downloaded on the home page.
import {
  BoxGeometry,
  BufferGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  GridHelper,
  Group,
  HemisphereLight,
  Line,
  LineBasicMaterial,
  Material,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Raycaster,
  Scene,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'

export type PartKey = 'plates' | 'columns' | 'girders' | 'beams' | 'trusses' | 'furnace' | 'towers'

export type SceneController = {
  select: (part: PartKey | null) => void
  rebuild: () => void
  dispose: () => void
}

type Options = {
  canvas: HTMLCanvasElement
  stage: HTMLElement
  reduced: boolean
  /** Called every frame while erecting: tonnage counter (MT), progress 0..1, current phase index. */
  onProgress: (tonnes: number, fraction: number, phase: number) => void
  onPick: (part: PartKey) => void
}

/** Total of the seven TSK Phase-II jobs the counter climbs to. */
export const PHASE2_TOTAL_MT = 4134

type Piece = {
  g: Object3D
  kind: 'pop' | 'rise' | 'ring' | 'drop' | 'fly'
  t0: number
  d: number
  w: number
  F: Vector3
  S?: Vector3
  C?: Vector3
}

export function createErectionScene({ canvas, stage, reduced, onProgress, onPick }: Options): SceneController {
  const V = (x: number, y: number, z: number) => new Vector3(x, y, z)
  // three.js r155+ uses physical light units: the original scene's intensities times π.
  const PI = Math.PI

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFSoftShadowMap
  renderer.setClearColor(0xffffff, 0)

  const scene = new Scene()
  scene.fog = new Fog(new Color(0xd2dde8), 70, 190)
  const cam = new PerspectiveCamera(36, 1, 0.5, 400)
  scene.add(new HemisphereLight(0xeef4fb, 0xd6c9ae, 0.95 * PI))
  const sun = new DirectionalLight(0xffffff, 1.05 * PI)
  sun.position.set(24, 42, 20)
  sun.castShadow = true
  const small = innerWidth < 700
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048)
  Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 130 })
  sun.shadow.bias = -0.0006
  scene.add(sun)

  const ground = new Mesh(new CircleGeometry(320, 64), new MeshStandardMaterial({ color: 0xe7e0d2, roughness: 1 }))
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)
  const grid = new GridHelper(120, 60, 0xcdc3b0, 0xd8cfbf)
  grid.position.y = 0.02
  const gridMat = grid.material as Material
  gridMat.transparent = true
  gridMat.opacity = 0.55
  scene.add(grid)

  const mat = (hex: number, roughness = 0.6, metalness = 0.3) => {
    const m = new MeshStandardMaterial({ color: hex, roughness, metalness })
    m.userData.base = m.color.clone()
    return m
  }
  const mats: Record<PartKey, MeshStandardMaterial> = {
    plates: mat(0x7b8088),
    columns: mat(0xb5452b),
    girders: mat(0xc4572f),
    beams: mat(0xa3412a),
    trusses: mat(0x9c3d27),
    furnace: mat(0x9aa3ad, 0.4, 0.62),
    towers: mat(0xae4930),
  }
  const plain = (hex: number, roughness = 0.8) => new MeshStandardMaterial({ color: hex, roughness, metalness: 0.1 })
  const pickable: Mesh[] = []

  function box(w: number, h: number, d: number, m: Material, part?: PartKey) {
    const o = new Mesh(new BoxGeometry(w, h, d), m)
    o.castShadow = true
    o.receiveShadow = true
    if (part) {
      o.userData.part = part
      pickable.push(o)
    }
    return o
  }
  function column(H: number, part: PartKey, m: Material) {
    const g = new Group()
    const a = box(0.64, H, 0.1, m, part)
    a.position.set(0, H / 2, 0.3)
    const b = box(0.64, H, 0.1, m, part)
    b.position.set(0, H / 2, -0.3)
    const web = box(0.1, H, 0.6, m, part)
    web.position.y = H / 2
    g.add(a, b, web)
    return g
  }
  function ibeam(L: number, m: Material, part: PartKey, h: number) {
    const g = new Group()
    const top = box(L, 0.1, 0.55, m, part)
    top.position.y = h / 2
    const bottom = box(L, 0.1, 0.55, m, part)
    bottom.position.y = -h / 2
    g.add(top, bottom, box(L, h, 0.1, m, part))
    return g
  }
  function bar(a: Vector3, b: Vector3, th: number, m: Material, part?: PartKey) {
    const v = new Vector3().subVectors(b, a)
    const o = box(th, th, v.length(), m, part)
    o.position.copy(a).addScaledVector(v, 0.5)
    o.lookAt(b)
    return o
  }

  const pieces: Piece[] = []
  const add = (g: Object3D, kind: Piece['kind'], t0: number, d: number, w: number) => {
    scene.add(g)
    const p: Piece = { g, kind, t0, d, w, F: g.position.clone() }
    if (kind === 'fly') {
      p.S = p.F.clone().add(V(-6, 20, -16))
      p.C = V((p.S.x + p.F.x) / 2, Math.max(p.S.y, p.F.y) + 5, (p.S.z + p.F.z) / 2)
    }
    pieces.push(p)
    g.visible = false
    return p
  }

  /* bay: base plates and columns */
  const Y0 = 0.3
  const xs = [-12, -6, 0, 6]
  const zs = [-5, 5]
  const pad = new Mesh(new BoxGeometry(24.5, 0.3, 13), plain(0xd4ccbd))
  pad.position.set(-3, 0.15, 0)
  pad.receiveShadow = true
  scene.add(pad)
  let i = 0
  for (const z of zs)
    for (const x of xs) {
      const p = box(1.2, 0.08, 1.2, mats.plates, 'plates')
      p.position.set(x, Y0 + 0.04, z)
      add(p, 'pop', 0.1 + i * 0.05, 0.35, 0)
      i++
    }
  i = 0
  for (const z of zs)
    for (const x of xs) {
      const c = column(10, 'columns', mats.columns)
      c.position.set(x, Y0, z)
      add(c, 'rise', 0.5 + i * 0.15, 0.75, 75)
      i++
    }

  /* furnace shell, ring by ring */
  const FX = 17
  const fpad = new Mesh(new CylinderGeometry(5.2, 5.4, 0.3, 48), plain(0xd4ccbd))
  fpad.position.set(FX, 0.15, 0)
  fpad.receiveShadow = true
  scene.add(fpad)
  const profile = [3.0, 3.08, 3.25, 3.42, 3.38, 3.22, 3.02, 2.82, 2.62, 2.46, 2.3]
  for (let k = 0; k < 10; k++) {
    const r = new Mesh(new CylinderGeometry(profile[k + 1], profile[k], 1.04, 44), mats.furnace)
    r.castShadow = r.receiveShadow = true
    r.userData.part = 'furnace'
    pickable.push(r)
    r.position.set(FX, Y0 + 0.52 + k * 1.1, 0)
    add(r, 'ring', 1.1 + k * 0.3, 0.62, 95)
  }
  const furnaceTop = new Group()
  furnaceTop.position.set(FX, Y0 + 11, 0)
  const dome = new Mesh(new CylinderGeometry(1, 2.3, 1.6, 40), mats.furnace)
  dome.position.y = 0.8
  dome.castShadow = true
  dome.userData.part = 'furnace'
  pickable.push(dome)
  furnaceTop.add(dome)
  for (const s of [-1, 1]) {
    const uptake = new Mesh(new CylinderGeometry(0.38, 0.38, 3.4, 16), mats.furnace)
    uptake.position.set(s * 0.9, 2.6, 0)
    uptake.castShadow = true
    uptake.userData.part = 'furnace'
    pickable.push(uptake)
    furnaceTop.add(uptake)
  }
  add(furnaceTop, 'pop', 7.7, 0.5, 0)

  /* crane girders, tie beams, bracing */
  i = 0
  for (const z of zs) {
    const g = ibeam(19, mats.girders, 'girders', 0.95)
    const rail = box(19, 0.18, 0.18, mats.girders, 'girders')
    rail.position.y = 0.57
    g.add(rail)
    g.position.set(-3, Y0 + 7, z * 0.9)
    add(g, 'fly', 2.2 + i * 0.7, 1.3, 300)
    i++
  }
  i = 0
  for (const z of zs)
    for (let k = 0; k < 3; k++) {
      const g = ibeam(6, mats.beams, 'beams', 0.5)
      g.position.set(-9 + k * 6, Y0 + 9.75, z)
      add(g, 'fly', 3.5 + i * 0.14, 0.95, 20)
      i++
    }
  i = 0
  for (const z of zs)
    for (const xc of [-9, 3]) {
      const g = new Group()
      g.position.set(xc, Y0 + 3.6, z)
      g.add(bar(V(-3, -3, 0), V(3, 3, 0), 0.16, mats.beams, 'beams'), bar(V(-3, 3, 0), V(3, -3, 0), 0.16, mats.beams, 'beams'))
      add(g, 'pop', 4.5 + i * 0.15, 0.5, 20)
      i++
    }

  /* furnace towers */
  i = 0
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      const c = column(15, 'towers', mats.towers)
      c.position.set(FX + sx * 4.6, Y0, sz * 4.6)
      add(c, 'rise', 4.7 + i * 0.15, 0.8, 150)
      i++
    }
  for (let k = 0; k < 3; k++) {
    const g = new Group()
    g.position.set(FX, Y0 + 5 + k * 5, 0)
    for (const s of [-1, 1]) {
      const a = box(9.6, 0.35, 0.35, mats.towers, 'towers')
      a.position.z = s * 4.6
      const b = box(0.35, 0.35, 9.6, mats.towers, 'towers')
      b.position.x = s * 4.6
      g.add(a, b)
    }
    add(g, 'pop', 5.5 + k * 0.25, 0.5, 126)
  }

  /* roof trusses and purlins */
  function truss() {
    const g = new Group()
    const m = mats.trusses
    const p: PartKey = 'trusses'
    const b = 10
    const top = 13.2
    const L = 5.5
    const Q = (y: number, z: number) => V(0, y, z)
    const yt = (z: number) => b + (top - b) * (1 - Math.abs(z) / L)
    g.add(bar(Q(b, -L), Q(b, L), 0.3, m, p), bar(Q(b, -L), Q(top, 0), 0.3, m, p), bar(Q(b, L), Q(top, 0), 0.3, m, p), bar(Q(b, 0), Q(top, 0), 0.16, m, p))
    for (const s of [-1, 1])
      for (let k = 1; k < 4; k++) {
        const z = s * k * 1.37
        const zi = s * (k - 1) * 1.37
        g.add(bar(Q(b, z), Q(yt(z), z), 0.14, m, p), bar(Q(b, z), Q(yt(zi), zi), 0.12, m, p))
      }
    return g
  }
  i = 0
  for (const x of xs) {
    const g = truss()
    g.position.set(x, Y0, 0)
    add(g, 'drop', 6 + i * 0.4, 1.1, 112)
    i++
  }
  const purlins = new Group()
  purlins.position.set(-3, Y0, 0)
  for (const z of [-4.1, -2.05, 0, 2.05, 4.1]) {
    const y = 10 + 3.2 * (1 - Math.abs(z) / 5.5) + 0.22
    const b = box(18.6, 0.2, 0.2, mats.trusses, 'trusses')
    b.position.set(0, y, z)
    purlins.add(b)
  }
  add(purlins, 'pop', 7.9, 0.5, 0)

  /* crawler crane */
  const CR = V(-3, 0, -19)
  const crane = new Group()
  crane.position.copy(CR)
  scene.add(crane)
  const yellow = plain(0xf2c230, 0.55)
  const slate = plain(0x56606e, 0.9)
  const glass = plain(0xa9c9e6, 0.3)
  for (const s of [-1, 1]) {
    const track = box(7, 1, 1.3, slate)
    track.position.set(0, 0.5, s * 1.6)
    crane.add(track)
  }
  const pivot = new Group()
  pivot.position.y = 1.2
  crane.add(pivot)
  const body = box(3.4, 2, 3.2, yellow)
  body.position.set(0, 1.1, -0.4)
  pivot.add(body)
  const cab = box(1.4, 1.6, 1.3, yellow)
  cab.position.set(1.4, 1.9, 1.2)
  pivot.add(cab)
  const win = box(1.2, 0.8, 0.05, glass)
  win.position.set(1.4, 2.1, 1.86)
  pivot.add(win)
  const counterweight = box(3, 1.6, 1.6, plain(0x8b93a0))
  counterweight.position.set(0, 1.4, -2.6)
  pivot.add(counterweight)
  const boom = new Group()
  boom.position.set(0, 2.2, 1)
  boom.rotation.x = -0.98
  pivot.add(boom)
  for (const [dx, dy] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) {
    const chord = box(0.14, 0.14, 26, yellow)
    chord.position.set(dx, dy, 13)
    boom.add(chord)
  }
  for (let k = 1; k < 26; k += 1.6) {
    const a = box(0.7, 0.08, 0.08, yellow)
    a.position.set(0, 0.35 * (k % 3.2 < 1.6 ? 1 : -1), k)
    boom.add(a)
    const b = box(0.08, 0.7, 0.08, yellow)
    b.position.set(0.35 * (k % 3.2 < 1.6 ? 1 : -1), 0, k + 0.8)
    boom.add(b)
  }
  const lineGeo = new BufferGeometry().setFromPoints([V(0, 0, 0), V(0, -1, 0)])
  const hoistLine = new Line(lineGeo, new LineBasicMaterial({ color: 0x3b4656 }))
  scene.add(hoistLine)
  const hook = box(0.6, 0.8, 0.6, plain(0xe0a526, 0.5))
  scene.add(hook)
  let yaw = 0.15

  /* camera orbit */
  const target = V(4, 6, -2)
  let theta = 0.6
  let phi = 0.33
  let radius = 58
  let lastUser = -9
  let dragging = false
  const place = () => {
    cam.position.set(
      target.x + radius * Math.cos(phi) * Math.sin(theta),
      target.y + radius * Math.sin(phi),
      target.z + radius * Math.cos(phi) * Math.cos(theta),
    )
    cam.lookAt(target)
  }
  const resize = () => {
    const w = stage.clientWidth
    const h = stage.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    cam.aspect = w / h
    if (w > 860) {
      // Shift the structure right so the headline sits on open sky.
      cam.setViewOffset(w, h, -w * 0.17, h * 0.05, w, h)
      radius = w / h > 1.7 ? 76 : 84
    } else {
      cam.clearViewOffset()
      radius = w / h < 1 ? 94 : 76
    }
    cam.updateProjectionMatrix()
    place()
    kick()
  }

  /* erection timeline */
  const END = Math.max(...pieces.map((p) => p.t0 + p.d))
  const totalWeight = pieces.reduce((a, p) => a + p.w, 0)
  const easeOut = (q: number) => 1 - (1 - q) ** 3
  const easeBack = (q: number) => 1 + 2.6 * (q - 1) ** 3 + 1.6 * (q - 1) ** 2
  const bounce = (x: number) => {
    const n = 7.5625
    const d = 2.75
    if (x < 1 / d) return n * x * x
    if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75
    if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375
    return n * (x -= 2.625 / d) * x + 0.984375
  }
  const phaseStarts = [0, 0.5, 1.1, 2.2, 3.5, 4.5, 6, END]
  let t = reduced ? END + 1 : 0
  let active: Piece | null = null

  function apply() {
    let tonnes = 0
    active = null
    for (const p of pieces) {
      const k = (t - p.t0) / p.d
      const q = Math.min(1, Math.max(0, k))
      const { g, F } = p
      g.visible = k > 0
      if (k <= 0) continue
      tonnes += q * p.w
      if ((p.kind === 'fly' || p.kind === 'drop') && k < 1.15) active = p
      if (p.kind === 'pop') {
        const s = Math.max(0.001, q < 1 ? easeBack(q) : 1)
        g.scale.set(s, s, s)
      } else if (p.kind === 'rise') {
        g.scale.set(1, Math.max(0.001, easeOut(q)), 1)
      } else if (p.kind === 'ring') {
        g.position.y = F.y + 7 * (1 - bounce(q))
      } else if (p.kind === 'drop') {
        g.position.y = F.y + 14 * (1 - (q < 1 ? easeBack(q) : 1))
        g.rotation.y = (1 - q) * 0.5
      } else if (p.S && p.C) {
        const e = q < 1 ? easeBack(q) : 1
        const u = 1 - e
        const { S, C } = p
        g.position.set(
          u * u * S.x + 2 * u * e * C.x + e * e * F.x,
          u * u * S.y + 2 * u * e * C.y + e * e * F.y,
          u * u * S.z + 2 * u * e * C.z + e * e * F.z,
        )
        g.rotation.y = (1 - q) * 0.7
      }
    }
    let phase = 0
    phaseStarts.forEach((s, idx) => {
      if (t >= s) phase = idx
    })
    onProgress(Math.round((tonnes / totalWeight) * PHASE2_TOTAL_MT), Math.min(1, t / END), phase)
  }

  const tip = new Vector3()
  function craneStep(dt: number, now: number) {
    let goal: number
    if (active) {
      const F = active.kind === 'fly' ? active.g.position : active.F
      goal = Math.atan2(F.x - CR.x, F.z - CR.z)
    } else goal = 0.15 + Math.sin(now * 0.25) * 0.35
    let d = goal - yaw
    d = Math.atan2(Math.sin(d), Math.cos(d))
    yaw += d * Math.min(1, dt * (reduced ? 99 : 3))
    pivot.rotation.y = yaw
    crane.updateMatrixWorld(true)
    tip.set(0, 0, 26)
    boom.localToWorld(tip)
    let low = active ? (active.kind === 'fly' ? active.g.position.y + 1.2 : tip.y - 6) : tip.y - 6
    low = Math.min(tip.y - 1, Math.max(1.2, low))
    const pos = lineGeo.attributes.position
    pos.setXYZ(0, tip.x, tip.y, tip.z)
    pos.setXYZ(1, tip.x, low, tip.z)
    pos.needsUpdate = true
    lineGeo.computeBoundingSphere()
    hook.position.set(tip.x, low - 0.4, tip.z)
  }

  /* highlight + picking */
  const AMBER = new Color(0xf59e0b)
  const AMBER_GLOW = new Color(0x5a3300)
  function select(part: PartKey | null) {
    for (const [name, m] of Object.entries(mats)) {
      if (name === part) {
        m.color.copy(AMBER)
        m.emissive.copy(AMBER_GLOW)
      } else {
        m.color.copy(m.userData.base as Color)
        m.emissive.setHex(0)
      }
    }
    kick()
  }
  const ray = new Raycaster()
  const pointer = new Vector2()
  function pick(e: PointerEvent): PartKey | null {
    const r = canvas.getBoundingClientRect()
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1)
    ray.setFromCamera(pointer, cam)
    for (const hit of ray.intersectObjects(pickable, false)) {
      let o: Object3D | null = hit.object
      let visible = true
      while (o) {
        if (!o.visible) {
          visible = false
          break
        }
        o = o.parent
      }
      if (visible) return hit.object.userData.part as PartKey
    }
    return null
  }

  let down: { x: number; y: number; theta: number; phi: number; moved: boolean } | null = null
  const onDown = (e: PointerEvent) => {
    down = { x: e.clientX, y: e.clientY, theta, phi, moved: false }
    dragging = true
    if (e.pointerType === 'mouse') canvas.style.cursor = 'grabbing'
    kick()
  }
  const onUp = (e: PointerEvent) => {
    if (down && !down.moved && e.target === canvas) {
      const k = pick(e)
      if (k) onPick(k)
    }
    if (down) canvas.style.cursor = 'grab'
    down = null
    dragging = false
  }
  const onCancel = () => {
    if (down) canvas.style.cursor = 'grab'
    down = null
    dragging = false
  }
  const onMove = (e: PointerEvent) => {
    if (down) {
      const dx = e.clientX - down.x
      const dy = e.clientY - down.y
      if (Math.abs(dx) + Math.abs(dy) > 5) down.moved = true
      if (down.moved) {
        theta = down.theta - dx * 0.006
        phi = Math.min(1.05, Math.max(0.1, down.phi + dy * 0.004))
        place()
        lastUser = performance.now() / 1000
        kick()
      }
      return
    }
    if (e.pointerType === 'mouse') {
      const k = pick(e)
      canvas.style.cursor = k ? 'pointer' : 'grab'
      if (k) onPick(k)
    }
  }
  canvas.addEventListener('pointerdown', onDown)
  window.addEventListener('pointerup', onUp)
  canvas.addEventListener('pointercancel', onCancel)
  canvas.addEventListener('pointermove', onMove)

  /* render loop: runs only while visible and something is moving */
  let raf = 0
  let last = 0
  let visible = true
  function kick() {
    if (!raf) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  function frame(ts: number) {
    raf = 0
    const now = ts / 1000
    const dt = last ? Math.min(0.05, now - last) : 0
    last = now
    if (t <= END + 0.6) t += dt
    apply()
    craneStep(dt, now)
    if (!reduced && !dragging && t > END && now - lastUser > 3) {
      theta += dt * 0.06
      place()
    }
    renderer.render(scene, cam)
    if (visible && !document.hidden && (!reduced || dragging)) raf = requestAnimationFrame(frame)
  }
  const io = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting
    if (visible) kick()
  })
  io.observe(stage)
  const onVisibility = () => {
    if (!document.hidden) kick()
  }
  document.addEventListener('visibilitychange', onVisibility)
  const ro = new ResizeObserver(resize)
  ro.observe(stage)
  resize()
  apply()

  return {
    select,
    rebuild() {
      t = 0
      kick()
    },
    dispose() {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onCancel)
      canvas.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        const mesh = o as Mesh
        mesh.geometry?.dispose()
        const m = mesh.material as Material | Material[] | undefined
        if (Array.isArray(m)) m.forEach((x) => x.dispose())
        else m?.dispose()
      })
      // Release the GL context now; otherwise Chrome drops the oldest one after many visits to Home.
      renderer.forceContextLoss()
      renderer.dispose()
    },
  }
}
