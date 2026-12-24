import {Canvas,useFrame} from '@react-three/fiber';
import {useRef} from 'react';
import type {Group} from 'three';

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function Zero(){
  const g=useRef<Group>(null);
  useFrame(({viewport})=>{
    if(!g.current)return;
    const p=still?0:scrollY/innerHeight;
    g.current.rotation.set(p*.6,p*2,p*.3);
    g.current.scale.setScalar(Math.min(1,viewport.width/5));
  });
  return <group ref={g}>
    {[1.7,1.25,.8].map((r,i)=><mesh key={r} rotation={[i*.5,i*.4,0]}>
      <torusGeometry args={[r,.07,16,96]}/><meshStandardMaterial color="#fff" metalness={.6} roughness={.25}/>
    </mesh>)}
  </group>;
}
export default function Scene(){
  return <div className="scene" aria-hidden="true">
    <Canvas frameloop={still?'demand':'always'} dpr={[1,1.5]} camera={{position:[0,0,6],fov:45}} fallback={<span>0</span>}>
      <ambientLight intensity={.4}/><directionalLight position={[3,4,5]} intensity={2.5}/><Zero/>
    </Canvas>
  </div>;
}
