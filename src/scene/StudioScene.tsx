import { Component, Suspense, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneFocusId } from '@/data/siteContent';
import type { DeviceCapabilities } from '@/hooks/useDeviceCapabilities';
import { CameraRig } from './components/CameraRig';
import { ReferenceStudio } from './ReferenceStudio';

interface StudioSceneProps {
  activeFocus: SceneFocusId;
  onSelectFocus: (focusId: SceneFocusId) => void;
  wireframe: boolean;
  themeMode: 'light' | 'graphite';
  isMusicPlaying: boolean;
  onToggleAudio: () => void;
  capabilities: DeviceCapabilities;
  onReady: () => void;
  onErrorFallback: () => void;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function StudioScene({
  activeFocus,
  onSelectFocus,
  wireframe,
  themeMode,
  isMusicPlaying,
  onToggleAudio,
  capabilities,
  onReady,
  onErrorFallback,
}: StudioSceneProps) {
  return (
    <WebGLErrorBoundary onError={onErrorFallback}>
      <div className="absolute inset-0 h-full w-full">
        <Canvas
          flat
          dpr={capabilities.dpr}
          camera={{ position: [0, 6, 10], fov: 38, near: 0.01, far: 100 }}
          gl={{
            antialias: !capabilities.isLowPower,
            alpha: false,
            toneMapping: THREE.NoToneMapping,
            powerPreference: 'high-performance',
          }}
          onCreated={() => {
            requestAnimationFrame(() => onReady());
          }}
          onPointerMissed={() => onSelectFocus('overview')}
        >
          <color
            attach="background"
            args={[themeMode === 'light' ? '#f5efe6' : '#121620']}
          />
          <Suspense fallback={null}>
            <CameraRig
              activeFocus={activeFocus}
              isMobile={capabilities.isMobile}
              reducedMotion={capabilities.prefersReducedMotion}
            />
            <ReferenceStudio
              activeFocus={activeFocus}
              onSelectFocus={onSelectFocus}
              wireframe={wireframe}
              themeMode={themeMode}
              isMusicPlaying={isMusicPlaying}
              onToggleAudio={onToggleAudio}
              isMobile={capabilities.isMobile}
              reducedMotion={capabilities.prefersReducedMotion}
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
