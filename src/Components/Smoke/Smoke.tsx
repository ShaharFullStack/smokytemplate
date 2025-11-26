import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './Smoke.css';

const Smoke: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Capture the container ref for cleanup
    const container = containerRef.current;

    let camera: THREE.PerspectiveCamera;
    let scene: THREE.Scene;
    let renderer: THREE.WebGLRenderer;
    let clock: THREE.Clock;
    let smokeParticles: THREE.Mesh[] = [];
    let directionalLight: THREE.DirectionalLight;
    let ambientLight: THREE.AmbientLight;

    // Function to get current theme
    const getCurrentTheme = () => {
      return document.documentElement.getAttribute('data-theme') || 'dark';
    };

    // Function to update lighting based on theme
    const updateLighting = () => {
      const theme = getCurrentTheme();
      if (theme === 'light') {
        // Brighter lighting for light mode
        directionalLight.intensity = 3.2;
        ambientLight.intensity = 3.8;
      } else {
        // Subtle lighting for dark mode
        directionalLight.intensity = 1.5;
        ambientLight.intensity = 1.3;
      }
    };

    const init = () => {
      // Get viewport dimensions for full-page background
      const width = window.innerWidth;
      const height = window.innerHeight;

      // Setup clock
      clock = new THREE.Clock();

      // Setup renderer
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0); // Transparent background
      container.appendChild(renderer.domElement);
      rendererRef.current = renderer;

      // Setup scene
      scene = new THREE.Scene();

      // Setup camera
      camera = new THREE.PerspectiveCamera(75, width / height, 1, 10000);
      camera.position.z = 1000;
      scene.add(camera);

      // Setup lighting (will be adjusted based on theme)
      directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
      directionalLight.position.set(0, 0, 1);
      scene.add(directionalLight);

      // Add ambient light
      ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
      scene.add(ambientLight);

      // Set initial lighting based on current theme
      updateLighting();

      // Load smoke texture and create particles
      const textureLoader = new THREE.TextureLoader();
      textureLoader.load(
        'https://s3-us-west-2.amazonaws.com/s.cdpn.io/95637/Smoke-Element.png',
        (smokeTexture) => {
          const smokeGeo = new THREE.PlaneGeometry(300, 300);

          // Cyan smoke particles (left side) - subtle and elegant
          const cyanMaterial = new THREE.MeshLambertMaterial({
            color: 0x5DC0CD, // Turquoise from brand colors
            map: smokeTexture,
            transparent: true,
            opacity: 0.2,
          });

          for (let p = 0; p < 290; p++) {
            const particle = new THREE.Mesh(smokeGeo, cyanMaterial);
            // Position on left side of screen
            particle.position.set(
              Math.random() * (width / 2) - (width / 2),
              Math.random() * height - (height / 2),
              Math.random() * 1000 - 100
            );
            particle.rotation.z = Math.random() * 360;
            scene.add(particle);
            smokeParticles.push(particle);
          }

          // Orange smoke particles (right side)
          const orangeMaterial = new THREE.MeshLambertMaterial({
            color: 0xFE791D, // Orange from brand colors
            map: smokeTexture,
            transparent: true,
            opacity: 0.75,
          });

          for (let p = 0; p < 295; p++) {
            const particle = new THREE.Mesh(smokeGeo, orangeMaterial);
            // Position on right side of screen
            particle.position.set(
              Math.random() * (width / 2),
              Math.random() * height - (height / 2),
              Math.random() * 1000 - 100
            );
            particle.rotation.z = Math.random() * 360;
            scene.add(particle);
            smokeParticles.push(particle);
          }
        }
      );
    };

    const evolveSmoke = (delta: number) => {
      let sp = smokeParticles.length;
      while (sp--) {
        smokeParticles[sp].rotation.z += delta * 0.2;
      }
    };

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      evolveSmoke(delta);
      renderer.render(scene, camera);
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    // Initialize and start animation
    init();
    animate();

    // Add resize listener
    window.addEventListener('resize', handleResize);

    // Watch for theme changes
    const themeObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
          updateLighting();
        }
      });
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      themeObserver.disconnect();

      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      // Dispose of Three.js objects
      smokeParticles.forEach(particle => {
        if (particle.geometry) particle.geometry.dispose();
        if (particle.material) {
          if (Array.isArray(particle.material)) {
            particle.material.forEach(mat => mat.dispose());
          } else {
            particle.material.dispose();
          }
        }
      });

      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (container && rendererRef.current.domElement) {
          container.removeChild(rendererRef.current.domElement);
        }
      }
    };
  }, []);

  return <div ref={containerRef} className="smoke-background" />;
};

export default Smoke;


