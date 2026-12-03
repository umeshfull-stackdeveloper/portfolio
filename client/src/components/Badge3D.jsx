import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import IDCard from './IDCard';

// 3D Moving Point Light to cast moving highlights across WebGL elements
function MovingLight() {
  const lightRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lightRef.current) {
      // Sweeps circular pattern in front of the badge face
      lightRef.current.position.x = Math.sin(t * 1.1) * 3;
      lightRef.current.position.y = Math.cos(t * 0.7) * 2;
    }
  });

  return <pointLight ref={lightRef} color="#3B82F6" intensity={2.2} distance={10} decay={2} />;
}

// Access Card hanging assembly group
function AccessBadgeAssembly({ isMobile }) {
  const gsapGroupRef = useRef();
  const breatheGroupRef = useRef();
  
  // Spline curve path for the hanging woven lanyard strap. Suspends from the top-right edge.
  const lanyardCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(1.6, 2.8, -0.3),   // Enters from top-right edge
    new THREE.Vector3(0.7, 1.6, -0.15),  // Natural curve bend
    new THREE.Vector3(0, 0.72, 0)       // Ends at metallic ring hook
  );

  // Generate dynamic, offline CanvasTexture with orange/blue visible stitching on edges
  const lanyardTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024; // High resolution for stitching details
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    // Navy blue strap backdrop
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 1. Woven threads cross-hatch texture pattern
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 3) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 6, canvas.height);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(i + 6, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    
    // 2. Visible orange/blue stitching along borders (dashed stitching lines)
    ctx.strokeStyle = '#3b82f6'; // Stitching thread color
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]); // Stitch dashes layout
    
    // Top border stitch line
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.lineTo(canvas.width, 4);
    ctx.stroke();
    
    // Bottom border stitch line
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 4);
    ctx.lineTo(canvas.width, canvas.height - 4);
    ctx.stroke();
    
    ctx.setLineDash([]); // Reset line dash
    
    // 3. Repeating Branding Text
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(59, 130, 246, 0.75)';
    ctx.shadowBlur = 6;
    
    for (let i = 80; i < canvas.width; i += 220) {
      ctx.fillText('★ SECURE ACCESS ★', i, canvas.height / 2);
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(10, 1); // Tile repeats along strap length
    return texture;
  }, []);

  // GSAP: Show lanyard immediately, then drop card elastically from top-right
  useEffect(() => {
    if (!gsapGroupRef.current) return;

    const toRad = Math.PI / 180;

    // Set card off-screen top-right, rotated, and scaled down initially
    gsap.set(gsapGroupRef.current.position, { x: 2.6, y: 4.0, z: -0.5 });
    gsap.set(gsapGroupRef.current.rotation, {
      x: -45 * toRad,
      y: 70 * toRad,
      z: 20 * toRad
    });
    gsap.set(gsapGroupRef.current.scale, { x: 0.5, y: 0.5, z: 0.5 });

    const tl = gsap.timeline();

    // Drop card elastically after a 0.5s delay (showing only the lanyard first)
    tl.to(gsapGroupRef.current.position, {
      x: 0,
      y: 0,
      z: 0,
      delay: 0.5,
      duration: 2.2,
      ease: 'elastic.out(0.95, 0.72)',
    });

    // Scale card up concurrently
    tl.to(gsapGroupRef.current.scale, {
      x: 1.0,
      y: 1.0,
      z: 1.0,
      delay: 0.5,
      duration: 2.2,
      ease: 'elastic.out(0.95, 0.72)',
    }, '<');

    // Straighten out card rotations
    tl.to(gsapGroupRef.current.rotation, {
      x: 0,
      y: 0,
      z: 0,
      delay: 0.5,
      duration: 2.4,
      ease: 'elastic.out(0.85, 0.65)',
    }, '<');

  }, []);

  // WebGL Render Loop: Breathing Float sway, Pointer Mouse-follow tilt
  useFrame((state) => {
    if (!breatheGroupRef.current) return;
    const t = state.clock.getElapsedTime();

    // 1. Continuous tiny breathing pendulum swing
    const continuousSwingZ = Math.sin(t * 1.3) * 0.022; // ~1.2° sway
    const continuousSwingX = Math.cos(t * 0.95) * 0.01;  // ~0.5° breathe

    // 2. Mouse follow tilt translation (max tilt of ±12° / 0.21 rads)
    let targetRotateX = 0;
    let targetRotateY = 0;
    
    if (!isMobile) {
      targetRotateX = state.pointer.y * 0.21; 
      targetRotateY = state.pointer.x * 0.21;
    }

    // Lerp-smooth rotations on child group to avoid GSAP override clashes
    breatheGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      breatheGroupRef.current.rotation.x,
      targetRotateX + continuousSwingX,
      0.05
    );
    breatheGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      breatheGroupRef.current.rotation.y,
      targetRotateY,
      0.05
    );
    breatheGroupRef.current.rotation.z = THREE.MathUtils.lerp(
      breatheGroupRef.current.rotation.z,
      continuousSwingZ,
      0.06
    );

    // 3. Continuous vertical breathing float (6-10px in WebGL is about 0.04 units)
    const breathingFloatY = Math.sin(t * 1.05) * 0.04;
    breatheGroupRef.current.position.y = breathingFloatY;
  });

  return (
    <group>
      {/* Woven Fabric Lanyard strap spline mesh (Renders immediately outside GSAP card group) */}
      <mesh castShadow scale={[2.0, 0.35, 1.0]}>
        <tubeGeometry args={[lanyardCurve, 32, 0.024, 8, false]} />
        <meshStandardMaterial map={lanyardTexture} roughness={0.8} />
      </mesh>

      {/* GSAP-controlled translation/swing container for Card & Clip only */}
      <group ref={gsapGroupRef}>
        
        {/* Connection ring & metal hook */}
        <group position={[0, 0.72, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.07, 0.016, 8, 24]} />
            <meshStandardMaterial color="#b8c2c7" metalness={0.9} roughness={0.18} />
          </mesh>
          
          <mesh position={[0, -0.06, 0]} castShadow>
            <cylinderGeometry args={[0.024, 0.024, 0.1, 12]} />
            <meshStandardMaterial color="#b8c2c7" metalness={0.9} roughness={0.18} />
          </mesh>

          <mesh position={[0, -0.13, 0]} castShadow>
            <boxGeometry args={[0.07, 0.04, 0.05]} />
            <meshStandardMaterial color="#2c2c2e" metalness={0.8} roughness={0.4} />
          </mesh>
        </group>

        {/* useFrame-controlled continuous breathing float/tilt container */}
        <group ref={breatheGroupRef}>
          
          {/* Outer transparent plastic protective acrylic holder (Three Physical Material) */}
          <mesh position={[0, -0.15, -0.015]} castShadow receiveShadow>
            <boxGeometry args={[0.76, 1.15, 0.025]} />
            <meshPhysicalMaterial
              transparent
              opacity={0.24}
              roughness={0.12}
              metalness={0.1}
              clearcoat={1.0}
              clearcoatRoughness={0.08}
              transmission={0.92}
              ior={1.48}
              thickness={0.05}
              depthWrite={false}
            />
          </mesh>

          {/* Access card DOM node projected inside WebGL */}
          <group position={[0, -0.15, 0]}>
            <Html
              transform
              distanceFactor={isMobile ? 1.6 : 1.25}
              occlude="blending"
              style={{
                pointerEvents: 'auto',
                userSelect: 'none',
              }}
            >
              <IDCard isHanging={true} />
            </Html>
          </group>
          
        </group>
        
      </group>
    </group>
  );
}

export default function Badge3D() {
  const [isMobile, setIsMobile] = useState(false);

  // Responsive boundary check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{
      width: '100%',
      height: isMobile ? '550px' : '650px',
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'visible',
      zIndex: 5,
    }}>
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5], fov: 42 }}
        style={{ width: '100%', height: '100%', background: 'transparent', overflow: 'visible' }}
      >
        <ambientLight intensity={0.5} />
        
        <spotLight
          position={[0, 8, 3]}
          angle={0.35}
          penumbra={0.8}
          intensity={3}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        <pointLight position={[-3, 2, 2]} intensity={1.5} color="#A855F7" />

        {/* Specular highlights sweeper */}
        <MovingLight />

        <AccessBadgeAssembly isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
