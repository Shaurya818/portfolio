import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  float harmonicWave(vec3 p, float t) {
    float w1 = sin(p.x * 2.1 + t * 0.55) * cos(p.y * 1.9 - t * 0.42);
    float w2 = sin(p.z * 2.5 + t * 0.35) * cos(p.x * 1.6 + p.y * 1.4 - t * 0.3);
    float w3 = sin((p.x + p.y + p.z) * 3.1 - t * 0.65);
    return w1 * 0.52 + w2 * 0.32 + w3 * 0.16;
  }

  void main() {
    float disp = harmonicWave(position, uTime);
    float pointerInfluence = dot(normalize(position), normalize(vec3(uPointer.x, uPointer.y, 1.0)));
    float totalDisp = disp * 0.145 + pointerInfluence * 0.045;

    vec3 displaced = position + normal * totalDisp;

    // Approximate perturbed normal via small neighbor offsets
    vec3 tangent = normalize(abs(normal.y) < 0.99 ? cross(normal, vec3(0.0, 1.0, 0.0)) : cross(normal, vec3(1.0, 0.0, 0.0)));
    vec3 bitangent = normalize(cross(normal, tangent));
    float eps = 0.05;
    float dT = harmonicWave(position + tangent * eps, uTime) * 0.145;
    float dB = harmonicWave(position + bitangent * eps, uTime) * 0.145;
    vec3 perturbedNormal = normalize(normal - tangent * (dT - disp * 0.145) / eps - bitangent * (dB - disp * 0.145) / eps);

    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(mat3(modelMatrix) * perturbedNormal);
    vDisplacement = totalDisp;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uMidColor;
  uniform vec3 uGoldColor;
  uniform vec3 uSilverColor;
  uniform vec3 uKeyLightPos;
  uniform vec3 uRimLightPos;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L1 = normalize(uKeyLightPos - vWorldPos);
    vec3 L2 = normalize(uRimLightPos - vWorldPos);

    // Fresnel edge luminance for metallic champagne rim
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.1);

    // Diffuse & sharp anisotropic-feeling specular highlights
    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 56.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 28.0);

    // Obsidian base modulated by subtle displacement depth
    float crest = smoothstep(-0.12, 0.14, vDisplacement);
    vec3 color = mix(uBaseColor, uMidColor, crest * 0.65 + diff1 * 0.35);

    // Platinum key sheen
    color += uSilverColor * (spec1 * 0.72 + diff1 * 0.12);

    // Restrained champagne gold rim + grazing highlight
    color += uGoldColor * (fresnel * 0.62 + spec2 * 0.38 + diff2 * 0.11);

    gl_FragColor = vec4(color, 1.0);
  }
