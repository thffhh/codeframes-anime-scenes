import React from 'react';
import {Composition} from 'remotion';
import {Hillside, HILLSIDE_SEC} from '../engine/anime/hillside/Hillside';
import {Forest, FOREST_SEC} from '../engine/anime/forest/Forest';
import {TreeSpecies} from '../engine/anime/tree/TreeSpecies';
import {WindClip, WIND_CLIPS} from '../engine/anime/WindScene';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Hillside-move" component={Hillside} defaultProps={{}} durationInFrames={HILLSIDE_SEC * 30} fps={30} width={1920} height={1080} />
    <Composition id="Hillside-still" component={Hillside} defaultProps={{at: 7.6, opts: {}}} durationInFrames={1} fps={30} width={1920} height={1080} />
    {(['still', 'move'] as const).map((m) => (
      <Composition key={m} id={`AnimeForest-${m}`} component={Forest} defaultProps={{mode: m}} durationInFrames={m === 'move' ? FOREST_SEC * 30 : 1} fps={30} width={1280} height={720} />
    ))}
    {[0, 1].map((pg) => <Composition key={`sp${pg}`} id={`AnimeTreeSpecies-${pg}`} component={TreeSpecies} defaultProps={{page: pg, seed: 0}} durationInFrames={1} fps={30} width={1920} height={1080} />)}
    {Object.entries(WIND_CLIPS).map(([k, v]) => <Composition key={k} id={`WindScene-${k}`} component={WindClip} defaultProps={v.p} durationInFrames={Math.round(v.sec * 30)} fps={30} width={1920} height={1080} />)}
  </>
);
