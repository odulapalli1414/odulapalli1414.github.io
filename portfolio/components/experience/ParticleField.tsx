"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  brainShape,
  capShape,
  gearShape,
  globeShape,
  laptopShape,
  ragShape,
  scatterShape,
  textShape,
} from "@/lib/shapes";
import { desktopPlacement, mobilePlacement, store } from "@/lib/scenes";

const FONT = '"Bricolage Grotesque Variable", system-ui, sans-serif';

const vertexShader = /* glsl */ `
  uniform float uScene;
  uniform float uTime;
  uniform float uIntro;
  uniform float uSize;
  uniform float uPR;
  uniform vec3 uMouse;
  uniform float uMouseOn;
  uniform float uRadius;
  uniform float uPush;
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;

  attribute vec3 aS1;
  attribute vec3 aS2;
  attribute vec3 aS3;
  attribute vec3 aS4;
  attribute vec3 aS5;
  attribute vec3 aS6;
  attribute vec3 aS7;
  attribute vec3 aS8;
  attribute vec3 aScatter;
  attribute vec4 aRand; // x stagger, y size, z colour pick, w phase

  varying vec3 vColor;
  varying float vAlpha;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  vec3 rotX(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  }

  float seg(float k) {
    return smoothstep(0.0, 1.0, clamp((uScene - k) * 1.6 - aRand.x * 0.6, 0.0, 1.0));
  }

  void main() {
    float ang = uTime * 0.12;
    vec3 p = position;
    float burst = 0.0;
    float t;
    // Each shape gets its own motion: symmetric ones spin, recognisable ones sway so they stay readable
    float sway = sin(uTime * 0.35);
    t = seg(0.0); p = mix(p, rotX(rotY(aS1, sway * 0.5 - 0.45), 0.38), t); burst += sin(t * 3.14159);
    t = seg(1.0); p = mix(p, rotX(rotY(aS2, ang), 0.3), t); burst += sin(t * 3.14159);
    t = seg(2.0); p = mix(p, rotX(rotY(aS3, sway * 0.55), 0.08), t); burst += sin(t * 3.14159);
    t = seg(3.0); p = mix(p, rotX(rotY(aS4, ang * 0.8 + 0.4), 0.42), t); burst += sin(t * 3.14159);
    t = seg(4.0); p = mix(p, rotX(rotY(aS5, sway * 0.7 - 0.25), 0.12), t); burst += sin(t * 3.14159);
    t = seg(5.0); p = mix(p, rotX(rotY(aS6, ang), 0.3), t); burst += sin(t * 3.14159);
    t = seg(6.0); p = mix(p, rotY(aS7, sway * 0.25), t); burst += sin(t * 3.14159);
    t = seg(7.0); p = mix(p, aS8, t); burst += sin(t * 3.14159);

    // Assemble from the scattered cloud on first load
    float intro = smoothstep(0.0, 1.0, clamp(uIntro * 1.5 - aRand.x * 0.5, 0.0, 1.0));
    p = mix(aScatter, p, intro);

    // Particles bloom outward mid-morph, then settle into the next shape
    p += normalize(aScatter + 0.0001) * burst * 0.5;

    // Gentle idle drift
    p += vec3(
      sin(uTime * 0.9 + aRand.w * 6.28),
      cos(uTime * 0.7 + aRand.w * 5.0),
      sin(uTime * 0.5 + aRand.w * 4.0)
    ) * 0.022;

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Cursor pushes particles away
    vec2 d = world.xy - uMouse.xy;
    float dist = length(d);
    float force = smoothstep(uRadius, 0.0, dist) * uMouseOn;
    world.xy += normalize(d + 0.0001) * force * uPush;
    world.z += force * uPush * 1.3;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aRand.y * uPR * (10.0 / -mv.z) * (1.0 + force * 0.9);

    vec3 base = aRand.z < 0.68 ? uC1 : (aRand.z < 0.86 ? uC3 : uC2);
    vColor = mix(base, uC2, force);
    vAlpha = 0.82 + force * 0.18;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uDim;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor, a * vAlpha * uDim);
  }
`;

