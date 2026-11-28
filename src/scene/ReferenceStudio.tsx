/**
 * 3D Studio Scene & Shaders adapted from David Heckhoff's open-source portfolio
 * (https://david-hckh.com) under personal/educational license attribution,
 * customized for Ângelo Araújo (dark hair, trimmed beard, amber accent, Portuguese UX).
 */

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import gsap from 'gsap';
import type { SceneFocusId } from '@/data/siteContent';

interface ReferenceStudioProps {
  activeFocus: SceneFocusId;
  onSelectFocus: (focusId: SceneFocusId) => void;
  wireframe: boolean;
  themeMode: 'light' | 'graphite';
  isMusicPlaying: boolean;
  onToggleAudio: () => void;
  isMobile: boolean;
  reducedMotion: boolean;
}

const SHADOW_VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SHADOW_FRAG = `
varying vec2 vUv;
uniform sampler2D uTexture;
uniform vec3 uColorBackground;
uniform vec3 uColorShadow;
void main() {
  vec4 shadow = texture2D(uTexture, vUv);
  float intensity = shadow.r;
  vec3 color = mix(uColorShadow.rgb, uColorBackground.rgb, intensity);
  gl_FragColor = vec4(color, 1.0);
}
`;

const DESKTOPS_VERT = `
attribute float scrollIntensity;
attribute float messageIntensity;
varying vec2 vUv;
varying float vScrollIntensity;
varying float vMessageIntensity;
void main() {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  vUv = uv;
  vScrollIntensity = scrollIntensity;
  vMessageIntensity = messageIntensity;
}
`;

const DESKTOPS_FRAG = `
uniform sampler2D uTexture;
uniform float uScrollDepth;
uniform float uMessageIntensity;
varying vec2 vUv;
varying float vScrollIntensity;
varying float vMessageIntensity;
void main() {
  vec2 scrollUv = vec2(vUv.x, vUv.y + uScrollDepth * vScrollIntensity);
  vec4 color = texture2D(uTexture, scrollUv);
  vec2 messageUv = vec2(vUv.x, vUv.y + 0.5);
  vec4 messageColor = texture2D(uTexture, messageUv);
  color = mix(color, messageColor, vMessageIntensity * messageColor.a * uMessageIntensity);
  gl_FragColor = vec4(color.rgb, 1.0);
}
`;

const AVATAR_MATCAP_VERT = `
#include <skinning_pars_vertex>
varying vec3 vNormal;
varying vec3 vViewPosition;
void main() {
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vec4 skinnedNormal = vec4(0.0);
  skinnedNormal += boneMatX * vec4(normal, 0.0) * skinWeight.x;
  skinnedNormal += boneMatY * vec4(normal, 0.0) * skinWeight.y;
  skinnedNormal += boneMatZ * vec4(normal, 0.0) * skinWeight.z;
  skinnedNormal += boneMatW * vec4(normal, 0.0) * skinWeight.w;
  vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
  vViewPosition = viewPosition.xyz;
  vNormal = skinnedNormal.xyz;
}
`;

const AVATAR_MATCAP_FRAG = `
uniform sampler2D uMatcap;
uniform vec3 uTint;
varying vec3 vViewPosition;
varying vec3 vNormal;
void main() {
  vec3 viewDir = normalize(vViewPosition);
  vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
  vec3 y = cross(viewDir, x);
  vec2 uv = vec2(dot(x, vNormal), dot(y, vNormal)) * 0.495 + 0.5;
  vec3 matcapColor = texture2D(uMatcap, uv).rgb * uTint;
  gl_FragColor = vec4(matcapColor, 1.0);
}
`;

const AVATAR_HEAD_VERT = `
#include <skinning_pars_vertex>
varying vec2 vUv;
void main() {
  #include <skinbase_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  #include <project_vertex>
  vUv = uv;
}
`;

const AVATAR_HEAD_FRAG = `
uniform sampler2D uHeadTexture;
uniform vec3 uTint;
varying vec2 vUv;
void main() {
  vec4 tex = texture2D(uHeadTexture, vUv);
  gl_FragColor = vec4(tex.rgb * uTint, 1.0);
}
`;

