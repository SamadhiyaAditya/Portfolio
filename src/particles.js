import * as THREE from "three";
import { gsap } from "gsap";

const vert = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec4 aRand;
  uniform float uMix;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec3 uMouse;
  uniform float uMouseForce;
  uniform float uBeat;
  uniform float uSweep;
  uniform float uDrift;
  varying float vAlpha;
  varying float vTone;
  varying float vHot;
  varying float vGlow;

  float easeInOut(float t) { return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }

  void main() {
    // each particle starts its trip at a slightly different moment
    float d = aRand.w * .35;
    float m = easeInOut(clamp((uMix - d) / (1. - .35), 0., 1.));
    vec3 pos = mix(aFrom, aTo, m);

    // spray outward mid-flight, then settle
    float flight = sin(m * 3.14159);
    pos += (aRand.xyz - .5) * flight * 2.4;

    // breathing drift
    float t = uTime * (.35 + aRand.w * .5);
    pos += vec3(sin(t + aRand.x * 40.), cos(t * .9 + aRand.y * 40.), sin(t * .7 + aRand.z * 40.)) * .022 * uDrift;

    // heartbeat pulse (used by the AVA shape)
    pos *= 1. + uBeat * .06;

    vec4 world = modelMatrix * vec4(pos, 1.);

    // around the cursor: particles swirl, lift towards you and heat up in colour
    vec2 dir = world.xy - uMouse.xy;
    float dist = length(dir);
    float hot = smoothstep(1.25, 0., dist) * uMouseForce;
    float push = smoothstep(.38, 0., dist) * uMouseForce;
    vec2 n = normalize(dir + 1e-4);
    world.xy += n * push * .2 + vec2(-n.y, n.x) * hot * .28 * (aRand.x - .3);
    world.z += hot * .55;

    // a slow band of light that sweeps across the shape
    float sx = mod(uTime * 1.5, 18.) - 9.;
    float glow = exp(-pow(world.x - sx + world.y * .35, 2.) / .35) * uSweep;
    world.z += glow * .18;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (.55 + aRand.w * .9) * (1. + hot * .6 + glow * .5) * uPixelRatio * (8. / -mv.z);
    vAlpha = .55 + aRand.y * .45 + hot * .35 + glow * .5;
    vTone = aRand.x;
    vHot = hot;
    vGlow = glow;
  }
`;

const frag = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uColorMix;
  uniform float uOpacity;
  uniform vec3 uHotA;
  uniform vec3 uHotB;
  uniform float uTint;
  varying float vAlpha;
  varying float vTone;
  varying float vHot;
  varying float vGlow;
  void main() {
    vec2 c = gl_PointCoord - .5;
    float r = length(c);
    if (r > .5) discard;
    float a = pow(smoothstep(.5, 0., r), 1.6) * vAlpha * uOpacity;
    vec3 col = mix(uColorA, uColorB, uColorMix);
    col = mix(col, vec3(1.), smoothstep(.75, 1., vTone) * .55);
    vec3 hotCol = mix(uHotA, uHotB, vTone);
    col = mix(col, hotCol, clamp(vHot * 1.3, 0., 1.));
    col = mix(col, mix(uHotA, uHotB, vTone), uTint * smoothstep(.15, .95, vTone) * .55);
    col += vGlow * .45;
    gl_FragColor = vec4(col * a, a);
  }
`;

