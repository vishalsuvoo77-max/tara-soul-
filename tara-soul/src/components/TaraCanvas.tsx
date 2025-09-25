// Tara's Sentient Orb Field – Cinematic Background
'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TaraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x000000, 1, 1000); // Black fog for dark atmosphere
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 300;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    rendererRef.current = renderer;

    // Particle system setup
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      
      // Random positions in a sphere
      positions[i3] = (Math.random() - 0.5) * 800;
      positions[i3 + 1] = (Math.random() - 0.5) * 800;
      positions[i3 + 2] = (Math.random() - 0.5) * 800;

      // Glowing teal colors for dark mode
      colors[i3] = 0; // R
      colors[i3 + 1] = 1; // G (full green)
      colors[i3 + 2] = 1; // B (full blue) - creates teal/cyan

      // Random velocities
      velocities[i3] = (Math.random() - 0.5) * 0.5;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.5;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle material
    const material = new THREE.PointsMaterial({
      size: 2,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    particlesRef.current = particles;

    // Animation loop
    const animate = () => {
      if (!particles || !renderer || !scene) return;

      const positions = particles.geometry.attributes.position.array as Float32Array;
      const time = Date.now() * 0.001;

      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        
        // Floating motion with sine waves
        positions[i3] += velocities[i3] + Math.sin(time + i * 0.01) * 0.1;
        positions[i3 + 1] += velocities[i3 + 1] + Math.cos(time + i * 0.01) * 0.1;
        positions[i3 + 2] += velocities[i3 + 2] + Math.sin(time * 0.5 + i * 0.02) * 0.1;

        // Boundary wrapping
        if (positions[i3] > 400) positions[i3] = -400;
        if (positions[i3] < -400) positions[i3] = 400;
        if (positions[i3 + 1] > 400) positions[i3 + 1] = -400;
        if (positions[i3 + 1] < -400) positions[i3 + 1] = 400;
        if (positions[i3 + 2] > 400) positions[i3 + 2] = -400;
        if (positions[i3 + 2] < -400) positions[i3 + 2] = 400;
      }

      particles.geometry.attributes.position.needsUpdate = true;

      // Rotate the entire particle system
      particles.rotation.x += 0.001;
      particles.rotation.y += 0.002;

      // Camera movement
      camera.position.x = Math.sin(time * 0.1) * 50;
      camera.position.y = Math.cos(time * 0.15) * 30;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!camera || !renderer) return;
      
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
      if (sceneRef.current) {
        sceneRef.current.clear();
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-b from-black via-gray-900 to-black -z-10">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  );
}