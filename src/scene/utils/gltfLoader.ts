import { useGLTF } from '@react-three/drei';
import { useEffect } from 'react';

/**
 * Configures and preloads optimized GLB/GLTF models (with DRACO support via Drei).
 * Ready for dropping in custom Blender-exported `.glb` models in `/public/models/`.
 */
export function useOptimizedGLTF(path: string) {
  const gltf = useGLTF(path, true);

  useEffect(() => {
    gltf.scene.traverse((child) => {
      if ('isMesh' in child && child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [gltf]);

  return gltf;
}

export function preloadOptimizedGLTF(path: string) {
  useGLTF.preload(path, true);
}
