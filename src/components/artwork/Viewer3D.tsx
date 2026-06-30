"use client";

import {
  Component,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  ContactShadows,
  Center,
  Bounds,
  useGLTF,
  Html,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useTranslations } from "next-intl";
import { Expand, Rotate } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/* ---------- Error boundary: GLB → procedural fallback ---------- */
class ModelBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function GLBModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

/* ---------- Procedural sculpture (no asset required) ---------- */
const MATERIALS = {
  marble: { color: "#e9e3d6", roughness: 0.35, metalness: 0.05 },
  bronze: { color: "#9a7b4f", roughness: 0.3, metalness: 0.9 },
  stone: { color: "#c4bcab", roughness: 0.6, metalness: 0.05 },
  graphite: { color: "#2a2620", roughness: 0.5, metalness: 0.2 },
} as const;

function ProceduralForm({ tone = "marble" }: { tone?: keyof typeof MATERIALS }) {
  const m = MATERIALS[tone];
  return (
    <group>
      <mesh castShadow position={[0, 0.2, 0]}>
        <torusKnotGeometry args={[0.62, 0.22, 220, 32, 2, 3]} />
        <meshStandardMaterial {...m} />
      </mesh>
      <mesh receiveShadow position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.7, 0.85, 0.25, 64]} />
        <meshStandardMaterial color="#1a1813" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Loader() {
  const t = useTranslations("common");
  return (
    <Html center>
      <span className="text-xs uppercase tracking-widest text-warm">
        {t("loading")}
      </span>
    </Html>
  );
}

export function Viewer3D({
  modelUrl,
  tone = "marble",
}: {
  modelUrl?: string;
  tone?: keyof typeof MATERIALS;
}) {
  const t = useTranslations("common");
  const wrapRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isFs, setIsFs] = useState(false);

  // Keep React state in sync with the actual fullscreen status and, on every
  // enter/exit, nudge the R3F canvas to re-measure its container. Without this
  // the canvas keeps its fullscreen dimensions after exit, shifting the layout.
  useEffect(() => {
    const el = wrapRef.current;
    function onChange() {
      const active = document.fullscreenElement === el;
      setIsFs(active);
      // Let the box settle, then force a resize so the canvas re-fits exactly.
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event("resize"));
      });
    }
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  function toggleFullscreen() {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  }

  return (
    <div
      ref={wrapRef}
      className={cn(
        "relative w-full overflow-hidden border border-warm/15 bg-surface-deep",
        // In fullscreen, fill the screen squarely; otherwise keep the square
        // tile. Restoring the exact pre-fullscreen box prevents layout shift.
        isFs ? "h-screen rounded-none" : "aspect-square rounded-2xl",
      )}
    >
      <Canvas
        shadows
        dpr={[1, 1.8]}
        camera={{ position: [0, 0.5, 4], fov: 38 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        {/* Manual gallery lighting — no external HDR / CDN */}
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 6, 4]} intensity={2.1} castShadow />
        <directionalLight position={[-5, 2, -3]} intensity={0.6} color="#c9a86a" />
        <spotLight position={[0, 7, 2]} angle={0.5} penumbra={1} intensity={1.2} />

        <Suspense fallback={<Loader />}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              {modelUrl ? (
                <ModelBoundary fallback={<ProceduralForm tone={tone} />}>
                  <GLBModel url={modelUrl} />
                </ModelBoundary>
              ) : (
                <ProceduralForm tone={tone} />
              )}
            </Center>
          </Bounds>
        </Suspense>

        <ContactShadows
          position={[0, -1.3, 0]}
          opacity={0.5}
          scale={8}
          blur={2.5}
          far={3}
        />
        <OrbitControls
          ref={controlsRef}
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
          enablePan
          enableZoom
          minDistance={2}
          maxDistance={8}
          makeDefault
        />
      </Canvas>

      {/* Toolbar */}
      <div className="absolute bottom-4 end-4 flex gap-2">
        <button
          type="button"
          onClick={() => setAutoRotate((v) => !v)}
          aria-pressed={autoRotate}
          title={t("reset")}
          className="rounded-full border border-warm/30 bg-ink/70 p-2.5 text-stone backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          <Rotate className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          title={t("fullscreen")}
          className="rounded-full border border-warm/30 bg-ink/70 p-2.5 text-stone backdrop-blur transition-colors hover:border-gold hover:text-gold"
        >
          <Expand className="h-4 w-4" />
        </button>
      </div>

      <span className="pointer-events-none absolute start-4 top-4 text-[0.65rem] uppercase tracking-[0.25em] text-warm/70">
        360°
      </span>
    </div>
  );
}
