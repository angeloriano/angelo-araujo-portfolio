import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

interface SceneLightingProps {
  isLowPower?: boolean;
  themeMode: 'light' | 'graphite';
}

/**
 * Soft diffused clay/vinyl-toy studio lighting matching the warm luminous aesthetic
 * of the reference portfolio, plus optional graphite studio mode.
 */
export function SceneLighting({ isLowPower = false, themeMode }: SceneLightingProps) {
  const isLight = themeMode === 'light';
  const bg = isLight ? '#FAF0E4' : '#121620';

  return (
    <>
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 11, 22]} />

      {/* Seamless studio floor matching room background */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color={isLight ? '#F5E8D8' : '#11151E'} roughness={0.94} />
      </mesh>

      {/* Soft Global Illumination Base */}
      <hemisphereLight
        args={[isLight ? '#FFFBF4' : '#CBD5E1', isLight ? '#EAD9C4' : '#0F131B', isLight ? 1.15 : 0.72]}
      />
      <ambientLight intensity={isLight ? 0.35 : 0.45} color={isLight ? '#FFF8EE' : '#E2E8F0'} />

      {/* Main Key Light from upper-left/front casting soft vinyl-toy shadows */}
      <directionalLight
        position={[-3.8, 6.2, 4.6]}
        intensity={isLight ? 1.45 : 1.55}
        color={isLight ? '#FFF7EB' : '#FFF1DC'}
        castShadow
        shadow-mapSize-width={isLowPower ? 1024 : 2048}
        shadow-mapSize-height={isLowPower ? 1024 : 2048}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
      />

      {/* Gentle warm fill from right-front */}
      <directionalLight
        position={[4.2, 3.4, 3.0]}
        intensity={isLight ? 0.45 : 0.55}
        color={isLight ? '#FFEAD2' : '#93C5FD'}
      />

      {/* Practical warm glow under the articulated desk lamp */}
      <pointLight
        position={[-0.78, 1.14, -0.18]}
        intensity={isLight ? 0.95 : 1.85}
        distance={3.2}
        decay={2}
        color="#FFBA6A"
      />

      {/* Subtle cool monitor bounce illuminating keyboard & hands */}
      <pointLight
        position={[0.05, 1.16, -0.26]}
        intensity={isLight ? 0.35 : 0.85}
        distance={2.6}
        decay={2}
        color="#7DD3FC"
      />

      {/* Procedural Studio Softbox Environment (100% local, zero external HDR fetch) */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={isLight ? 1.6 : 1.2}
          color="#FFF8EE"
          scale={[6, 3, 1]}
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color="#FFE3BD"
          scale={[4, 2, 1]}
          position={[-4, 2, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
      </Environment>

      {/* Soft baked contact shadows under chair, desk legs & rug */}
      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={isLight ? 0.28 : 0.5}
        scale={8.5}
        blur={2.4}
        far={2.6}
        frames={1}
        resolution={isLowPower ? 256 : 512}
        color={isLight ? '#6B523B' : '#030407'}
      />
    </>
  );
}
