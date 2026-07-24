import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Tower3DProps {
  activeTier?: 'health' | 'wealth' | 'growth' | null;
  onSelectTier?: (tier: 'health' | 'wealth' | 'growth') => void;
}

export const Tower3D: React.FC<Tower3DProps> = ({ activeTier, onSelectTier }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);
  const groupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    let animId: number;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
      camera.position.set(0, 0.3, 7.6);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const width = container.clientWidth || 360;
      const height = container.clientHeight || 480;
      renderer.setSize(width, height);
      container.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xffffff, 0.8));
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
      keyLight.position.set(3, 5, 4);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xf68632, 1.2);
      rimLight.position.set(-4, 2, -3);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0x9fd0ff, 0.8, 20);
      fillLight.position.set(0, -3, 5);
      scene.add(fillLight);

      const group = new THREE.Group();
      scene.add(group);
      groupRef.current = group;

      const glassMaterial = (color: number, opacity: number) => {
        return new THREE.MeshPhongMaterial({
          color,
          transparent: true,
          opacity,
          shininess: 100,
          specular: 0xffffff,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
      };

      const addEdges = (mesh: THREE.Mesh, edgeColor: number) => {
        const edges = new THREE.EdgesGeometry(mesh.geometry, 25);
        const line = new THREE.LineSegments(
          edges,
          new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.6 })
        );
        mesh.add(line);
      };

      // Tầng Nền - Health
      const healthMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.05, 1.62, 1.5, 48, 1, false),
        glassMaterial(0x2e86ab, activeTier === 'health' ? 0.85 : 0.5)
      );
      healthMesh.position.y = -1.35;
      healthMesh.userData = { tier: 'health' };
      addEdges(healthMesh, 0x4aa3d9);
      group.add(healthMesh);

      // Tầng Giữa - Wealth
      const wealthMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 1.05, 1.35, 48, 1, false),
        glassMaterial(0xf68632, activeTier === 'wealth' ? 0.9 : 0.55)
      );
      wealthMesh.position.y = 0.02;
      wealthMesh.userData = { tier: 'wealth' };
      addEdges(wealthMesh, 0xf7a968);
      group.add(wealthMesh);

      // Đỉnh Tháp - Growth
      const growthMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.58, 1.5, 48),
        glassMaterial(0x3e8e63, activeTier === 'growth' ? 0.95 : 0.68)
      );
      growthMesh.position.y = 1.45;
      growthMesh.userData = { tier: 'growth' };
      addEdges(growthMesh, 0x4fae7a);
      group.add(growthMesh);

      // Accent rings
      const createRing = (radius: number, y: number) => {
        const ringMesh = new THREE.Mesh(
          new THREE.TorusGeometry(radius, 0.022, 8, 64),
          new THREE.MeshBasicMaterial({ color: 0xf68632, transparent: true, opacity: 0.95 })
        );
        ringMesh.rotation.x = Math.PI / 2;
        ringMesh.position.y = y;
        group.add(ringMesh);
      };

      createRing(1.05, -0.68);
      createRing(0.58, 0.72);

      // Pedestal Base
      const baseMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(1.68, 1.7, 0.08, 48),
        new THREE.MeshPhongMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
      );
      baseMesh.position.y = -2.14;
      group.add(baseMesh);

      group.rotation.y = 0.4;

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || 360;
        const h = container.clientHeight || 480;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };

      window.addEventListener('resize', handleResize);

      let autoSpeed = 0.003;
      let isDragging = false;
      let previousMouseX = 0;
      let resumeTimeout: NodeJS.Timeout | null = null;

      const onPointerDown = (e: PointerEvent) => {
        isDragging = true;
        previousMouseX = e.clientX;
        autoSpeed = 0;
        if (resumeTimeout) {
          clearTimeout(resumeTimeout);
          resumeTimeout = null;
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (!isDragging) return;
        const deltaX = e.clientX - previousMouseX;
        previousMouseX = e.clientX;
        group.rotation.y += deltaX * 0.008;
      };

      const onPointerUp = () => {
        if (!isDragging) return;
        isDragging = false;
        resumeTimeout = setTimeout(() => {
          autoSpeed = 0.003;
        }, 1800);
      };

      const domElem = renderer.domElement;
      domElem.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);

      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        if (!isDragging) {
          group.rotation.y += autoSpeed;
        }
        group.position.y = Math.sin(elapsedTime * 0.9) * 0.06;
        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        if (resumeTimeout) clearTimeout(resumeTimeout);
        window.removeEventListener('resize', handleResize);
        domElem.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        if (container.contains(domElem)) {
          container.removeChild(domElem);
        }
        renderer.dispose();
      };
    } catch (err) {
      console.warn('WebGL init error, using SVG fallback', err);
      setWebglFailed(true);
    }
  }, [activeTier]);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4">
        <svg viewBox="0 0 420 520" className="w-4/5 filter drop-shadow-2xl animate-pulse">
          <defs>
            <linearGradient id="gGrowthF" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#3E8E63" />
            </linearGradient>
            <linearGradient id="gWealthF" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F7A968" />
              <stop offset="100%" stopColor="#D96A10" />
            </linearGradient>
            <linearGradient id="gHealthF" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7CC0EE" />
              <stop offset="100%" stopColor="#2E6E9E" />
            </linearGradient>
          </defs>
          <rect x="55" y="360" width="310" height="110" rx="16" fill="url(#gHealthF)" opacity="0.88" />
          <rect x="95" y="230" width="230" height="110" rx="16" fill="url(#gWealthF)" opacity="0.9" />
          <rect x="135" y="100" width="150" height="110" rx="16" fill="url(#gGrowthF)" opacity="0.92" />
          <rect x="55" y="358" width="310" height="4" fill="#F28021" opacity="0.9" />
          <rect x="95" y="228" width="230" height="4" fill="#F28021" opacity="0.9" />
        </svg>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing touch-none" />;
};
