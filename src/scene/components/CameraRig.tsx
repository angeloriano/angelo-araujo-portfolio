import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import * as THREE from 'three';
import { CAMERA_PRESETS, type SceneFocusId } from '@/data/siteContent';

interface CameraRigProps {
  activeFocus: SceneFocusId;
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Reference-calibrated camera rig (`position: [0, 6, 10]`, `target: [0, 3, 0]`, `fov: 38`)
 * with smooth GSAP transitions and subtle mouse-driven parallax matching David Heckhoff's setup.
 */
export function CameraRig({ activeFocus, isMobile, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const basePosition = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.position));
  const lookAtTarget = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));
  const currentLookAt = useRef(new THREE.Vector3(...CAMERA_PRESETS.overview.target));

  useEffect(() => {
    const preset = CAMERA_PRESETS[activeFocus];
    const targetPos = isMobile ? preset.mobilePosition : preset.position;
    const targetAim = isMobile ? preset.mobileTarget : preset.target;

    if (reducedMotion) {
      basePosition.current.set(...targetPos);
      lookAtTarget.current.set(...targetAim);
      camera.position.set(...targetPos);
      currentLookAt.current.set(...targetAim);
      camera.lookAt(currentLookAt.current);
      return;
    }

    const tl = gsap.timeline({ defaults: { duration: 1.15, ease: 'power3.inOut' } });
    tl.to(
      basePosition.current,
      { x: targetPos[0], y: targetPos[1], z: targetPos[2] },
      0
    ).to(
      lookAtTarget.current,
      { x: targetAim[0], y: targetAim[1], z: targetAim[2] },
      0
    );

    return () => {
      tl.kill();
    };
  }, [activeFocus, isMobile, reducedMotion, camera]);

  useFrame((state, delta) => {
    const pointerX = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const pointerY = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);

    const parallaxIntensity = activeFocus === 'overview' ? 0.55 : 0.25;
    const desiredX = basePosition.current.x + pointerX * parallaxIntensity;
    const desiredY = basePosition.current.y + pointerY * (parallaxIntensity * 0.6);
    const desiredZ = basePosition.current.z;

    const smooth = Math.min(1, delta * 4.5);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredX, smooth);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredY, smooth);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredZ, smooth);

    currentLookAt.current.lerp(lookAtTarget.current, smooth);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
