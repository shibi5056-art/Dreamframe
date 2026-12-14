"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const DEFAULT_MODEL_URL = "/3d%20Model/My%20first%203D%20model.glb";

interface GlbModelViewerProps {
  modelUrl?: string;
  ambience: number;
  renderMode: "clay" | "wire" | "studio";
  autoRotate: boolean;
  impulseTrigger: string;
}

function disposeMaterialAndTextures(mat: THREE.Material) {
  const record = mat as unknown as Record<string, unknown>;
  for (const value of Object.values(record)) {
    if (value instanceof THREE.Texture) {
      value.dispose();
    }
  }
  mat.dispose();
}

export default function GlbModelViewer({
  modelUrl = DEFAULT_MODEL_URL,
  ambience,
  renderMode,
  autoRotate,
  impulseTrigger,
}: GlbModelViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const ambienceRef = useRef(ambience);
  const renderModeRef = useRef(renderMode);
  const autoRotateRef = useRef(autoRotate);
  const spinBoostRef = useRef(0);

  const originalMaterialsRef = useRef<Map<THREE.Mesh, THREE.Material | THREE.Material[]>>(
    new Map()
  );
  const clayMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const wireMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const loadedRootRef = useRef<THREE.Object3D | null>(null);
  const lightsRef = useRef<{
    ambient: THREE.HemisphereLight;
    key: THREE.DirectionalLight;
    fill: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    renderer: THREE.WebGLRenderer;
  } | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    ambienceRef.current = ambience;
    const lights = lightsRef.current;
    if (!lights) return;
    const factor = 0.45 + (ambience / 100) * 1.15;
    lights.ambient.intensity = 0.8 * factor;
    lights.key.intensity = 1.65 * factor;
    lights.fill.intensity = 0.75 * factor;
    lights.rim.intensity = 1.1 * factor;
    lights.renderer.toneMappingExposure = 0.8 + (ambience / 100) * 0.45;
  }, [ambience]);

  useEffect(() => {
    renderModeRef.current = renderMode;
    const root = loadedRootRef.current;
    if (!root) return;
    root.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      if (renderMode === "studio") {
        const orig = originalMaterialsRef.current.get(child);
        if (orig) child.material = orig;
      } else if (renderMode === "clay" && clayMaterialRef.current) {
        child.material = clayMaterialRef.current;
      } else if (renderMode === "wire" && wireMaterialRef.current) {
        child.material = wireMaterialRef.current;
      }
    });
  }, [renderMode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      controlsRef.current.autoRotate = autoRotate && !reduced;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (!isLoaded) return;
    spinBoostRef.current = 0.35;
  }, [impulseTrigger, isLoaded]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let started = false;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envRenderTarget: THREE.WebGLRenderTarget | null = null;
    let controls: OrbitControls | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let motionQuery: MediaQueryList | null = null;
    let cleanupListeners: (() => void) | null = null;
    const cachedMaterials = originalMaterialsRef.current;

    const scene = new THREE.Scene();
    const pivot = new THREE.Group();
    scene.add(pivot);

    const clayMat = new THREE.MeshStandardMaterial({
      color: 0xe6e8ef,
      roughness: 0.52,
      metalness: 0.06,
    });
    const wireMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      wireframe: true,
      roughness: 0.35,
      metalness: 0.15,
    });
    clayMaterialRef.current = clayMat;
    wireMaterialRef.current = wireMat;

    const initAndLoad = () => {
      if (started || cancelled) return;
      started = true;

      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);

      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
      } catch {
        setErrorMessage("3D WebGL context unavailable");
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.8 + (ambienceRef.current / 100) * 0.45;
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.touchAction = "pan-y";
      container.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.35, 4.7);

      pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      envRenderTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRenderTarget.texture;
      roomEnv.dispose();

      const factor = 0.45 + (ambienceRef.current / 100) * 1.15;
      const ambient = new THREE.HemisphereLight(0xffffff, 0xd8dce6, 0.8 * factor);
      const key = new THREE.DirectionalLight(0xffffff, 1.65 * factor);
      key.position.set(3.5, 5, 4.5);
      const fill = new THREE.DirectionalLight(0xe9d5ff, 0.75 * factor);
      fill.position.set(-4, 2, 3);
      const rim = new THREE.DirectionalLight(0xc4b5fd, 1.1 * factor);
      rim.position.set(0, 3.5, -4.5);
      scene.add(ambient, key, fill, rim);

      lightsRef.current = { ambient, key, fill, rim, renderer };

      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minPolarAngle = 0.15;
      controls.maxPolarAngle = Math.PI * 0.88;
      controls.autoRotateSpeed = 1.65;

      motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      let reducedMotion = motionQuery.matches;
      controls.autoRotate = autoRotateRef.current && !reducedMotion;
      controlsRef.current = controls;

      const handleMotionChange = (e: MediaQueryListEvent) => {
        reducedMotion = e.matches;
        if (controls) {
          controls.autoRotate = autoRotateRef.current && !reducedMotion;
        }
      };
      motionQuery.addEventListener("change", handleMotionChange);

      const handleDoubleClick = () => {
        camera.position.set(0, 0.35, 4.7);
        controls?.target.set(0, 0, 0);
        controls?.update();
      };
      const domEl = renderer.domElement;
      domEl.addEventListener("dblclick", handleDoubleClick);

      cleanupListeners = () => {
        motionQuery?.removeEventListener("change", handleMotionChange);
        domEl.removeEventListener("dblclick", handleDoubleClick);
      };

      const updateSize = () => {
        if (!renderer || !container) return;
        const nextW = Math.max(1, container.clientWidth);
        const nextH = Math.max(1, container.clientHeight);
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH, false);
      };

      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(container);

      const loader = new GLTFLoader();
      const materialCache = originalMaterialsRef.current;
      const abortController = new AbortController();

      const prevCleanup = cleanupListeners;
      cleanupListeners = () => {
        prevCleanup?.();
        abortController.abort();
      };

      const mountGltf = (root: THREE.Group) => {
        if (cancelled) return;
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.45 / maxDim;

        root.position.sub(center);
        pivot.add(root);
        pivot.scale.setScalar(scale);

        root.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            materialCache.set(child, child.material);
            if (renderModeRef.current === "clay") {
              child.material = clayMat;
            } else if (renderModeRef.current === "wire") {
              child.material = wireMat;
            }
          }
        });

        loadedRootRef.current = root;
        setLoadProgress(100);
        setIsLoaded(true);
      };

      const streamAndParse = async () => {
        try {
          const response = await fetch(modelUrl, {
            cache: "no-store",
            signal: abortController.signal,
          });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          let arrayBuffer: ArrayBuffer;
          const totalHeader = Number(response.headers.get("content-length") || 0);

          if (response.body && totalHeader > 0) {
            const reader = response.body.getReader();
            const chunks: Uint8Array[] = [];
            let received = 0;

            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (cancelled) return;
              if (value) {
                chunks.push(value);
                received += value.byteLength;
                setLoadProgress(
                  Math.min(99, Math.round((received / totalHeader) * 100))
                );
              }
            }

            const combined = new Uint8Array(received);
            let offset = 0;
            for (const chunk of chunks) {
              combined.set(chunk, offset);
              offset += chunk.byteLength;
            }
            arrayBuffer = combined.buffer;
          } else {
            arrayBuffer = await response.arrayBuffer();
          }

          if (cancelled) return;
          loader.parse(
            arrayBuffer,
            "",
            (gltf) => mountGltf(gltf.scene),
            () => {
              if (!cancelled) setErrorMessage("Could not load 3D model");
            }
          );
        } catch (err) {
          if (!cancelled && !(err instanceof DOMException && err.name === "AbortError")) {
            setErrorMessage("Could not load 3D model");
          }
        }
      };

      void streamAndParse();

      let lastTime = performance.now();
      let elapsed = 0;

      const animate = (now: number) => {
        if (cancelled) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dt;

        if (!reducedMotion && autoRotateRef.current) {
          pivot.position.y = Math.sin(elapsed * 1.2) * 0.05;
        } else {
          pivot.position.y = 0;
        }

        if (spinBoostRef.current > 0.002) {
          pivot.rotation.y += spinBoostRef.current * dt * 4;
          spinBoostRef.current *= Math.exp(-4 * dt);
        }

        controls?.update();
        if (renderer) {
          renderer.render(scene, camera);
        }

        rafId = window.requestAnimationFrame(animate);
      };

      rafId = window.requestAnimationFrame(animate);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          initAndLoad();
        }
      },
      { rootMargin: "1200px 0px" }
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      cleanupListeners?.();
      resizeObserver?.disconnect();
      controls?.dispose();
      envRenderTarget?.dispose();
      pmremGenerator?.dispose();
      clayMat.dispose();
      wireMat.dispose();

      loadedRootRef.current?.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry?.dispose();
        }
      });

      cachedMaterials.forEach((mat) => {
        if (Array.isArray(mat)) {
          mat.forEach(disposeMaterialAndTextures);
        } else {
          disposeMaterialAndTextures(mat);
        }
      });
      cachedMaterials.clear();

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
      lightsRef.current = null;
      controlsRef.current = null;
      loadedRootRef.current = null;
    };
  }, [modelUrl]);

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      {/* Grounded soft ambient shadow beneath the 3D model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 h-10 w-48 -translate-x-1/2 rounded-full bg-black/25 blur-2xl"
      />

      {/* Interactive Three.js canvas host */}
      <div
        ref={containerRef}
        aria-label="Interactive 3D GLB model viewer — drag to rotate"
        className="relative h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Subtle loading readout while streaming GLB */}
      {!isLoaded && !errorMessage && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2.5">
          <div className="flex items-center gap-2.5 rounded-full border border-white/45 bg-gradient-to-r from-[#EDE9FE]/80 to-[#E5E7EB]/75 px-4 py-2 backdrop-blur-md shadow-sm">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-400 border-t-purple-600" />
            <span className="text-[11px] font-medium tracking-wide text-zinc-800">
              Loading 3D Model{loadProgress > 0 ? ` · ${loadProgress}%` : "..."}
            </span>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="rounded-full border border-white/45 bg-gradient-to-r from-[#EDE9FE]/80 to-[#E5E7EB]/75 px-4 py-1.5 text-xs font-medium text-zinc-800 backdrop-blur-md">
            {errorMessage}
          </span>
        </div>
      )}

      {/* Subtle interaction hint once loaded */}
      {isLoaded && (
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/45 bg-gradient-to-r from-[#EDE9FE]/78 to-[#E5E7EB]/72 px-3.5 py-1 text-[10px] font-medium tracking-wide text-zinc-800 backdrop-blur-md shadow-sm">
          Drag to rotate · Double-click to reset
        </div>
      )}
    </div>
  );
}