const AVATAR_FACE_FRAG = `
varying vec2 vUv;
uniform sampler2D uTexture;
uniform float uFrame;
#define ROWS 4.0
#define COLUMNS 4.0
void main() {
  float column = mod(uFrame, COLUMNS);
  float row = floor(uFrame / COLUMNS);
  row = (ROWS - 1.0) - row;
  vec2 uv = vUv;
  uv.x = (uv.x + column) / COLUMNS;
  uv.y = (uv.y + row) / ROWS;
  vec4 textureColor = texture2D(uTexture, uv);
  gl_FragColor = vec4(textureColor.rgb, textureColor.a);
}
`;

const NOTES_VERT = `
attribute float aIndex;
varying vec2 vUv;
varying float vAlpha;
uniform float uTime;
#define TOTAL_COLS 4.0
#define TOTAL_ROWS 4.0
#define FRAME_X 0.0
#define FRAME_Y 3.0
#define SCALE 0.4
#define PI 3.14159
vec2 rotate2D(vec2 pos, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec2(c * pos.x - s * pos.y, s * pos.x + c * pos.y);
}
void main() {
  mat4 spriteViewMatrix = modelViewMatrix;
  float progress = fract(uTime * 0.15 + aIndex);
  float scale = SCALE * (1.0 - progress * 0.4);
  spriteViewMatrix[0][0] = 1.0 * scale;
  spriteViewMatrix[0][1] = 0.0;
  spriteViewMatrix[0][2] = 0.0;
  spriteViewMatrix[1][0] = 0.0;
  spriteViewMatrix[1][1] = 1.0 * scale;
  spriteViewMatrix[1][2] = 0.0;
  vec3 transformed = position;
  vec2 pos = position.xy;
  float rotationAngle = sin(progress * PI * 6.0) * PI * 0.1;
  pos = rotate2D(pos, rotationAngle);
  transformed.xy = pos;
  transformed.x += progress * 2.5;
  transformed.y += progress * 6.0;
  gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);
  vUv = uv;
  vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
  vUv.x += 0.25 * (aIndex * 3.0);
  vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;
  float fadeIn = smoothstep(0.0, 0.15, progress);
  float fadeOut = smoothstep(1.0, 0.7, progress);
  vAlpha = fadeIn * fadeOut;
}
`;

const NOTES_FRAG = `
varying vec2 vUv;
varying float vAlpha;
uniform sampler2D uTexture;
uniform float uOpacity;
void main() {
  vec4 textureColor = texture2D(uTexture, vUv);
  gl_FragColor = vec4(textureColor.rgb, vAlpha * textureColor.a * uOpacity);
}
`;

const HEART_VERT = `
varying vec2 vUv;
varying float vAlpha;
uniform float uProgress;
#define TOTAL_COLS 4.0
#define TOTAL_ROWS 4.0
#define FRAME_X 2.0
#define FRAME_Y 0.0
#define SCALE 0.35
void main() {
  mat4 spriteViewMatrix = modelViewMatrix;
  float scale = SCALE * (0.6 + uProgress * 0.4);
  spriteViewMatrix[0][0] = 1.0 * scale;
  spriteViewMatrix[0][1] = 0.0;
  spriteViewMatrix[0][2] = 0.0;
  spriteViewMatrix[1][0] = 0.0;
  spriteViewMatrix[1][1] = 1.0 * scale;
  spriteViewMatrix[1][2] = 0.0;
  vec3 transformed = position;
  transformed.x += 0.2 * uProgress;
  transformed.y += 1.5 * uProgress;
  transformed.z += 0.3 * uProgress;
  gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);
  vUv = uv;
  vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
  vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;
  float fadeIn = smoothstep(0.0, 0.25, uProgress);
  float fadeOut = smoothstep(1.0, 0.99, uProgress);
  vAlpha = fadeIn * fadeOut;
}
`;

const HEART_FRAG = `
varying vec2 vUv;
varying float vAlpha;
uniform sampler2D uTexture;
void main() {
  vec4 color = texture2D(uTexture, vUv);
  gl_FragColor = vec4(color.rgb, vAlpha * color.a);
}
`;

const FACE_FRAMES = {
  'default-0': 0,
  'default-1': 1,
  'default-2': 2,
  'default-3': 3,
  'proud-0': 12,
} as const;

const ASSET_BASE = `${import.meta.env.BASE_URL}ref3d`;

