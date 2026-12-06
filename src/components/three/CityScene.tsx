import { useEffect, useMemo, useRef } from 'react'
import type { MutableRefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  CatmullRomCurve3,
  Color,
  Matrix4,
  Quaternion,
  TubeGeometry,
  Vector3,
  type Group,
  type InstancedMesh,
} from 'three'
import { useTheme } from '../theme/ThemeContext'

type Theme = 'dark' | 'light'
type VehicleType = 'bike' | 'three' | 'mini' | 'truck'
type SceneProps = {
  active: boolean
  reducedMotion: boolean
  scrollProgress: MutableRefObject<number>
  onCanvasError: (error: Error) => void
}

const routeOne: [number, number, number][] = [
  [-10, 0.1, -6],
  [-5, 0.1, -3],
  [-1, 0.1, 1],
  [5, 0.1, 4],
  [10, 0.1, 7],
]
const routeTwo: [number, number, number][] = [
  [-10, 0.1, 6],
  [-5, 0.1, 3],
  [1, 0.1, -1],
  [5, 0.1, -4],
  [10, 0.1, -7],
]

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function Buildings({ theme, shadows }: { theme: Theme; shadows: boolean }) {
  const meshRef = useRef<InstancedMesh>(null)
  const blocks = useMemo(() => {
    const random = seededRandom(42017)
    const palette =
      theme === 'dark'
        ? ['#343858', '#3C4264', '#464B6D', '#505575']
        : ['#FCFCFF', '#E4E7F5', '#D3D8EA', '#C2C9DF']
    const values: { position: Vector3; scale: Vector3; color: Color }[] = []
    for (let x = -10; x <= 10; x += 2.5) {
      for (let z = -8; z <= 8; z += 2.5) {
        if (Math.abs(x) < 2.1 || Math.abs(z) < 2.1 || random() < 0.2) continue
        const height = 1.8 + random() * 5.8
        values.push({
          position: new Vector3(x, height / 2, z),
          scale: new Vector3(1.45 + random() * 0.55, height, 1.4 + random() * 0.65),
          color: new Color(palette[Math.floor(random() * palette.length)]),
        })
      }
    }
    return values
  }, [theme])

  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const matrix = new Matrix4()
    blocks.forEach(({ position, scale, color }, index) => {
      matrix.compose(position, new Quaternion(), scale)
      mesh.setMatrixAt(index, matrix)
      mesh.setColorAt(index, color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [blocks])

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, blocks.length]}
      castShadow={shadows}
      receiveShadow
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial roughness={0.78} metalness={0.02} />
    </instancedMesh>
  )
}

function RouteLine({ theme, points }: { theme: Theme; points: [number, number, number][] }) {
  const geometry = useMemo(
    () =>
      new TubeGeometry(
        new CatmullRomCurve3(points.map((point) => new Vector3(...point))),
        72,
        0.035,
        7,
        false,
      ),
    [points],
  )
  const glowGeometry = useMemo(
    () =>
      new TubeGeometry(
        new CatmullRomCurve3(points.map((point) => new Vector3(...point))),
        72,
        0.12,
        7,
        false,
      ),
    [points],
  )
  const color = theme === 'dark' ? '#9DA5FF' : '#4F46E5'
  return (
    <>
      <mesh geometry={glowGeometry}>
        <meshBasicMaterial color={color} transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </>
  )
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
      <meshStandardMaterial color="#282A40" roughness={0.9} />
    </mesh>
  )
}

function Headlight({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.2, 0.1, 0.08]} />
      <meshStandardMaterial
        color="#FFF4CC"
        emissive="#FFE49A"
        emissiveIntensity={2.2}
        toneMapped={false}
      />
    </mesh>
  )
}

