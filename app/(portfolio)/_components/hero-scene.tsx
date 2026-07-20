"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ─────────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────────── */
const STAR_COUNT    = 3200;
const BRIGHT_COUNT  = 160;
const STREAK_COUNT  = 12;
const DEPTH_SPREAD  = 180;
const FIELD_RADIUS  = 90;
const MOUSE_STRENGTH  = 1.6;
const CAMERA_SMOOTH   = 0.032;
const TWINKLE_SPEED   = 0.9;

/* ─────────────────────────────────────────────────────────────
   STELLAR COLOR PALETTE
   Based on real Harvard spectral classification:
     O — blue-violet  (~30000 K)  very rare, very bright
     B — blue-white   (~20000 K)  rare
     A — white-blue   (~9000  K)
     F — yellow-white (~7000  K)
     G — yellow       (~5500  K)  sun-like
     K — orange       (~4500  K)
     M — red-orange   (~3000  K)  most common, faint

   Each entry: [r, g, b, weight]
   Weights sum to 1 — higher weight = more stars of this type
───────────────────────────────────────────────────────────── */
const SPECTRAL_CLASSES: [number, number, number, number][] = [
  // O  — electric blue-violet
  [0.60, 0.72, 1.00, 0.005],
  // B  — ice blue
  [0.72, 0.84, 1.00, 0.030],
  // A  — crisp blue-white
  [0.88, 0.92, 1.00, 0.090],
  // F  — warm white
  [0.98, 0.97, 0.95, 0.150],
  // G  — soft yellow (sun-like)
  [1.00, 0.95, 0.78, 0.185],
  // K  — amber orange
  [1.00, 0.82, 0.55, 0.200],
  // M  — deep red-orange
  [1.00, 0.55, 0.30, 0.340],
];

/** Pick a spectral class by weighted random */
function pickColor(): THREE.Color {
  const roll = Math.random();
  let acc = 0;
  for (const [r, g, b, w] of SPECTRAL_CLASSES) {
    acc += w;
    if (roll < acc) return new THREE.Color(r, g, b);
  }
  return new THREE.Color(1, 1, 1);
}

/** Bright foreground stars skew hotter (bluer) */
function pickBrightColor(): THREE.Color {
  // 60% chance of blue/white type for foreground showstoppers
  const roll = Math.random();
  if (roll < 0.12) return new THREE.Color(0.60, 0.72, 1.00); // O
  if (roll < 0.35) return new THREE.Color(0.72, 0.84, 1.00); // B
  if (roll < 0.60) return new THREE.Color(0.88, 0.92, 1.00); // A
  if (roll < 0.75) return new THREE.Color(0.98, 0.97, 0.95); // F
  if (roll < 0.85) return new THREE.Color(1.00, 0.95, 0.78); // G
  if (roll < 0.93) return new THREE.Color(1.00, 0.82, 0.55); // K
  return new THREE.Color(1.00, 0.55, 0.30);                  // M
}

/* ─────────────────────────────────────────────────────────────
   SHADERS — STAR FIELD (now with per-star RGB color)
───────────────────────────────────────────────────────────── */
const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aBrightness;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3  aColor;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vBrightness;
  varying float vTwinkle;
  varying vec3  vColor;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.04 + aPhase * 1.3) * 0.12;
    pos.y += cos(uTime * 0.05 + aPhase * 0.9) * 0.10;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = 0.55 + 0.45 * sin(uTime * aSpeed * ${TWINKLE_SPEED.toFixed(1)} + aPhase * 6.2831);
    vTwinkle    = twinkle;
    vBrightness = aBrightness;
    vColor      = aColor;

    gl_PointSize = aSize * uPixelRatio * (280.0 / -mv.z) * twinkle;
  }