function buildGeometry(n: number, mobile: boolean) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(textShape("HITESH", n, mobile ? 9.5 : 10.5, FONT), 3));
  const shapes = [
    laptopShape(n),
    ragShape(n),
    gearShape(n),
    capShape(n),
    brainShape(n),
    globeShape(n),
    textShape("</>", n, 4.6, FONT),
    textShape("@", n, 4.2, FONT),
  ];
  shapes.forEach((s, i) => geo.setAttribute(`aS${i + 1}`, new THREE.BufferAttribute(s, 3)));
  geo.setAttribute("aScatter", new THREE.BufferAttribute(scatterShape(n), 3));
  const r = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    r[i * 4] = Math.random();
    r[i * 4 + 1] = 0.55 + Math.random() * 1.1;
    r[i * 4 + 2] = Math.random();
    r[i * 4 + 3] = Math.random();
  }
  geo.setAttribute("aRand", new THREE.BufferAttribute(r, 4));
  return geo;
}

function Particles({ geometry, mobile, reduced }: { geometry: THREE.BufferGeometry; mobile: boolean; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { camera, gl } = useThree();
  const smoothScene = useRef(0);
  const mouse = useRef(new THREE.Vector3(99, 99, 0));
  const tmp = useRef(new THREE.Vector3());
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uScene: { value: 0 },
          uTime: { value: 0 },
          uIntro: { value: reduced ? 1 : 0 },
          uSize: { value: mobile ? 2.3 : 2.6 },
          uPR: { value: Math.min(gl.getPixelRatio(), 2) },
          uMouse: { value: new THREE.Vector3(99, 99, 0) },
          uMouseOn: { value: 0 },
          // Phones show the name smaller, so the push is smaller to match
          uRadius: { value: mobile ? 0.55 : 1.35 },
          uPush: { value: mobile ? 0.3 : 0.6 },
          uDim: { value: 1 },
          uC1: { value: new THREE.Color("#7fc6ff") },
          uC2: { value: new THREE.Color("#ffb547") },
          uC3: { value: new THREE.Color("#dfe6ff") },
        },
      }),
    [gl, mobile, reduced]
  );

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    const m = mouse.current;
    const v = tmp.current;
    smoothScene.current = THREE.MathUtils.lerp(smoothScene.current, store.scene, 0.08);
    const s = smoothScene.current;
    u.uScene.value = s;
    if (!reduced) u.uTime.value = clock.elapsedTime;

    if (!reduced && store.introStart >= 0) {
      u.uIntro.value = Math.min(1, (performance.now() - store.introStart) / 2600);
    }

    // Cursor position on the z = 0 plane
    if (store.pointer.active) {
      v.set(store.pointer.x, store.pointer.y, 0.5).unproject(camera).sub(camera.position).normalize();
      const k = -camera.position.z / v.z;
      m.lerp(v.multiplyScalar(k).add(camera.position), 0.25);
      u.uMouseOn.value = THREE.MathUtils.lerp(u.uMouseOn.value, 1, 0.08);
    } else {
      u.uMouseOn.value = THREE.MathUtils.lerp(u.uMouseOn.value, 0, 0.08);
    }
    u.uMouse.value.copy(m);

    // Move the whole cloud to this scene's spot on screen
    const place = mobile ? mobilePlacement : desktopPlacement;
    const i = Math.max(0, Math.min(place.length - 1, Math.floor(s)));
    const j = Math.min(place.length - 1, i + 1);
    const f = THREE.MathUtils.smootherstep(s - i, 0, 1);
    const a = place[i];
    const b = place[j];
    const g = group.current;
    if (g) {
      g.position.set(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 0);
      g.scale.setScalar(a.s + (b.s - a.s) * f);
      const px = reduced ? 0 : store.pointer.x;
      const py = reduced ? 0 : store.pointer.y;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, px * 0.12, 0.05);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -py * 0.08, 0.05);
    }
    u.uDim.value = mobile ? 1 - Math.min(1, s) * 0.62 : 1;
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <primitive object={material} ref={matRef} attach="material" />
      </points>
    </group>
  );
}

export default function ParticleField({ reduced }: { reduced: boolean }) {
  const [field, setField] = useState<{ geometry: THREE.BufferGeometry; mobile: boolean } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 7000 : 16000;
    // The name is drawn with the site font, so wait for it before sampling
    document.fonts
      .load(`800 100px ${FONT}`)
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) setField({ geometry: buildGeometry(count, isMobile), mobile: isMobile });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => () => field?.geometry.dispose(), [field]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 2]} gl={{ antialias: false, alpha: true }}>
        {field && <Particles geometry={field.geometry} mobile={field.mobile} reduced={reduced} />}
      </Canvas>
    </div>
  );
}
