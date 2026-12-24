import {useReducedMotion} from './useReducedMotion';

// Temporary non-3D visual placeholder. The original hero geometry must be
// reconstructed from supplied reference frames rather than guessed.
export default function Scene(){
  const reduced=useReducedMotion();
  return <div className={`scene ${reduced?'reduced':''}`} aria-hidden="true">
    <div className="scene-orbit scene-orbit-one"/><div className="scene-orbit scene-orbit-two"/>
    <div className="scene-zero">0</div><span className="scene-label">POSITION ZERO / VISIBILITY</span>
  </div>;
}