function Vehicle({
  theme,
  route,
  offset,
  type,
  reducedMotion,
}: {
  theme: Theme
  route: [number, number, number][]
  offset: number
  type: VehicleType
  reducedMotion: boolean
}) {
  const group = useRef<Group>(null)
  const progress = useRef(offset)
  const curve = useMemo(
    () => new CatmullRomCurve3(route.map((point) => new Vector3(...point))),
    [route],
  )
  const paint = theme === 'dark' ? '#D8DCFF' : '#FFFFFF'
  const trim = theme === 'dark' ? '#8B93FF' : '#4F46E5'
  const speed = reducedMotion ? 0.0025 : 0.009

  useFrame((_state, delta) => {
    if (!group.current) return
    progress.current = (progress.current + delta * speed) % 1
    const point = curve.getPointAt(progress.current)
    const tangent = curve.getTangentAt(progress.current)
    group.current.position.copy(point)
    group.current.rotation.y = Math.atan2(tangent.x, tangent.z)
  })

  return (
    <group ref={group} scale={type === 'truck' ? 0.95 : type === 'bike' ? 0.72 : 0.82}>
      {type === 'bike' ? (
        <>
          <Wheel position={[0, 0.2, -0.5]} />
          <Wheel position={[0, 0.2, 0.48]} />
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[0.18, 0.22, 0.52]} />
            <meshStandardMaterial color={trim} roughness={0.38} />
          </mesh>
          <mesh position={[0, 0.7, -0.02]} rotation={[0.16, 0, 0]}>
            <capsuleGeometry args={[0.12, 0.26, 4, 8]} />
            <meshStandardMaterial color={paint} roughness={0.8} />
          </mesh>
          <Headlight position={[0, 0.47, 0.3]} />
        </>
      ) : (
        <>
          {type === 'three' ? (
            <>
              <Wheel position={[-0.42, 0.2, -0.45]} />
              <Wheel position={[0.42, 0.2, -0.45]} />
              <Wheel position={[0, 0.2, 0.48]} />
              <mesh position={[0, 0.48, -0.05]}>
                <boxGeometry args={[0.9, 0.52, 0.82]} />
                <meshStandardMaterial color={trim} roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.82, -0.12]}>
                <boxGeometry args={[0.76, 0.42, 0.48]} />
                <meshStandardMaterial color={paint} roughness={0.55} />
              </mesh>
            </>
          ) : (
            <>
              {[-0.38, 0.38].map((x) => (
                <ReactWheel key={x} x={x} z={-0.42} />
              ))}
              {[-0.38, 0.38].map((x) => (
                <ReactWheel key={x} x={x} z={0.43} />
              ))}
              <mesh position={[0, 0.48, 0.05]}>
                <boxGeometry args={[0.95, 0.52, type === 'truck' ? 1.5 : 1.05]} />
                <meshStandardMaterial color={paint} roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.52, 0.62]}>
                <boxGeometry args={[0.88, 0.56, 0.54]} />
                <meshStandardMaterial color={trim} roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.57, 0.9]}>
                <boxGeometry args={[0.5, 0.26, 0.04]} />
                <meshStandardMaterial color="#BEE8F0" roughness={0.2} />
              </mesh>
            </>
          )}
          <Headlight position={[-0.26, 0.34, type === 'three' ? 0.42 : 0.94]} />
          <Headlight position={[0.26, 0.34, type === 'three' ? 0.42 : 0.94]} />
        </>
      )}
    </group>
  )
}

function ReactWheel({ x, z }: { x: number; z: number }) {
  return <Wheel position={[x, 0.2, z]} />
}

function PickupPin({ theme, reducedMotion }: { theme: Theme; reducedMotion: boolean }) {
  const pin = useRef<Group>(null)
  const time = useRef(0)
  useFrame((_state, delta) => {
    if (!pin.current || reducedMotion) return
    time.current += delta
    const phase = (time.current % 8) / 8
    const matched = phase > 0.62
    pin.current.scale.setScalar(matched ? 0.75 : 0.9 + Math.sin(phase * Math.PI * 8) * 0.12)
    pin.current.position.y = matched ? 0.25 : 0.42 + Math.sin(phase * Math.PI * 2) * 0.1
    pin.current.visible = !matched || phase < 0.8
  })
  return (
    <group ref={pin} position={[4.5, 0.42, 3.8]}>
      <mesh>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshBasicMaterial color={theme === 'dark' ? '#FBBF24' : '#2EC4A0'} toneMapped={false} />
      </mesh>
      <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.035, 8, 28]} />
        <meshBasicMaterial
          color={theme === 'dark' ? '#FBBF24' : '#2EC4A0'}
          transparent
          opacity={0.48}
        />
      </mesh>
    </group>
  )
}

function CameraRig({
  active,
  reducedMotion,
  scrollProgress,
}: Pick<SceneProps, 'active' | 'reducedMotion' | 'scrollProgress'>) {
  const { camera, pointer } = useThree()
  const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches
  const base = useRef(new Vector3(17, 22, 24))
  // Imperative camera changes are required for smooth Three.js frame updates.
  /* oxlint-disable react/immutability */
  useFrame((_state, delta) => {
    if (!active) return
    const scroll = reducedMotion ? 0 : scrollProgress.current
    const sway = !reducedMotion && finePointer ? pointer.x * 0.8 : 0
    const swayY = !reducedMotion && finePointer ? pointer.y * 0.35 : 0
    const target = new Vector3(
      base.current.x + scroll * 3 + sway,
      base.current.y + scroll * 1.2 + swayY,
      base.current.z + scroll * 3,
    )
    camera.position.lerp(target, Math.min(1, delta * 1.8))
    camera.lookAt(0, 0.6, 0)
  })
  /* oxlint-enable react/immutability */
  return null
}

