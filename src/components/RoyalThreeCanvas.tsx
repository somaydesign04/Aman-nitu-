import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface RoyalThreeCanvasProps {
  mode: 'opening' | 'palace' | 'petals-burst' | 'sunset';
  className?: string;
  petalCount?: number;
}

// Reusable math objects outside the animation loop (zero per-frame GC)
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

/**
 * Creates a sculpted 3D curved rose/marigold petal BufferGeometry.
 */
function createSculptedPetalGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.18, 0.12, 0.24, 0.42, 0.08, 0.62);
  shape.bezierCurveTo(0.02, 0.68, -0.02, 0.68, -0.08, 0.62);
  shape.bezierCurveTo(-0.24, 0.42, -0.18, 0.12, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Natural organic cup & tip curl in Z for genuine 3D light catch
    const cupZ = (x * x) * 1.4 - Math.sin(y * Math.PI * 1.4) * 0.08;
    pos.setZ(i, cupZ);
  }
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Software WebGL detection via GPU renderer string (Three.js skill standard).
 */
function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const RoyalThreeCanvas: React.FC<RoyalThreeCanvasProps> = ({
  mode,
  className = '',
  petalCount = 56,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio environment reflections for metallic antique-gold shimmer
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 80);
    camera.position.set(0, 0, 12);

    // Warm/cool 3-point royal lighting rig
    const keyLight = new THREE.DirectionalLight(0xffdfa8, 2.2);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xffe6bd, 0x3a0718, 1.0);
    scene.add(hemiLight);

    const rimLight = new THREE.PointLight(0xd98d9b, 1.4, 24);
    rimLight.position.set(-6, -3, 6);
    scene.add(rimLight);

    // 1. Sculpted 3D Rose & Marigold Petals (InstancedMesh)
    const petalGeo = createSculptedPetalGeometry();
    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });

    const petals = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    petals.frustumCulled = false;

    const palette =
      mode === 'petals-burst'
        ? [0xd9647a, 0xe8a838, 0xf2b9c4, 0xc8425e, 0xf5d48a]
        : mode === 'sunset'
          ? [0xe2a84a, 0xf4c7a1, 0xd97585, 0xf9e5b2]
          : [0xd98d9b, 0xc69a45, 0xe8b4bd, 0xe2c58b, 0xa8334e];

    interface PetalState {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      rx: number;
      ry: number;
      rz: number;
      vrx: number;
      vry: number;
      vrz: number;
      scale: number;
      swayPhase: number;
      swayAmp: number;
    }

    const petalStates: PetalState[] = [];
    for (let i = 0; i < petalCount; i++) {
      const hex = palette[i % palette.length];
      _color.setHex(hex);
      petals.setColorAt(i, _color);

      const isBurst = mode === 'petals-burst';
      petalStates.push({
        x: isBurst ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 18,
        y: isBurst ? 3.5 + Math.random() * 6 : (Math.random() - 0.5) * 14,
        z: (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.35,
        vy: isBurst ? -(1.1 + Math.random() * 1.4) : -(0.28 + Math.random() * 0.48),
        vz: (Math.random() - 0.5) * 0.18,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 1.4,
        vry: (Math.random() - 0.5) * 1.6,
        vrz: (Math.random() - 0.5) * 0.9,
        scale: 0.32 + Math.random() * 0.42,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.35 + Math.random() * 0.65,
      });
    }
    if (petals.instanceColor) petals.instanceColor.needsUpdate = true;
    scene.add(petals);

    // 2. Floating Metallic Antique-Gold Dust Motes (InstancedMesh)
    const emberCount = 34;
    const emberGeo = new THREE.OctahedronGeometry(0.055, 1);
    const emberMat = new THREE.MeshStandardMaterial({
      color: 0xf4d88c,
      emissive: 0xc69a45,
      emissiveIntensity: 0.65,
      metalness: 0.92,
      roughness: 0.18,
    });
    const embers = new THREE.InstancedMesh(emberGeo, emberMat, emberCount);
    embers.frustumCulled = false;

    const emberStates = Array.from({ length: emberCount }, () => ({
      x: (Math.random() - 0.5) * 16,
      y: (Math.random() - 0.5) * 12,
      z: (Math.random() - 0.5) * 6,
      vy: 0.14 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      scale: 0.5 + Math.random() * 0.9,
    }));
    scene.add(embers);

    // Subtle pointer parallax target
    let targetCamX = 0;
    let targetCamY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetCamX = nx * 0.55;
      targetCamY = ny * 0.35;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 90);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      if (contextLost) {
        frameId = requestAnimationFrame(tick);
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Smooth damped 3D camera parallax
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.2, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.2, delta);
      camera.lookAt(0, 0, 0);

      // Update 3D petals
      for (let i = 0; i < petalCount; i++) {
        const p = petalStates[i];
        p.y += p.vy * delta;
        p.x += (p.vx + Math.sin(elapsed * 1.1 + p.swayPhase) * p.swayAmp * 0.45) * delta;
        p.z += p.vz * delta;
        p.rx += p.vrx * delta;
        p.ry += p.vry * delta;
        p.rz += p.vrz * delta;

        if (p.y < -7.5) {
          p.y = 7.5 + Math.random() * 2;
          p.x = (Math.random() - 0.5) * (modeRef.current === 'petals-burst' ? 11 : 17);
        }

        _dummy.position.set(p.x, p.y, p.z);
        _dummy.rotation.set(p.rx, p.ry, p.rz);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        petals.setMatrixAt(i, _dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;

      // Update floating golden embers
      for (let i = 0; i < emberCount; i++) {
        const e = emberStates[i];
        e.y += e.vy * delta;
        if (e.y > 7) {
          e.y = -7;
          e.x = (Math.random() - 0.5) * 16;
        }
        const twinkle = 0.65 + 0.35 * Math.sin(elapsed * 2.4 + e.phase);
        _dummy.position.set(e.x + Math.sin(elapsed * 0.7 + e.phase) * 0.3, e.y, e.z);
        _dummy.rotation.set(elapsed * 0.6, elapsed * 0.8 + e.phase, 0);
        _dummy.scale.setScalar(e.scale * twinkle);
        _dummy.updateMatrix();
        embers.setMatrixAt(i, _dummy.matrix);
      }
      embers.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      petalGeo.dispose();
      petalMat.dispose();
      emberGeo.dispose();
      emberMat.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode, petalCount]);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
};
