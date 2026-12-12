import React from 'react';
import { Composition, Folder } from 'remotion';
import { MansaMusaOpening } from './MansaMusaOpening/Film';
import { FPS, TOTAL } from './MansaMusaOpening/timing';

export const RemotionRoot: React.FC = () => (
  <Folder name="MansaMusa">
    <Composition id="MansaMusaOpening" component={MansaMusaOpening} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
  </Folder>
);