function CanvasErrorReporter({ onCanvasError }: { onCanvasError: SceneProps['onCanvasError'] }) {
  const { gl } = useThree()
  useEffect(() => {
    const onLost = (event: Event) => {
      event.preventDefault()
      onCanvasError(new Error('WebGL context lost'))
    }
    gl.domElement.addEventListener('webglcontextlost', onLost)
    return () => gl.domElement.removeEventListener('webglcontextlost', onLost)
  }, [gl, onCanvasError])
  return null
}

function Scene({
  theme,
  active,
  reducedMotion,
  scrollProgress,
  onCanvasError,
}: SceneProps & { theme: Theme }) {
  const shadows = typeof window !== 'undefined' && window.innerWidth >= 768
  return (
    <>
      <color attach="background" args={[theme === 'dark' ? '#171832' : '#EEF0FF']} />
      <fog attach="fog" args={[theme === 'dark' ? '#171832' : '#EEF0FF', 25, 62]} />
      <ambientLight intensity={theme === 'dark' ? 0.75 : 1.35} />
      <hemisphereLight
        args={[
          theme === 'dark' ? '#A3A8C7' : '#FFFFFF',
          theme === 'dark' ? '#171832' : '#C7CBE0',
          theme === 'dark' ? 0.85 : 1,
        ]}
      />
      <directionalLight
        position={[9, 16, 8]}
        color={theme === 'dark' ? '#C1C7FF' : '#FFF8EA'}
        intensity={theme === 'dark' ? 1.15 : 2}
        castShadow={shadows}
        shadow-mapSize={[1024, 1024]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow={shadows}>
        <planeGeometry args={[28, 22]} />
        <meshStandardMaterial color={theme === 'dark' ? '#171832' : '#E6E9F9'} roughness={1} />
      </mesh>

      {[-1.8, 1.8].map((x) => (
        <mesh key={`road-x-${x}`} position={[x, -0.045, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.15, 22]} />
          <meshStandardMaterial color={theme === 'dark' ? '#222443' : '#D4D8EC'} roughness={0.96} />
        </mesh>
      ))}
      {[-1.8, 1.8].map((z) => (
        <mesh key={`road-z-${z}`} position={[0, -0.04, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[28, 1.15]} />
          <meshStandardMaterial color={theme === 'dark' ? '#222443' : '#D4D8EC'} roughness={0.96} />
        </mesh>
      ))}
      <mesh position={[7.6, -0.015, 5.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 2.6]} />
        <meshStandardMaterial color={theme === 'dark' ? '#284842' : '#BDEBDD'} roughness={1} />
      </mesh>
      <mesh position={[-7.5, -0.015, -5.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3, 2.8]} />
        <meshStandardMaterial color={theme === 'dark' ? '#284842' : '#BDEBDD'} roughness={1} />
      </mesh>
      <Buildings theme={theme} shadows={shadows} />
      <RouteLine theme={theme} points={routeOne} />
      <RouteLine theme={theme} points={routeTwo} />
      <Vehicle
        theme={theme}
        route={routeOne}
        offset={0.03}
        type="bike"
        reducedMotion={reducedMotion}
      />
      <Vehicle
        theme={theme}
        route={routeTwo}
        offset={0.24}
        type="three"
        reducedMotion={reducedMotion}
      />
      <Vehicle
        theme={theme}
        route={routeOne}
        offset={0.46}
        type="mini"
        reducedMotion={reducedMotion}
      />
      <Vehicle
        theme={theme}
        route={routeTwo}
        offset={0.65}
        type="truck"
        reducedMotion={reducedMotion}
      />
      <Vehicle
        theme={theme}
        route={routeOne}
        offset={0.82}
        type="three"
        reducedMotion={reducedMotion}
      />
      <PickupPin theme={theme} reducedMotion={reducedMotion} />
      <CameraRig active={active} reducedMotion={reducedMotion} scrollProgress={scrollProgress} />
      <CanvasErrorReporter onCanvasError={onCanvasError} />
    </>
  )
}

export default function CityScene({
  active,
  reducedMotion,
  scrollProgress,
  onCanvasError,
}: SceneProps) {
  const { theme } = useTheme()
  const smallScreen = typeof window !== 'undefined' && window.innerWidth < 768
  const lowPower =
    typeof navigator !== 'undefined' &&
    ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4
  return (
    <Canvas
      aria-hidden="true"
      dpr={smallScreen || lowPower ? 1 : [1, 1.5]}
      shadows={!smallScreen && !lowPower}
      gl={{ antialias: !smallScreen && !lowPower, powerPreference: 'high-performance' }}
      camera={{ position: [17, 22, 24], fov: 47, near: 0.1, far: 90 }}
      frameloop={active ? 'always' : 'never'}
      onCreated={({ gl }) => {
        gl.setClearColor(new Color(theme === 'dark' ? '#171832' : '#EEF0FF'))
      }}
    >
      <Scene
        theme={theme}
        active={active}
        reducedMotion={reducedMotion}
        scrollProgress={scrollProgress}
        onCanvasError={onCanvasError}
      />
    </Canvas>
  )
}