export class ParticleField {
  constructor(canvas, count) {
    this.N = count;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.camera.position.set(0, 0, 8);

    const g = new THREE.BufferGeometry();
    const from = new Float32Array(count * 3), to = new Float32Array(count * 3), rand = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) { const v = (Math.random() - 0.5) * 14; from[i * 3 + k] = v; to[i * 3 + k] = v; }
      for (let k = 0; k < 4; k++) rand[i * 4 + k] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(from, 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(to, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);

    this.uniforms = {
      uMix: { value: 1 }, uTime: { value: 0 }, uSize: { value: 2.9 },
      uPixelRatio: { value: this.renderer.getPixelRatio() },
      uMouse: { value: new THREE.Vector3(99, 99, 0) }, uMouseForce: { value: 0 },
      uColorA: { value: new THREE.Color("#ece8df") }, uColorB: { value: new THREE.Color("#ece8df") },
      uColorMix: { value: 1 }, uOpacity: { value: 1 }, uBeat: { value: 0 }, uSweep: { value: 0 }, uTint: { value: 0 }, uDrift: { value: 1 },
      uHotA: { value: new THREE.Color("#ff4d6d") }, uHotB: { value: new THREE.Color("#3cc8f2") }
    };
    this.material = new THREE.ShaderMaterial({
      vertexShader: vert, fragmentShader: frag, uniforms: this.uniforms,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    this.points = new THREE.Points(g, this.material);
    this.group = new THREE.Group();
    this.group.add(this.points);
    this.scene.add(this.group);

    // background dust for depth
    const dn = count > 12000 ? 1800 : 900;
    const dpos = new Float32Array(dn * 3);
    for (let i = 0; i < dn; i++) { dpos[i * 3] = (Math.random() - 0.5) * 22; dpos[i * 3 + 1] = (Math.random() - 0.5) * 14; dpos[i * 3 + 2] = -2 - Math.random() * 10; }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
    this.dust = new THREE.Points(dg, new THREE.PointsMaterial({ color: 0x9aa0b4, size: 0.035, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.scene.add(this.dust);

    this.spin = 0; this.spinTarget = 0; this.tilt = { x: 0, y: 0 };
    this.mouseNDC = new THREE.Vector2(9, 9);
    this.mouseActive = false;
    this.beat = false;
    this.clock = new THREE.Clock();
    this.resize();
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      this.mouseNDC.set(e.clientX / window.innerWidth * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
      this.mouseActive = true;
    });
    document.addEventListener("pointerleave", () => { this.mouseActive = false; });
    this.raf = this.raf.bind(this);
    requestAnimationFrame(this.raf);
  }

  get aspect() { return window.innerWidth / window.innerHeight; }
  // visible world width at z = 0
  get viewWidth() { return 2 * this.camera.position.z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.aspect; }
  get viewHeight() { return 2 * this.camera.position.z * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)); }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // morph from wherever the particles are now to a new shape
  morphTo(target, { color = "#ece8df", x = 0, y = 0, scale = 1, spin = 0, beat = false, sweep = 0, size = 2.9, duration = 1.7 } = {}) {
    const g = this.points.geometry;
    const from = g.attributes.aFrom.array, to = g.attributes.aTo.array;
    const m = this.uniforms.uMix.value;
    for (let i = 0; i < from.length; i++) from[i] = from[i] + (to[i] - from[i]) * m;
    to.set(target);
    g.attributes.aFrom.needsUpdate = true;
    g.attributes.aTo.needsUpdate = true;

    const u = this.uniforms;
    const current = u.uColorA.value.clone().lerp(u.uColorB.value, u.uColorMix.value);
    u.uColorA.value.copy(current);
    u.uColorB.value.set(color);
    u.uColorMix.value = 0;
    u.uMix.value = 0;

    gsap.killTweensOf([u.uMix, u.uColorMix, this.group.position, this.group.scale]);
    gsap.to(u.uMix, { value: 1, duration, ease: "none" });
    gsap.to(u.uColorMix, { value: 1, duration: duration * 0.7, ease: "power2.out" });
    gsap.to(this.group.position, { x, y, duration: duration * 0.9, ease: "power3.inOut" });
    gsap.to(this.group.scale, { x: scale, y: scale, z: scale, duration: duration * 0.9, ease: "power3.inOut" });
    gsap.to(u.uSweep, { value: sweep, duration: 1 });
    gsap.to(u.uTint, { value: sweep, duration: 1.2 });
    gsap.to(u.uSize, { value: size, duration: 1.2 });
    gsap.to(u.uDrift, { value: sweep ? 0.45 : 1, duration: 1.2 });
    this.tiltAmount = sweep ? 0.45 : 1;
    this.spinTarget = spin;
    this.beat = beat;
  }

  raf() {
    requestAnimationFrame(this.raf);
    if (document.hidden) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.elapsedTime;
    const u = this.uniforms;
    u.uTime.value = t;

    // mouse in world space on the z = 0 plane
    if (this.mouseActive) {
      const v = new THREE.Vector3(this.mouseNDC.x, this.mouseNDC.y, 0.5).unproject(this.camera);
      const dir = v.sub(this.camera.position).normalize();
      const k = -this.camera.position.z / dir.z;
      u.uMouse.value.copy(this.camera.position).addScaledVector(dir, k);
    }
    u.uMouseForce.value += ((this.mouseActive ? 1 : 0) - u.uMouseForce.value) * 0.08;

    // slow spin for 3D shapes, gentle parallax tilt from the cursor
    this.spin += (this.spinTarget - this.spin) * 0.03;
    this.group.rotation.y += this.spin * dt;
    if (this.spinTarget === 0) this.group.rotation.y += (0 - this.group.rotation.y) * 0.05;
    const ta = this.tiltAmount ?? 1;
    const tx = this.mouseActive ? this.mouseNDC.y * 0.12 * ta : 0, ty = this.mouseActive ? this.mouseNDC.x * 0.18 * ta : 0;
    this.tilt.x += (tx - this.tilt.x) * 0.05; this.tilt.y += (ty - this.tilt.y) * 0.05;
    this.points.rotation.x = -this.tilt.x;
    this.points.rotation.y = this.tilt.y;

    // heartbeat: lub-dub every ~1.1s
    if (this.beat) { const p = (t % 1.1) / 1.1; u.uBeat.value = Math.exp(-((p - 0.05) ** 2) / 0.002) + 0.6 * Math.exp(-((p - 0.22) ** 2) / 0.002); }
    else u.uBeat.value *= 0.9;

    // dust drifts and parallaxes against the cursor
    this.dust.rotation.z = t * 0.004;
    this.dust.position.x += ((this.mouseActive ? -this.mouseNDC.x * 0.35 : 0) - this.dust.position.x) * 0.03;
    this.dust.position.y += ((this.mouseActive ? -this.mouseNDC.y * 0.2 : 0) - this.dust.position.y) * 0.03;
    this.dust.position.y += Math.sin(t * 0.2) * 0.0006;

    this.renderer.render(this.scene, this.camera);
  }
}
