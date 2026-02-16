import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float } from '@react-three/drei';
import * as THREE from 'three';

const WarpTunnel = ({ speed }: { speed: number }) => {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const count = 1000;
    const dummy = useMemo(() => new THREE.Object3D(), []);

    // Generate random positions for the "stars" in the tunnel
    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random() * 100;
            const factor = 20 + Math.random() * 100;
            const speed = 0.01 + Math.random() / 200;
            const xFactor = -50 + Math.random() * 100;
            const yFactor = -50 + Math.random() * 100;
            const zFactor = -50 + Math.random() * 100;
            temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!meshRef.current) return;

        particles.forEach((particle, i) => {
            let { t, factor, speed: particleSpeed, xFactor, yFactor, zFactor } = particle;

            // Update time based on speed prop
            // Base speed + external speed factor
            t = particle.t += (particleSpeed * (1 + speed * 5));

            const s = Math.cos(t);

            // Move particles towards camera (z-axis)
            // We want a tunnel effect, so we essentially loop them
            // Reset if they pass the camera

            // Simple starfield for now:
            // We want them to fly PAST the camera.
            // Let's use a simple Z movement.

            let z = (particle.zFactor + t * 100) % 200 - 100;
            // This moves them from -100 to 100 on Z. 
            // Camera is at 0,0,0 usually? No, let's say camera is at 0,0,5.

            // Let's refine the movement logic for a "warp" feel.
            // We move them along Z. When they get too close/behind, reset to far away.

            // Current Z position based on time and speed
            let currentZ = (particle.zFactor + (state.clock.elapsedTime * (1 + speed * 20))) % 100;
            if (currentZ > 50) currentZ -= 100; // Keep them in range -50 to 50

            dummy.position.set(
                particle.xFactor + (Math.sin(state.clock.elapsedTime * 0.1) * 10), // Subtle sway
                particle.yFactor + (Math.cos(state.clock.elapsedTime * 0.1) * 10),
                currentZ
            );

            // Stretch them when speed is high
            const scale = 1 + speed * 5;
            dummy.scale.set(1, 1, scale);

            dummy.rotation.z = Math.sin(t * 2);

            dummy.updateMatrix();
            meshRef.current!.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshBasicMaterial color="#00f3ff" transparent opacity={0.6} />
        </instancedMesh>
    );
};

const Scene3D = ({ speed }: { speed: number }) => {
    return (
        <div className="absolute inset-0 z-0 bg-cyber-black">
            <Canvas camera={{ position: [0, 0, 20], fov: 75 }}>
                <fog attach="fog" args={['#0a0a0a', 5, 40]} />
                <ambientLight intensity={0.5} />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1 + speed * 2} />

                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <WarpTunnel speed={speed} />
                </Float>

                {/* Bloom effect could be added here with PostProcessing, keeping it simple for now */}
            </Canvas>
        </div>
    );
};

export default Scene3D;
