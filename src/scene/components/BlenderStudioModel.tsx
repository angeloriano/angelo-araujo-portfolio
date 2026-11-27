import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import type { SceneFocusId } from '@/data/siteContent';

interface BlenderStudioModelProps {
  activeFocus: SceneFocusId;
  onSelectFocus: (focusId: SceneFocusId) => void;
  wireframe?: boolean;
  reducedMotion?: boolean;
  themeMode: 'light' | 'graphite';
}

const MODEL_PATH = '/models/angelo_studio.glb';

export function BlenderStudioModel({
  activeFocus,
  onSelectFocus,
  wireframe = false,
  reducedMotion = false,
  themeMode,
}: BlenderStudioModelProps) {
  const gltf = useGLTF(MODEL_PATH, '/draco/');
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  const headRef = useRef<THREE.Object3D | null>(null);
  const torsoRef = useRef<THREE.Object3D | null>(null);
  const armLRef = useRef<THREE.Object3D | null>(null);
  const armRRef = useRef<THREE.Object3D | null>(null);
  const polyRef = useRef<THREE.Object3D | null>(null);

  const torsoBaseY = useRef(0);
  const headBaseRot = useRef(new THREE.Euler());
  const armLBaseRotX = useRef(0);
  const armRBaseRotX = useRef(0);
  const nodImpulse = useRef(0);

  const [hoveredZone, setHoveredZone] = useState<{
    focusId: SceneFocusId;
    label: string;
    title: string;
    position: [number, number, number];
  } | null>(null);

  // Configure shadows, materials, wireframe toggle, and capture animated bone/group refs
  useEffect(() => {
    headRef.current = scene.getObjectByName('Angelo_Head') || null;
    torsoRef.current = scene.getObjectByName('Angelo_Torso') || null;
    armLRef.current = scene.getObjectByName('Angelo_Arm_L') || null;
    armRRef.current = scene.getObjectByName('Angelo_Arm_R') || null;
    polyRef.current = scene.getObjectByName('Math_Polyhedron') || null;

    if (torsoRef.current) torsoBaseY.current = torsoRef.current.position.y;
    if (headRef.current) headBaseRot.current.copy(headRef.current.rotation);
    if (armLRef.current) armLBaseRotX.current = armLRef.current.rotation.x;
    if (armRRef.current) armRBaseRotX.current = armRRef.current.rotation.x;

    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = mesh.name !== 'Studio_BackWall';
        mesh.receiveShadow = true;

        const mat = mesh.material as THREE.MeshStandardMaterial | undefined;
        if (mat) {
          mat.wireframe = wireframe;
          if (mat.map) mat.map.anisotropy = 8;
          if (mat.emissiveMap) mat.emissiveMap.anisotropy = 8;
          if (mesh.name === 'Studio_BackWall') {
            mat.color.set(themeMode === 'light' ? '#FAF0E4' : '#121620');
            mat.roughness = 0.96;
          }
        }
      }
    });
  }, [scene, wireframe, themeMode]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pointerX = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const pointerY = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);

    if (torsoRef.current && !reducedMotion) {
      torsoRef.current.position.y = torsoBaseY.current + Math.sin(t * 1.6) * 0.006;
    }

    if (headRef.current) {
      nodImpulse.current = THREE.MathUtils.lerp(nodImpulse.current, 0, delta * 5);
      const targetY = headBaseRot.current.y + pointerX * 0.24;
      const targetX = headBaseRot.current.x - pointerY * 0.12 + nodImpulse.current;
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        targetY,
        delta * 4.5
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        targetX,
        delta * 4.5
      );
    }

    if (armLRef.current && armRRef.current && !reducedMotion) {
      armLRef.current.rotation.x = armLBaseRotX.current + Math.sin(t * 2.2) * 0.025;
      armRRef.current.rotation.x = armRBaseRotX.current + Math.cos(t * 2.0) * 0.025;
    }

    if (polyRef.current && !reducedMotion) {
      polyRef.current.rotation.y += delta * 0.45;
      polyRef.current.rotation.x = Math.sin(t * 0.8) * 0.15;
    }
  });

  // Map clicked Blender object ancestry to interactive portfolio pillars
  const resolveZoneFromObject = (
    obj: THREE.Object3D | null
  ): {
    focusId: SceneFocusId;
    label: string;
    title: string;
    position: [number, number, number];
  } | null => {
    let curr: THREE.Object3D | null = obj;
    while (curr) {
      const n = curr.name;
      if (n === 'Angelo_Character') {
        return {
          focusId: 'overview',
          label: 'Protagonista',
          title: 'Ângelo Araújo',
          position: [-0.06, 1.55, 0.38],
        };
      }
      if (
        n.startsWith('Math_') ||
        n.startsWith('Shelf_') ||
        n === 'Wall_Shelf' ||
        n.startsWith('Open_Notebook') ||
        n.startsWith('Desk_Pencil') ||
        n === 'Desk_Lamp' ||
        n.startsWith('Lamp_')
      ) {
        return {
          focusId: 'education',
          label: 'Educação & Matemática',
          title: 'Livros, Geometria & Caderno',
          position: [-0.85, 1.25, 0.05],
        };
      }
      if (
        n.startsWith('Cork_') ||
        n === 'Wall_Corkboard' ||
        n.startsWith('Psycho_') ||
        n.startsWith('Mug_') ||
        n.startsWith('HG_')
      ) {
        return {
          focusId: 'psychoanalysis',
          label: 'Psicanálise & Comportamento',
          title: 'Escuta, Ideias & Reflexões',
          position: [0.64, 1.85, -0.72],
        };
      }
      if (
        n.startsWith('Monitor_') ||
        n === 'AI_LogicCube' ||
        n === 'Smart_Speaker' ||
        n === 'Desk_Keyboard' ||
        n === 'Tech_Group'
      ) {
        return {
          focusId: 'technology',
          label: 'Tecnologia & IA',
          title: 'Sentinela AI, Jogos & Sistemas',
          position: [0.42, 1.38, -0.38],
        };
      }
      curr = curr.parent;
    }
    return null;
  };

  return (
    <group>
      <primitive
        object={scene}
        onPointerOver={(e: { stopPropagation: () => void; object: THREE.Object3D }) => {
          const zone = resolveZoneFromObject(e.object);
          if (zone) {
            e.stopPropagation();
            setHoveredZone(zone);
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerOut={() => {
          setHoveredZone(null);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e: { stopPropagation: () => void; object: THREE.Object3D }) => {
          const zone = resolveZoneFromObject(e.object);
          if (zone) {
            e.stopPropagation();
            if (zone.focusId === 'overview') {
              nodImpulse.current = 0.22;
            }
            onSelectFocus(zone.focusId);
          }
        }}
      />

      {/* Subtle floating data/music nodes rising above the warm amber speaker (like reference!) */}
      <Float speed={reducedMotion ? 0 : 2.0} floatIntensity={0.14} rotationIntensity={0.2}>
        <group position={[1.08, 1.15, -0.34]}>
          <mesh position={[0, 0.04, 0]}>
            <sphereGeometry args={[0.022, 16, 16]} />
            <meshStandardMaterial color="#38BDF8" roughness={0.4} wireframe={wireframe} />
          </mesh>
          <mesh position={[0.06, 0.14, -0.02]}>
            <octahedronGeometry args={[0.024, 0]} />
            <meshStandardMaterial color="#FF8800" roughness={0.4} wireframe={wireframe} />
          </mesh>
          <mesh position={[-0.04, 0.22, 0.02]}>
            <sphereGeometry args={[0.018, 14, 14]} />
            <meshStandardMaterial color="#F472B6" roughness={0.4} wireframe={wireframe} />
          </mesh>
        </group>
      </Float>

      {/* Subtle hover pill on interactive studio props */}
      {hoveredZone && activeFocus === 'overview' && (
        <Html position={hoveredZone.position} center distanceFactor={6} zIndexRange={[10, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-xl border border-black/10 bg-[#2B2927]/90 px-3 py-1.5 text-center text-white shadow-xl backdrop-blur-md">
            <div className="font-mono text-[9px] uppercase tracking-wider text-amber-accent">
              {hoveredZone.label}
            </div>
            <div className="font-display text-xs font-semibold">{hoveredZone.title}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

useGLTF.preload(MODEL_PATH, '/draco/');