`;

const STAR_FRAG = /* glsl */ `
  varying float vBrightness;
  varying float vTwinkle;
  varying vec3  vColor;

  void main() {
    vec2  uv   = gl_PointCoord - 0.5;
    float dist = length(uv);
    if (dist > 0.5) discard;

    /* Layered star profile */
    float core  = 1.0 - smoothstep(0.00, 0.16, dist);
    float halo  = 1.0 - smoothstep(0.10, 0.50, dist);

    /* Diffraction cross — oriented spikes */
    float spike = max(
      exp(-abs(uv.x) * 30.0) * exp(-abs(uv.y) * 4.0),
      exp(-abs(uv.y) * 30.0) * exp(-abs(uv.x) * 4.0)
    ) * 0.40;

    float alpha = (core * 0.88 + halo * 0.12 + spike) * vBrightness * vTwinkle;
    alpha = clamp(alpha, 0.0, 1.0);

    /* Core is white-hot centre; halo bleeds the spectral colour */
    vec3 coreCol = mix(vColor, vec3(1.0), 0.78);
    vec3 haloCol = vColor;
    vec3 col     = mix(haloCol, coreCol, core);

    gl_FragColor = vec4(col, alpha);
  }
`;

/* ─────────────────────────────────────────────────────────────
   SHADERS — SHOOTING STAR
───────────────────────────────────────────────────────────── */
const STREAK_VERT = /* glsl */ `
  attribute float aAlpha;
  attribute vec3  aStreakColor;
  varying   float vAlpha;
  varying   vec3  vStreakColor;

  void main() {
    vAlpha       = aAlpha;
    vStreakColor = aStreakColor;
    gl_Position  = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const STREAK_FRAG = /* glsl */ `
  varying float vAlpha;
  varying vec3  vStreakColor;

  void main() {
    /* Head is white-hot, tail fades to spectral colour */
    gl_FragColor = vec4(vStreakColor, vAlpha * 0.78);
  }
`;

/* ─────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────── */
function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function fillColorBuffer(
  buf: Float32Array,
  count: number,
  picker: () => THREE.Color
) {
  for (let i = 0; i < count; i++) {
    const c = picker();
    buf[i * 3]     = c.r;
    buf[i * 3 + 1] = c.g;
    buf[i * 3 + 2] = c.b;
  }
}

/* ─────────────────────────────────────────────────────────────
   SHOOTING STAR TYPE
───────────────────────────────────────────────────────────── */
interface ShootingStar {
  line:        THREE.Line;
  geo:         THREE.BufferGeometry;
  alphaAttr:   THREE.BufferAttribute;
  colorAttr:   THREE.BufferAttribute;
  vx: number; vy: number; vz: number;
  life:        number;
  speed:       number;
  active:      boolean;
  cooldown:    number;
  streakColor: THREE.Color;
}

function spawnShootingStar(
  scene: THREE.Scene,
  mat:   THREE.ShaderMaterial
): ShootingStar {
  const SEGS      = 22;
  const positions = new Float32Array(SEGS * 3);
  const alphas    = new Float32Array(SEGS);
  const colors    = new Float32Array(SEGS * 3);

  const streakColor = pickBrightColor();

  /* Tail colour: white-hot at head, spectral at tail */
  for (let i = 0; i < SEGS; i++) {
    const t   = i / SEGS;          // 0 = tail, 1 = head
    const mix = t;                  // head → white, tail → colour
    colors[i * 3]     = THREE.MathUtils.lerp(streakColor.r, 1.0, mix);
    colors[i * 3 + 1] = THREE.MathUtils.lerp(streakColor.g, 1.0, mix);
    colors[i * 3 + 2] = THREE.MathUtils.lerp(streakColor.b, 1.0, mix);
    alphas[i] = t;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position",     new THREE.BufferAttribute(positions, 3));
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);
  const colorAttr = new THREE.BufferAttribute(colors, 3);
  geo.setAttribute("aAlpha",       alphaAttr);
  geo.setAttribute("aStreakColor", colorAttr);

  const line = new THREE.Line(geo, mat);
  scene.add(line);

  return {
    line, geo, alphaAttr, colorAttr,
    vx: 0, vy: 0, vz: 0,
    life: 0, speed: 1,
    active: false,
    cooldown: rand(0, 8),
    streakColor,
  };
}

function resetShootingStar(s: ShootingStar) {
  s.life     = 0;
  s.active   = true;
  s.cooldown = rand(6, 20);

  // Pick a new spectral colour each time it fires
  s.streakColor = pickBrightColor();

  const startX = rand(-FIELD_RADIUS * 0.7, FIELD_RADIUS * 0.7);
  const startY = rand(10, 42);
  const startZ = rand(-28, 12);
  const angle  = rand(0, Math.PI * 2);
  s.speed      = rand(0.5, 1.3);
  s.vx = Math.cos(angle) * s.speed;
  s.vy = rand(-0.9, -0.3);
  s.vz = rand(0.05, 0.28);

  const SEGS = 22;
  const pos  = s.geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < SEGS; i++) pos.setXYZ(i, startX, startY, startZ);
  pos.needsUpdate = true;

  /* Refresh tail colours for the new spectral class */
  const col = s.geo.attributes.aStreakColor as THREE.BufferAttribute;
  for (let i = 0; i < SEGS; i++) {
    const t = i / SEGS;
    col.setXYZ(
      i,
      THREE.MathUtils.lerp(s.streakColor.r, 1.0, t),
      THREE.MathUtils.lerp(s.streakColor.g, 1.0, t),
      THREE.MathUtils.lerp(s.streakColor.b, 1.0, t),
    );
  }
  col.needsUpdate = true;
}

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
export default function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    /* ── Renderer ─────────────────────────────────────────── */
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha:     true,
      powerPreference: "high-performance",
    });
    const PR = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(PR);
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
    renderer.setClearColor(0x000000, 0);

    /* ── Scene / Camera ───────────────────────────────────── */
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      canvas.offsetWidth / canvas.offsetHeight,
      0.1,
      400
    );
    camera.position.set(0, 0, 50);

    /* ── Shared star material ─────────────────────────────── */
    const starMat = new THREE.ShaderMaterial({
      vertexShader:   STAR_VERT,
      fragmentShader: STAR_FRAG,
      transparent: true,
      depthWrite:  false,
      blending:    THREE.AdditiveBlending,
      uniforms: {
        uTime:       { value: 0 },
        uPixelRatio: { value: PR },
      },
    });

    /* ─────────────────────────────────────────────────────────
       LAYER 1 — Background star field
    ───────────────────────────────────────────────────────── */
    const posArr    = new Float32Array(STAR_COUNT * 3);
    const sizeArr   = new Float32Array(STAR_COUNT);
    const brightArr = new Float32Array(STAR_COUNT);
    const phaseArr  = new Float32Array(STAR_COUNT);
    const speedArr  = new Float32Array(STAR_COUNT);
    const colorArr  = new Float32Array(STAR_COUNT * 3);

    for (let i = 0; i < STAR_COUNT; i++) {
      const r     = Math.pow(Math.random(), 0.55) * FIELD_RADIUS;
      const theta = Math.random() * Math.PI * 2;
      const phi   = (Math.random() - 0.5) * 0.38;

      posArr[i * 3]     = r * Math.cos(theta);
      posArr[i * 3 + 1] = r * Math.sin(theta) * 0.45 + r * Math.sin(phi) * 0.55;
      posArr[i * 3 + 2] = rand(-DEPTH_SPREAD, 10);

      const t      = Math.random();
      sizeArr[i]   = t < 0.70 ? rand(0.4, 1.1)
                   : t < 0.93 ? rand(1.1, 2.2)
                   :            rand(2.2, 4.0);

      brightArr[i] = rand(0.14, 0.92);
      phaseArr[i]  = rand(0, Math.PI * 2);
      speedArr[i]  = rand(0.4, 1.8);
    }
    fillColorBuffer(colorArr, STAR_COUNT, pickColor);

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position",    new THREE.BufferAttribute(posArr,    3));
    starGeo.setAttribute("aSize",       new THREE.BufferAttribute(sizeArr,   1));
    starGeo.setAttribute("aBrightness", new THREE.BufferAttribute(brightArr, 1));
    starGeo.setAttribute("aPhase",      new THREE.BufferAttribute(phaseArr,  1));
    starGeo.setAttribute("aSpeed",      new THREE.BufferAttribute(speedArr,  1));
    starGeo.setAttribute("aColor",      new THREE.BufferAttribute(colorArr,  3));

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    /* ─────────────────────────────────────────────────────────
       LAYER 2 — Bright foreground stars (hotter / bluer bias)
    ───────────────────────────────────────────────────────── */
    const bPosArr    = new Float32Array(BRIGHT_COUNT * 3);
    const bSizeArr   = new Float32Array(BRIGHT_COUNT);
    const bBrightArr = new Float32Array(BRIGHT_COUNT);
    const bPhaseArr  = new Float32Array(BRIGHT_COUNT);
    const bSpeedArr  = new Float32Array(BRIGHT_COUNT);
    const bColorArr  = new Float32Array(BRIGHT_COUNT * 3);

    for (let i = 0; i < BRIGHT_COUNT; i++) {
      bPosArr[i * 3]     = rand(-FIELD_RADIUS * 0.8, FIELD_RADIUS * 0.8);
      bPosArr[i * 3 + 1] = rand(-30, 40);
      bPosArr[i * 3 + 2] = rand(-20, 18);

      bSizeArr[i]   = rand(3.0, 7.0);
      bBrightArr[i] = rand(0.6, 1.0);
      bPhaseArr[i]  = rand(0, Math.PI * 2);
      bSpeedArr[i]  = rand(0.2, 0.8);
    }
    fillColorBuffer(bColorArr, BRIGHT_COUNT, pickBrightColor);

    const brightGeo = new THREE.BufferGeometry();
    brightGeo.setAttribute("position",    new THREE.BufferAttribute(bPosArr,    3));
    brightGeo.setAttribute("aSize",       new THREE.BufferAttribute(bSizeArr,   1));
    brightGeo.setAttribute("aBrightness", new THREE.BufferAttribute(bBrightArr, 1));
    brightGeo.setAttribute("aPhase",      new THREE.BufferAttribute(bPhaseArr,  1));
    brightGeo.setAttribute("aSpeed",      new THREE.BufferAttribute(bSpeedArr,  1));
    brightGeo.setAttribute("aColor",      new THREE.BufferAttribute(bColorArr,  3));

    const brightStars = new THREE.Points(brightGeo, starMat);
    scene.add(brightStars);

    /* ─────────────────────────────────────────────────────────
       LAYER 3 — Milky Way band (cooler, redder stars)
    ───────────────────────────────────────────────────────── */
    const MW_COUNT = 800;
    const mwPos    = new Float32Array(MW_COUNT * 3);
    const mwSize   = new Float32Array(MW_COUNT);
    const mwBr     = new Float32Array(MW_COUNT);
    const mwPh     = new Float32Array(MW_COUNT);
    const mwSp     = new Float32Array(MW_COUNT);
    const mwCol    = new Float32Array(MW_COUNT * 3);

    for (let i = 0; i < MW_COUNT; i++) {
      const u = (Math.random() - 0.5) * FIELD_RADIUS * 1.8;
      const v = (Math.random() - 0.5) * 14 * Math.exp(-Math.abs(u) * 0.02);
      const a = 0.36;
      mwPos[i * 3]     = u * Math.cos(a) - v * Math.sin(a);
      mwPos[i * 3 + 1] = u * Math.sin(a) + v * Math.cos(a);
      mwPos[i * 3 + 2] = rand(-DEPTH_SPREAD * 0.7, -10);

      mwSize[i] = rand(0.3, 0.9);
      mwBr[i]   = rand(0.05, 0.35);
      mwPh[i]   = rand(0, Math.PI * 2);
      mwSp[i]   = rand(0.3, 1.2);
    }
    /* Milky way skews warm — K and M type dominate */
    fillColorBuffer(mwCol, MW_COUNT, () => {
      const r = Math.random();
      if (r < 0.08) return new THREE.Color(0.88, 0.92, 1.00); // few blue
      if (r < 0.20) return new THREE.Color(0.98, 0.97, 0.95); // white
      if (r < 0.40) return new THREE.Color(1.00, 0.95, 0.78); // yellow
      if (r < 0.65) return new THREE.Color(1.00, 0.82, 0.55); // orange
      return new THREE.Color(1.00, 0.55, 0.30);               // red
    });

    const mwGeo = new THREE.BufferGeometry();
    mwGeo.setAttribute("position",    new THREE.BufferAttribute(mwPos,  3));
    mwGeo.setAttribute("aSize",       new THREE.BufferAttribute(mwSize, 1));
    mwGeo.setAttribute("aBrightness", new THREE.BufferAttribute(mwBr,   1));
    mwGeo.setAttribute("aPhase",      new THREE.BufferAttribute(mwPh,   1));
    mwGeo.setAttribute("aSpeed",      new THREE.BufferAttribute(mwSp,   1));
    mwGeo.setAttribute("aColor",      new THREE.BufferAttribute(mwCol,  3));

    const milkyWay = new THREE.Points(mwGeo, starMat);
    scene.add(milkyWay);

    /* ─────────────────────────────────────────────────────────
       LAYER 4 — Shooting stars
    ───────────────────────────────────────────────────────── */
    const streakMat = new THREE.ShaderMaterial({
      vertexShader:   STREAK_VERT,
      fragmentShader: STREAK_FRAG,
      transparent: true,
      depthWrite:  false,
      blending:    THREE.AdditiveBlending,
    });

    const shooters: ShootingStar[] = Array.from(
      { length: STREAK_COUNT },
      () => spawnShootingStar(scene, streakMat)
    );
    shooters.forEach((s, i) => { s.cooldown = i * 2.8 + rand(0, 2); });

    /* ── Mouse parallax ───────────────────────────────────── */
    const mouse  = { x: 0, y: 0 };
    const camPos = { x: 0, y: 0 };

    const onMove = (e: MouseEvent) => {
      mouse.x =  (e.clientX / window.innerWidth  - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    /* ── Resize ───────────────────────────────────────────── */
    const onResize = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize, { passive: true });

    /* ── Render loop ──────────────────────────────────────── */
    let raf: number;
    let last = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const t = now * 0.001;

      starMat.uniforms.uTime.value = t;

      /* Gentle independent rotation per layer → parallax depth */
      starField.rotation.y   = t * 0.006;
      milkyWay.rotation.y    = t * 0.004;
      brightStars.rotation.y = t * 0.010;

      /* Camera parallax */
      camPos.x += (mouse.x * MOUSE_STRENGTH - camPos.x) * CAMERA_SMOOTH;
      camPos.y += (mouse.y * MOUSE_STRENGTH - camPos.y) * CAMERA_SMOOTH;
      camera.position.x = camPos.x;
      camera.position.y = camPos.y;
      camera.lookAt(0, 0, 0);

      /* ── Shooting stars ── */
      const SEGS = 22;
      for (const s of shooters) {
        if (!s.active) {
          s.cooldown -= dt;
          if (s.cooldown <= 0) resetShootingStar(s);
          continue;
        }

        s.life += dt * (0.36 + s.speed * 0.20);

        if (s.life >= 1) {
          s.active   = false;
          s.cooldown = rand(6, 22);
          const pos  = s.geo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < SEGS; i++) pos.setXYZ(i, 9999, 9999, 9999);
          pos.needsUpdate = true;
          continue;
        }

        const pos   = s.geo.attributes.position as THREE.BufferAttribute;
        const headX = pos.getX(SEGS - 1) + s.vx * dt * 38;
        const headY = pos.getY(SEGS - 1) + s.vy * dt * 38;
        const headZ = pos.getZ(SEGS - 1) + s.vz * dt * 38;

        for (let i = 0; i < SEGS - 1; i++) {
          pos.setXYZ(i, pos.getX(i + 1), pos.getY(i + 1), pos.getZ(i + 1));
        }
        pos.setXYZ(SEGS - 1, headX, headY, headZ);
        pos.needsUpdate = true;

        /* Fade envelope */
        const fade =
          s.life < 0.15 ? s.life / 0.15
          : s.life > 0.70 ? 1 - (s.life - 0.70) / 0.30
          : 1;

        const al = s.geo.attributes.aAlpha as THREE.BufferAttribute;
        for (let i = 0; i < SEGS; i++) {
          al.setX(i, (i / SEGS) * fade);
        }
        al.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(tick);

    /* ── Cleanup ──────────────────────────────────────────── */
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      starGeo.dispose();
      brightGeo.dispose();
      mwGeo.dispose();
      starMat.dispose();
      streakMat.dispose();
      for (const s of shooters) {
        s.geo.dispose();
        scene.remove(s.line);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden
    />
  );
}