`;

interface HeroSculptureProps {
  reducedMotion: boolean;
}

export function HeroSculpture({ reducedMotion }: HeroSculptureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Graceful capability check
    let renderer: THREE.WebGLRenderer;
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
      if (!gl) {
        setFallback(true);
        return;
      }
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const isMobile = window.innerWidth < 768;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
    camera.position.set(0, 0, isMobile ? 7.8 : 7.4);

    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(0.92);
    scene.add(rootGroup);

    // 1. Central procedural obsidian metallic monolith with custom GLSL shader
    const coreGeo = new THREE.IcosahedronGeometry(1.36, isMobile ? 28 : 42);
    const coreUniforms = {
      uTime: { value: 2.1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uBaseColor: { value: new THREE.Color('#090a0e') },
      uMidColor: { value: new THREE.Color('#1d2028') },
      uGoldColor: { value: new THREE.Color('#c8b084') },
      uSilverColor: { value: new THREE.Color('#dce1ec') },
      uKeyLightPos: { value: new THREE.Vector3(4.5, 5.2, 4.0) },
      uRimLightPos: { value: new THREE.Vector3(-4.2, -3.5, 2.8) },
    };
    const coreMat = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Architectural outer geodesic wireframe lattice
    const cageGeo = new THREE.IcosahedronGeometry(1.78, 1);
    const edgesGeo = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xc8b084,
      transparent: true,
      opacity: 0.22,
    });
    const cageLines = new THREE.LineSegments(edgesGeo, cageMat);
    rootGroup.add(cageLines);
    cageGeo.dispose();

    // 3. Dual precision orbital gimbal rings
    const ringGeo1 = new THREE.TorusGeometry(2.14, 0.0085, 8, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xedeff3,
      transparent: true,
      opacity: 0.26,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.42, 0.006, 8, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xc8b084,
      transparent: true,
      opacity: 0.34,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.y = -Math.PI * 0.24;
    rootGroup.add(ring2);

    // Small orbital nodes on ring1 for kinetic focal points
    const nodeGeo = new THREE.SphereGeometry(0.036, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xdfd0b2 });
    const nodeA = new THREE.Mesh(nodeGeo, nodeMat);
    nodeA.position.set(2.14, 0, 0);
    ring1.add(nodeA);

    const nodeB = new THREE.Mesh(nodeGeo, nodeMat);
    nodeB.position.set(-2.42, 0, 0);
    ring2.add(nodeB);

    // 4. Restrained atmospheric platinum/champagne particle field
    const particleCount = isMobile ? 220 : 460;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const gold = new THREE.Color('#c8b084');
    const silver = new THREE.Color('#cbd2df');

    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const mixColor = Math.random() > 0.72 ? gold : silver;
      colors[i * 3] = mixColor.r;
      colors[i * 3 + 1] = mixColor.g;
      colors[i * 3 + 2] = mixColor.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.028 : 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive state (mutable refs, zero React re-renders)
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;
    let isVisible = true;
    let isTabHidden = document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleScroll = () => {
      targetScroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4);
    };

    const handleResize = () => {
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.position.z = window.innerWidth < 768 ? 7.8 : 7.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const handleVisibility = () => {
      isTabHidden = document.hidden;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallback(true);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Render one crisp initial frame immediately
    rootGroup.rotation.set(0.24, -0.35, 0);
    renderer.render(scene, camera);

    if (!reducedMotion) {
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || isTabHidden) return;

        const elapsed = clock.getElapsedTime();

        // Smooth exponential damping
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;
        currentScroll += (targetScroll - currentScroll) * 0.06;

        coreUniforms.uTime.value = 2.1 + elapsed * 0.92;
        coreUniforms.uPointer.value.set(currentPointer.x, currentPointer.y);

        rootGroup.rotation.y = -0.35 + elapsed * 0.14 + currentPointer.x * 0.34 + currentScroll * 0.7;
        rootGroup.rotation.x = 0.24 - currentPointer.y * 0.22 + currentScroll * 0.25;
        rootGroup.position.y = Math.sin(elapsed * 0.55) * 0.08 - currentScroll * 0.45;

        cageLines.rotation.y = -elapsed * 0.08;
        cageLines.rotation.z = elapsed * 0.045;

        ring1.rotation.z = elapsed * 0.16;
        ring2.rotation.z = -elapsed * 0.11;

        particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.06;
        particles.rotation.x = currentPointer.y * 0.04;

        renderer.render(scene, camera);
      };
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      coreGeo.dispose();
      coreMat.dispose();
      edgesGeo.dispose();
      cageMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (fallback) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center"
        aria-hidden="true"
      >
        <div className="relative h-72 w-72 sm:h-96 sm:w-96">
          <div className="spin-slow absolute inset-0 rounded-full border border-[#c8b084]/25" />
          <div
            className="absolute inset-8 rounded-full border border-[#edeff3]/15"
            style={{ transform: 'rotate(28deg) scaleY(0.45)' }}
          />
          <div
            className="absolute inset-12 rounded-full border border-[#c8b084]/30"
            style={{ transform: 'rotate(-32deg) scaleY(0.45)' }}
          />
          <div
            className="absolute inset-16 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 34% 28%, #2a2e39 0%, #101217 48%, #070709 86%)',
              boxShadow:
                'inset -16px -22px 44px rgba(0,0,0,0.9), inset 8px 10px 30px rgba(200,176,132,0.18), 0 28px 80px rgba(0,0,0,0.75)',
            }}
          />
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
