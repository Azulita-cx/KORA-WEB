import {Composition} from 'remotion';
import {KoraProceso, TOTAL} from './KoraProceso.jsx';
export const Root = () => (
  <Composition id="KoraProceso" component={KoraProceso} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
);
