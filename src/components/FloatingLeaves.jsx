import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ count = 200 }) => {
    const mesh = useRef(null);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const x = (Math.random() - 0.5) * 20;
            const y = (Math.random() - 0.5) * 20;
            const z = (Math.random() - 0.5) * 10 - 5;
            const speed = Math.random() * 0.02 + 0.005;
            const color = Math.random() > 0.5 ? '#2E7D32' : '#4CAF50';
            const scale = Math.random() * 0.08 + 0.02;
            temp.push({
                position: new THREE.Vector3(x, y, z),
                rotation: new THREE.Vector3(Math.random() * Math.PI, Math.random() * Math.PI, 0),
                speed,
                color: new THREE.Color(color),
                scale,
                rx: Math.random() * 0.02,
                ry: Math.random() * 0.02,
            });
        }
        return temp;
    }, [count]);

    const geometry = useMemo(() => new THREE.PlaneGeometry(1, 1), []);

    const materials = useMemo(() => {
        return [
            new THREE.MeshBasicMaterial({ color: '#2E7D32', transparent: true, opacity: 0.6, side: THREE.DoubleSide }),
            new THREE.MeshBasicMaterial({ color: '#4CAF50', transparent: true, opacity: 0.6, side: THREE.DoubleSide })
        ];
    }, []);

    return (
        <group ref={mesh}>
            {particles.map((particle, i) => (
                <Leaf key={i} data={particle} geometry={geometry} material={materials[i % 2]} />
            ))}
        </group>
    );
};

const Leaf = ({ data, geometry, material }) => {
    const ref = useRef(null);

    useFrame(() => {
        if (!ref.current) return;

        // Fall down
        ref.current.position.y -= data.speed;
        ref.current.position.x += Math.sin(ref.current.position.y * 2) * 0.01;

        // Rotate
        ref.current.rotation.x += data.rx;
        ref.current.rotation.y += data.ry;

        // Reset position when out of view
        if (ref.current.position.y < -10) {
            ref.current.position.y = 10;
            ref.current.position.x = (Math.random() - 0.5) * 20;
        }
    });

    return (
        <mesh
            ref={ref}
            position={data.position}
            rotation={data.rotation}
            scale={data.scale}
            geometry={geometry}
            material={material}
        />
    );
};

const FloatingLeaves = () => {
    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
                <ambientLight intensity={0.5} />
                <ParticleField count={60} />
            </Canvas>
        </div>
    );
};

export default FloatingLeaves;