export function ReferenceStudio({
  onSelectFocus,
  wireframe,
  themeMode,
  isMusicPlaying,
  onToggleAudio,
  isMobile,
  reducedMotion,
}: ReferenceStudioProps) {
  const roomGltf = useGLTF(`${ASSET_BASE}/room.glb`);
  const avatarGltf = useGLTF(`${ASSET_BASE}/avatar.glb`);

  const textures = useTexture({
    room: `${ASSET_BASE}/room.webp`,
    roomShadow: `${ASSET_BASE}/room-shadow.webp`,
    desktops: `${ASSET_BASE}/desktops.webp`,
    face: `${ASSET_BASE}/face-spritesheet.png`,
    head: `${ASSET_BASE}/head-angelo.png`,
    icons: `${ASSET_BASE}/icon-spritesheet.webp`,
    matcapBlack: `${ASSET_BASE}/matcap-black.webp`,
    matcapGray: `${ASSET_BASE}/matcap-gray.webp`,
    matcapSkin: `${ASSET_BASE}/matcap-skin.webp`,
    matcapWhite: `${ASSET_BASE}/matcap-white.webp`,
  });

  const isLight = themeMode === 'light';
  const sceneTint = useMemo(
    () => new THREE.Color(isLight ? '#FFFFFF' : '#7C869E'),
    [isLight]
  );

  // Configure texture orientation & colorspace matching reference engine
  useMemo(() => {
    textures.room.flipY = false;
    textures.room.colorSpace = THREE.SRGBColorSpace;

    textures.roomShadow.flipY = false;
    textures.roomShadow.colorSpace = THREE.SRGBColorSpace;

    textures.desktops.flipY = false;
    textures.desktops.colorSpace = THREE.LinearSRGBColorSpace;
    textures.desktops.wrapS = THREE.RepeatWrapping;
    textures.desktops.wrapT = THREE.RepeatWrapping;

    textures.head.flipY = false;
    textures.head.colorSpace = THREE.LinearSRGBColorSpace;
    textures.head.generateMipmaps = false;

    textures.face.colorSpace = THREE.LinearSRGBColorSpace;
    textures.face.generateMipmaps = false;

    textures.icons.colorSpace = THREE.LinearSRGBColorSpace;
    textures.icons.generateMipmaps = false;
    textures.icons.minFilter = THREE.LinearFilter;
    textures.icons.magFilter = THREE.LinearFilter;

    [
      textures.matcapBlack,
      textures.matcapGray,
      textures.matcapSkin,
      textures.matcapWhite,
    ].forEach((mc) => {
      mc.colorSpace = THREE.LinearSRGBColorSpace;
      mc.generateMipmaps = false;
    });
  }, [textures]);

  const roomGroupRef = useRef<THREE.Group>(null);
  const avatarContainerRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const rightHandBoneRef = useRef<THREE.Bone | null>(null);
  const mouseMeshRef = useRef<THREE.Mesh | null>(null);
  const mouseInitialPos = useRef(new THREE.Vector3());
  const penguinMeshRef = useRef<THREE.Mesh | null>(null);
  const penguinWingsRef = useRef<{ left: THREE.Mesh; right: THREE.Mesh } | null>(null);
  const penguinHopping = useRef(false);
  const heartMeshRef = useRef<THREE.Mesh | null>(null);
  const notesMeshRef = useRef<THREE.Mesh | null>(null);
  const isMusicPlayingRef = useRef(isMusicPlaying);
  isMusicPlayingRef.current = isMusicPlaying;

  const actionsRef = useRef<{
    idle?: THREE.AnimationAction;
    wave?: THREE.AnimationAction;
    leftDesktop?: THREE.AnimationAction;
  }>({});
  const wavingStrength = useRef({ value: reducedMotion ? 0 : 1 });
  const faceFrameState = useRef<{ mode: 'default' | 'proud'; blink: number }>({
    mode: reducedMotion ? 'default' : 'proud',
    blink: 0,
  });

  // Shared Shader Uniforms
  const shadowUniforms = useMemo(
    () => ({
      uTexture: { value: textures.roomShadow },
      uColorBackground: { value: new THREE.Color('#f5efe6').convertLinearToSRGB() },
      uColorShadow: { value: new THREE.Color('rgb(215, 194, 169)') },
    }),
    [textures.roomShadow]
  );

  const desktopsUniforms = useMemo(
    () => ({
      uTexture: { value: textures.desktops },
      uScrollDepth: { value: 0 },
      uMessageIntensity: { value: 0 },
    }),
    [textures.desktops]
  );

  const faceUniforms = useMemo(
    () => ({
      uTexture: { value: textures.face },
      uFrame: { value: 0 },
    }),
    [textures.face]
  );

  const notesUniforms = useMemo(
    () => ({
      uTexture: { value: textures.icons },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    }),
    [textures.icons]
  );

  const heartUniforms = useMemo(
    () => ({
      uTexture: { value: textures.icons },
      uProgress: { value: 0 },
    }),
    [textures.icons]
  );

  // Update shadow colors on theme switch
  useEffect(() => {
    if (isLight) {
      shadowUniforms.uColorBackground.value
        .set('#f5efe6')
        .convertLinearToSRGB();
      shadowUniforms.uColorShadow.value.set('rgb(215, 194, 169)');
    } else {
      shadowUniforms.uColorBackground.value
        .set('#121620')
        .convertLinearToSRGB();
      shadowUniforms.uColorShadow.value.set('rgb(10, 13, 20)');
    }
  }, [isLight, shadowUniforms]);

  // Build Room + Merged Desktops + Notes + Shadow Catcher
  const {
    roomMeshes,
    shadowCatcherMesh,
    desktopsMesh,
    notesMesh,
    heartMesh,
    roomMaterial,
  } = useMemo(() => {
    const mat = new THREE.MeshBasicMaterial({
      map: textures.room,
      color: sceneTint,
      wireframe,
    });

    const roomChildren = roomGltf.scene.children;
    const findMesh = (name: string) =>
      roomChildren.find((c) => c.name === name)?.clone(true) as THREE.Mesh | undefined;

    const names = [
      'blackboard',
      'carpet',
      'chair',
      'frame',
      'mouse',
      'music',
      'plant',
      'room',
      'shelf',
      'penguin',
    ];
    const clonedMeshes: THREE.Mesh[] = [];

    names.forEach((n) => {
      const m = findMesh(n);
      if (!m) return;
      m.material = mat;

      if (n === 'carpet') {
        m.renderOrder = -10;
        m.onBeforeRender = () => {
          mat.depthWrite = false;
        };
        m.onAfterRender = () => {
          mat.depthWrite = true;
        };
      }

      if (n === 'penguin') {
        const leftWing = findMesh('penguin-wing-left');
        const rightWing = findMesh('penguin-wing-right');
        if (leftWing && rightWing) {
          leftWing.material = mat;
          rightWing.material = mat;
          m.add(leftWing);
          m.add(rightWing);
          penguinWingsRef.current = { left: leftWing, right: rightWing };
        }
        penguinMeshRef.current = m;
      }

      if (n === 'mouse') {
        mouseMeshRef.current = m;
        mouseInitialPos.current.copy(m.position);
      }

      clonedMeshes.push(m);
    });

    // Shadow catcher plane
    const sc = findMesh('shadow-catcher');
    if (sc) {
      sc.material = new THREE.ShaderMaterial({
        vertexShader: SHADOW_VERT,
        fragmentShader: SHADOW_FRAG,
        depthWrite: false,
        depthTest: false,
        uniforms: shadowUniforms,
      });
      sc.renderOrder = -1000;
    }

    // Desktops merged screen mesh
    let dMesh: THREE.Mesh | null = null;
    const d0 = roomChildren.find((c) => c.name === 'desktop-plane-0') as THREE.Mesh | undefined;
    const d1 = roomChildren.find((c) => c.name === 'desktop-plane-1') as THREE.Mesh | undefined;
    if (d0 && d1) {
      const g0 = d0.geometry.clone();
      const g1 = d1.geometry.clone();
      g0.translate(d0.position.x, d0.position.y, d0.position.z);
      g1.translate(d1.position.x, d1.position.y, d1.position.z);

      const s0 = new Float32Array(g0.attributes.position.count).fill(1);
      const s1 = new Float32Array(g1.attributes.position.count).fill(0);
      g0.setAttribute('scrollIntensity', new THREE.BufferAttribute(s0, 1));
      g1.setAttribute('scrollIntensity', new THREE.BufferAttribute(s1, 1));

      const m0 = new Float32Array(g0.attributes.position.count).fill(0);
      const m1 = new Float32Array(g1.attributes.position.count).fill(1);
      g0.setAttribute('messageIntensity', new THREE.BufferAttribute(m0, 1));
      g1.setAttribute('messageIntensity', new THREE.BufferAttribute(m1, 1));

      const merged = BufferGeometryUtils.mergeGeometries([g0, g1]);
      if (merged) {
        dMesh = new THREE.Mesh(
          merged,
          new THREE.ShaderMaterial({
            vertexShader: DESKTOPS_VERT,
            fragmentShader: DESKTOPS_FRAG,
            uniforms: desktopsUniforms,
          })
        );
      }
    }

    // Notes particles rising from speaker
    let nMesh: THREE.Mesh | null = null;
    const musicObj = clonedMeshes.find((c) => c.name === 'music');
    if (musicObj) {
      const planes: THREE.BufferGeometry[] = [];
      for (let i = 0; i < 3; i++) {
        const p = new THREE.PlaneGeometry(1, 1);
        const arr = new Float32Array(p.getAttribute('position').count).fill(i / 3);
        p.setAttribute('aIndex', new THREE.BufferAttribute(arr, 1));
        planes.push(p);
      }
      const mergedNotes = BufferGeometryUtils.mergeGeometries(planes, false);
      if (mergedNotes) {
        nMesh = new THREE.Mesh(
          mergedNotes,
          new THREE.ShaderMaterial({
            vertexShader: NOTES_VERT,
            fragmentShader: NOTES_FRAG,
            depthTest: false,
            depthWrite: false,
            transparent: true,
            uniforms: notesUniforms,
          })
        );
        nMesh.renderOrder = -1;
        nMesh.visible = false;
        nMesh.position.set(
          musicObj.position.x - 0.4,
          musicObj.position.y + 0.4,
          musicObj.position.z + 0.2
        );
        notesMeshRef.current = nMesh;
      }
    }

    // Penguin Heart Sprite
    let hMesh: THREE.Mesh | null = null;
    const pengObj = clonedMeshes.find((c) => c.name === 'penguin');
    if (pengObj) {
      hMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.ShaderMaterial({
          vertexShader: HEART_VERT,
          fragmentShader: HEART_FRAG,
          transparent: true,
          uniforms: heartUniforms,
        })
      );
      hMesh.position.set(
        pengObj.position.x + 0.1,
        pengObj.position.y + 0.4,
        pengObj.position.z + 0.1
      );
      hMesh.visible = false;
      heartMeshRef.current = hMesh;
    }

    return {
      roomMeshes: clonedMeshes,
      shadowCatcherMesh: sc || null,
      desktopsMesh: dMesh,
      notesMesh: nMesh,
      heartMesh: hMesh,
      roomMaterial: mat,
    };
  }, [
    roomGltf.scene,
    textures.room,
    shadowUniforms,
    desktopsUniforms,
    notesUniforms,
    heartUniforms,
  ]);

  // Update wireframe & tint dynamically without rebuilding meshes
  useEffect(() => {
    roomMaterial.wireframe = wireframe;
    roomMaterial.color.copy(sceneTint);
  }, [wireframe, sceneTint, roomMaterial]);

  // Clone Rigged Avatar & Apply Ângelo's Custom MatCaps + Dark Hair + Trimmed Beard + Amber Pin
  const avatarMesh = useMemo(() => {
    const root = SkeletonUtils.clone(avatarGltf.scene.children[0]) as THREE.Object3D;
    root.frustumCulled = false;

    const makeMatcapShader = (tex: THREE.Texture) =>
      new THREE.ShaderMaterial({
        vertexShader: AVATAR_MATCAP_VERT,
        fragmentShader: AVATAR_MATCAP_FRAG,
        wireframe,
        uniforms: {
          uMatcap: { value: tex },
          uTint: { value: sceneTint },
        },
      });

    root.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.frustumCulled = false;
        child.renderOrder = child.name === 'face' ? 25 : 24;

        if (child.name === 'face') {
          child.material = new THREE.ShaderMaterial({
            vertexShader: AVATAR_HEAD_VERT,
            fragmentShader: AVATAR_FACE_FRAG,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            uniforms: faceUniforms,
          });
        } else if (child.name === 'head') {
          child.material = new THREE.ShaderMaterial({
            vertexShader: AVATAR_HEAD_VERT,
            fragmentShader: AVATAR_HEAD_FRAG,
            wireframe,
            uniforms: {
              uHeadTexture: { value: textures.head },
              uTint: { value: sceneTint },
            },
          });
        } else if (child.name === 'gray') {
          child.material = makeMatcapShader(textures.matcapGray);
        } else if (child.name === 'skin') {
          child.material = makeMatcapShader(textures.matcapSkin);
        } else if (child.name === 'white') {
          child.material = makeMatcapShader(textures.matcapWhite);
        } else {
          child.material = makeMatcapShader(textures.matcapBlack);
        }
      }
    });

    const brain = root.getObjectByName('brain');
    if (brain) root.remove(brain);

    rightHandBoneRef.current = root.getObjectByName('bone-right-hand') as THREE.Bone | null;

    // Attach Ângelo's subtle amber lapel pin on spine2Bone (beard is now UV-baked onto head-angelo.png)
    const spine2 = root.getObjectByName('spine2Bone');
    if (spine2) {
      const amberPin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.02, 16),
        new THREE.MeshBasicMaterial({ color: '#FF8800' })
      );
      amberPin.position.set(0.15, 0.02, 0.24);
      amberPin.rotation.set(Math.PI / 2, 0, 0);
      spine2.add(amberPin);
    }

    return root;
  }, [
    avatarGltf.scene,
    textures.face,
    textures.head,
    textures.matcapBlack,
    textures.matcapGray,
    textures.matcapSkin,
    textures.matcapWhite,
    faceUniforms,
  ]);

  // Update avatar wireframe & tint on theme toggle
  useEffect(() => {
    avatarMesh.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material instanceof THREE.ShaderMaterial) {
        if (child.name !== 'face') {
          child.material.wireframe = wireframe;
          if (child.material.uniforms.uTint) {
            child.material.uniforms.uTint.value.copy(sceneTint);
          }
        }
      }
    });
  }, [avatarMesh, wireframe, sceneTint]);

  // Setup Avatar Skeletal Animations (idle + wave + occasional left-desktop) & Face Blinks
  useEffect(() => {
    const mixer = new THREE.AnimationMixer(avatarMesh);
    mixerRef.current = mixer;

    const findClip = (name: string) =>
      avatarGltf.animations.find((clip) => clip.name === name);

    const idleClip = findClip('idle');
    const waveClip = findClip('wave');
    const leftClip = findClip('left-desktop');

    if (idleClip) {
      const idleAction = mixer.clipAction(idleClip);
      idleAction.loop = THREE.LoopPingPong;
      idleAction.weight = 1;
      idleAction.play();
      actionsRef.current.idle = idleAction;
    }

    if (leftClip) {
      const leftAction = mixer.clipAction(leftClip);
      leftAction.repetitions = 1;
      leftAction.clampWhenFinished = true;
      leftAction.weight = 0;
      actionsRef.current.leftDesktop = leftAction;
    }

    let waveTween: gsap.core.Tween | null = null;
    let waveStartTimer: gsap.core.Tween | null = null;
    if (waveClip && !reducedMotion) {
      const waveAction = mixer.clipAction(waveClip);
      waveAction.loop = THREE.LoopOnce;
      waveAction.clampWhenFinished = true;
      actionsRef.current.wave = waveAction;

      wavingStrength.current.value = 0;
      faceFrameState.current.mode = 'default';

      // Trigger friendly wave right after loading curtain lifts
      waveStartTimer = gsap.delayedCall(0.7, () => {
        waveAction.reset().play();
        faceFrameState.current.mode = 'proud';
        wavingStrength.current.value = 1;
        waveTween = gsap.to(wavingStrength.current, {
          value: 0,
          duration: 0.45,
          delay: Math.max(0.5, waveClip.duration - 0.25),
          onStart: () => {
            faceFrameState.current.mode = 'default';
          },
        });
      });
    } else {
      wavingStrength.current.value = 0;
      faceFrameState.current.mode = 'default';
    }

    // Natural Blink Interval
    let blinkTimer: gsap.core.Tween | null = null;
    const scheduleBlink = () => {
      blinkTimer = gsap.delayedCall(3 + Math.random() * 3, () => {
        scheduleBlink();
        if (faceFrameState.current.mode !== 'default' || reducedMotion) return;
        const tl = gsap.timeline();
        tl.to(faceFrameState.current, { blink: 3, duration: 0.12, ease: 'power2.out' });
        tl.to(faceFrameState.current, { blink: 0, duration: 0.2, ease: 'power2.out' });
      });
    };
    scheduleBlink();

    // Monitor scroll interval
    let scrollTimer: gsap.core.Tween | null = null;
    const scheduleScroll = () => {
      scrollTimer = gsap.delayedCall(Math.random() * 2 + 3, () => {
        scheduleScroll();
        if (reducedMotion) return;
        const scrollDepth = Math.random() * 0.5 - 0.25;
        gsap.to(desktopsUniforms.uScrollDepth, { value: scrollDepth, duration: 1 });
      });
    };
    scheduleScroll();

    return () => {
      waveStartTimer?.kill();
      waveTween?.kill();
      blinkTimer?.kill();
      scrollTimer?.kill();
      mixer.stopAllAction();
    };
  }, [avatarMesh, avatarGltf.animations, reducedMotion, desktopsUniforms]);

  const triggerWave = () => {
    if (reducedMotion || !actionsRef.current.wave) return;
    const waveAction = actionsRef.current.wave;
    waveAction.reset().play();
    faceFrameState.current.mode = 'proud';
    gsap.killTweensOf(wavingStrength.current);
    gsap.fromTo(
      wavingStrength.current,
      { value: 1 },
      {
        value: 0,
        duration: 0.45,
        delay: Math.max(0.5, waveAction.getClip().duration - 0.25),
        onStart: () => {
          faceFrameState.current.mode = 'default';
        },
      }
    );
  };

  const triggerPenguinHop = () => {
    const peng = penguinMeshRef.current;
    const wings = penguinWingsRef.current;
    if (!peng || !wings || penguinHopping.current) return;
    penguinHopping.current = true;

    const baseY = peng.position.y;
    const tl = gsap.timeline({
      onComplete: () => {
        penguinHopping.current = false;
      },
    });
    tl.to(peng.position, { y: baseY + 0.55, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, 0);
    tl.to(wings.left.rotation, { x: 0.4, duration: 0.1, repeat: 7, yoyo: true }, 0);
    tl.to(wings.right.rotation, { x: -0.4, duration: 0.1, repeat: 7, yoyo: true }, 0);

    if (heartMeshRef.current) {
      heartMeshRef.current.visible = true;
      tl.fromTo(heartUniforms.uProgress, { value: 0 }, { value: 1, duration: 0.8, ease: 'power2.out' }, 0);
      tl.set(heartMeshRef.current, { visible: false });
    }
  };

  useFrame((_, delta) => {
    const dt = Math.min(0.05, delta);

    if (mixerRef.current) {
      if (actionsRef.current.idle) {
        actionsRef.current.idle.weight = 1 - wavingStrength.current.value;
      }
      if (actionsRef.current.wave) {
        actionsRef.current.wave.weight = wavingStrength.current.value;
      }
      mixerRef.current.update(dt);
    }

    // Update blinking / proud smile frame
    if (faceFrameState.current.mode === 'proud') {
      faceUniforms.uFrame.value = FACE_FRAMES['proud-0'];
    } else {
      const idx = Math.round(faceFrameState.current.blink) as 0 | 1 | 2 | 3;
      faceUniforms.uFrame.value = FACE_FRAMES[`default-${idx}`];
    }

    // Update floating music notes synced with actual speaker playback
    const targetNotesOpacity = isMusicPlayingRef.current ? 1 : 0;
    const opacitySpeed = targetNotesOpacity === 1 ? 0.04 : 0.12;
    notesUniforms.uOpacity.value = THREE.MathUtils.lerp(
      notesUniforms.uOpacity.value,
      targetNotesOpacity,
      opacitySpeed
    );
    if (notesMeshRef.current) {
      notesMeshRef.current.visible = notesUniforms.uOpacity.value > 0.01;
    }
    if (!reducedMotion && notesUniforms.uOpacity.value > 0.01) {
      notesUniforms.uTime.value += dt;
    }

    // Sync desk mouse position gently with right hand bone when typing
    if (mouseMeshRef.current && rightHandBoneRef.current && wavingStrength.current.value < 0.1) {
      const handPos = new THREE.Vector3();
      rightHandBoneRef.current.getWorldPosition(handPos);
      if (roomGroupRef.current) {
        roomGroupRef.current.worldToLocal(handPos);
      }
      if (
        handPos.y <= 1.8 &&
        handPos.x >= -0.9 &&
        handPos.x <= -0.7 &&
        handPos.z >= -0.6 &&
        handPos.z <= -0.28
      ) {
        mouseMeshRef.current.position.x = handPos.x;
        mouseMeshRef.current.position.z = handPos.z - 0.15;
        mouseMeshRef.current.position.y = mouseInitialPos.current.y;
      }
    }
  });

  const handleRoomClick = (name: string) => {
    if (name === 'penguin') {
      triggerPenguinHop();
      onSelectFocus('education');
      return;
    }
    if (name === 'shelf') {
      onSelectFocus('education');
      return;
    }
    if (name === 'blackboard') {
      onSelectFocus('psychoanalysis');
      return;
    }
    if (name === 'music') {
      onToggleAudio();
      return;
    }
    if (name === 'frame') {
      onSelectFocus('technology');
    }
  };

  // Align avatar directly with room chair & monitors (idle pose faces -X, right hand over mouse)
  const stagePosition: [number, number, number] = isMobile ? [0, 0, 0] : [2, 0, 0];
  const roomRotY = isMobile ? -2.1 : -2.3;
  const avatarRotY = roomRotY;

  return (
    <group>
      {/* Baked Reference Room */}
      <group ref={roomGroupRef} position={stagePosition} rotation={[0, roomRotY, 0]}>
        {shadowCatcherMesh && <primitive object={shadowCatcherMesh} />}
        {roomMeshes.map((m) => (
          <primitive
            key={m.name}
            object={m}
            onPointerOver={(e: { stopPropagation: () => void }) => {
              if (['penguin', 'shelf', 'blackboard', 'music'].includes(m.name)) {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
              }
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
            onClick={(e: { stopPropagation: () => void }) => {
              if (['penguin', 'shelf', 'blackboard', 'music', 'frame'].includes(m.name)) {
                e.stopPropagation();
                handleRoomClick(m.name);
              }
            }}
          />
        ))}
        {desktopsMesh && (
          <primitive
            object={desktopsMesh}
            onPointerOver={(e: { stopPropagation: () => void }) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
            onClick={(e: { stopPropagation: () => void }) => {
              e.stopPropagation();
              onSelectFocus('technology');
            }}
          />
        )}
        {notesMesh && <primitive object={notesMesh} />}
        {heartMesh && <primitive object={heartMesh} />}

        {/* High-contrast Minimalist Keyboard & Mouse Pad directly in front of Ângelo */}
        <group position={[-0.64, 1.49, 0.24]} rotation={[0, 0.04, 0]}>
          {/* Dark slate aluminum keyboard frame */}
          <mesh>
            <boxGeometry args={[0.42, 0.04, 0.96]} />
            <meshBasicMaterial color={isLight ? '#393B44' : '#1E2430'} wireframe={wireframe} />
          </mesh>
          {/* Crisp light-grey keycap rows + amber ESC accent */}
          {[-0.11, 0, 0.11].map((kx, rIdx) => (
            <mesh key={rIdx} position={[kx, 0.024, 0]}>
              <boxGeometry args={[0.078, 0.018, 0.84]} />
              <meshBasicMaterial color={isLight ? '#EDEAE4' : '#64748B'} wireframe={wireframe} />
            </mesh>
          ))}
          <mesh position={[-0.11, 0.026, 0.37]}>
            <boxGeometry args={[0.078, 0.02, 0.082]} />
            <meshBasicMaterial color="#FF8800" wireframe={wireframe} />
          </mesh>
        </group>
      </group>

      {/* Rigged Animated Avatar (Ângelo Araújo) */}
      <group
        ref={avatarContainerRef}
        position={stagePosition}
        rotation={[0, avatarRotY, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          triggerWave();
          onSelectFocus('overview');
        }}
      >
        <primitive object={avatarMesh} />
      </group>
    </group>
  );
}

useGLTF.preload(`${import.meta.env.BASE_URL}ref3d/room.glb`);
useGLTF.preload(`${import.meta.env.BASE_URL}ref3d/avatar.glb`);
