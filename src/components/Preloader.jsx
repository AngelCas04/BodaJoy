import { motion } from 'framer-motion'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { useRef, Suspense, useMemo, useEffect, useState } from 'react'
import * as THREE from 'three'

/* --- Fondo oscuro dentro de Three.js --- */
function SceneBackground() {
  const { scene } = useThree()
  useEffect(() => {
    scene.background = new THREE.Color('#1c1510')
  }, [scene])
  return null
}

/* --- Detectar si es movil para ajustar rendimiento --- */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    setIsMobile(window.innerWidth < 640)
    const handler = () => setIsMobile(window.innerWidth < 640)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

/* --- Particulas doradas (optimizadas) --- */
function GoldParticles({ count = 35 }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    const arr = []
    for (let i = 0; i < count; i++) {
      arr.push({
        x: (Math.random() - 0.5) * 7,
        y: (Math.random() - 0.5) * 7,
        z: (Math.random() - 0.5) * 4,
        speed: 0.04 + Math.random() * 0.1,
        offset: Math.random() * Math.PI * 2,
        scale: 0.008 + Math.random() * 0.016,
      })
    }
    return arr
  }, [count])

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime()
    particles.forEach((p, i) => {
      const y = p.y + Math.sin(t * p.speed + p.offset) * 0.6
      const x = p.x + Math.cos(t * p.speed * 0.5 + p.offset) * 0.2
      dummy.position.set(x, y, p.z)
      const pulse = p.scale * (0.7 + Math.sin(t * 1.2 + p.offset) * 0.4)
      dummy.scale.setScalar(pulse)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshBasicMaterial color="#ffe8b5" transparent opacity={0.45} />
    </instancedMesh>
  )
}

/* --- Anillos de boda entrelazados --- */
function WeddingRings({ isMobile }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (!groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = Math.sin(t * 0.18) * 0.3
    groupRef.current.rotation.x = Math.sin(t * 0.12) * 0.06
  })

  const goldA = useMemo(() => ({
    color: '#BE8A29',
    emissive: '#2e1f05',
    emissiveIntensity: 0.05,
    metalness: 1,
    roughness: 0.18,
    clearcoat: 0.4,
    clearcoatRoughness: 0.15,
    envMapIntensity: 1.6,
  }), [])

  const goldB = useMemo(() => ({
    color: '#D4B87A',
    emissive: '#2e1f05',
    emissiveIntensity: 0.05,
    metalness: 1,
    roughness: 0.15,
    clearcoat: 0.4,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.8,
  }), [])

  // En movil: segmentos reducidos (32,64 vs 64,128) para rendimiento
  const seg = isMobile ? [32, 64] : [64, 128]

  return (
    <Float speed={0.8} rotationIntensity={0.05} floatIntensity={0.15}>
      <group ref={groupRef} position={[0, 0, 0]}>
        <mesh position={[-0.28, 0.12, -0.05]} rotation={[0.9, -0.2, -0.45]}>
          <torusGeometry args={[0.6, 0.14, seg[0], seg[1]]} />
          <meshPhysicalMaterial {...goldA} />
        </mesh>

        <mesh position={[0.28, -0.12, 0.1]} rotation={[0.5, 0.3, 0.4]}>
          <torusGeometry args={[0.6, 0.14, seg[0], seg[1]]} />
          <meshPhysicalMaterial {...goldB} />
        </mesh>

        <GoldParticles count={isMobile ? 20 : 35} />
      </group>
    </Float>
  )
}

/* --- Escena 3D completa --- */
function Scene({ isMobile }) {
  return (
    <>
      <SceneBackground />
      <ambientLight intensity={0.3} color="#fff5e0" />
      <directionalLight position={[3, 5, 4]} intensity={1.8} color="#fff4d6" />
      <directionalLight position={[-3, -2, -3]} intensity={0.5} color="#b8943d" />
      <pointLight position={[0, 2, 3]} intensity={3} color="#ffe8b0" distance={10} />
      <Environment preset="studio" background={false} />
      <WeddingRings isMobile={isMobile} />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.6} luminanceSmoothing={0.9} intensity={0.35} mipmapBlur />
        <Vignette eskil={false} offset={0.3} darkness={0.5} />
      </EffectComposer>
    </>
  )
}

/* --- Preloader principal --- */
export default function Preloader() {
  const isMobile = useIsMobile()

  // Transicion suave del telon: easing cubico
  const curtainEase = [0.65, 0, 0.35, 1]

  return (
    <motion.div
      className="fixed inset-0 z-50 overflow-hidden"
      exit={{
        opacity: 0,
        transition: { duration: 0.6, delay: 1.4, ease: 'easeInOut' },
      }}
    >
      {/* Telones — fondo que se abre suavemente al salir */}
      <motion.div
        className="absolute inset-y-0 left-0 w-[51%] z-0"
        style={{ background: 'linear-gradient(to right, #14100b, #1e170f, #2a1f12)' }}
        exit={{ x: '-102%', transition: { duration: 1.6, ease: curtainEase } }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-[51%] z-0"
        style={{ background: 'linear-gradient(to left, #14100b, #1e170f, #2a1f12)' }}
        exit={{ x: '102%', transition: { duration: 1.6, ease: curtainEase } }}
      />

      {/* Canvas 3D — adaptado a movil con FOV y camara responsive */}
      <div className="absolute inset-0 z-10">
        <Canvas
          camera={{
            position: [0, isMobile ? 0.6 : 0.5, isMobile ? 5.5 : 4.2],
            fov: isMobile ? 50 : 42,
          }}
          dpr={[1, isMobile ? 1.5 : 2]}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
            powerPreference: 'high-performance',
          }}
          performance={{ min: 0.5 }}
        >
          <Suspense fallback={null}>
            <Scene isMobile={isMobile} />
          </Suspense>
        </Canvas>
      </div>

      {/* Texto — posicionado con flexbox responsive */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end pointer-events-none"
           style={{ paddingBottom: isMobile ? '12vh' : '10vh' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7, ease: 'easeOut' }}
          className="text-center px-6 w-full max-w-sm mx-auto"
        >
          <h2 className="font-script text-4xl sm:text-5xl md:text-7xl text-wedding-gold font-bold mb-2 sm:mb-3 tracking-wider drop-shadow-[0_2px_10px_rgba(190,138,41,0.4)]">
            J & C
          </h2>

          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5">
            <div className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-wedding-gold/40" />
            <p className="uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[8px] sm:text-[10px] md:text-xs font-semibold text-wedding-gold/60 whitespace-nowrap">
              Cargando nuestra historia
            </p>
            <div className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-wedding-gold/40" />
          </div>

          {/* Barra de carga */}
          <div className="w-24 sm:w-36 md:w-44 h-[1.5px] bg-white/8 rounded-full mx-auto overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-wedding-gold/30 via-wedding-gold/80 to-wedding-gold/30 rounded-full"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
