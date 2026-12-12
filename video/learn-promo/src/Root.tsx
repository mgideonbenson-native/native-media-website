import React from 'react';
import { Composition, Folder } from 'remotion';
import { LearnPromo } from './LearnPromo/Promo';
import { FPS, TOTAL } from './LearnPromo/timing';

export const RemotionRoot: React.FC = () => (
  <Folder name="LearnPromo">
    <Composition id="LearnPromo-EN" component={LearnPromo} defaultProps={{ lang: 'en' as const }} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="LearnPromo-SW" component={LearnPromo} defaultProps={{ lang: 'sw' as const }} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
  </Folder>
);
