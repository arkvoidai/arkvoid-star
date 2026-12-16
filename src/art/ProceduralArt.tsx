import React from 'react';
import { ART_MANIFEST, type ArtSlotId } from './manifest';
import { PortraitArt } from './PortraitArt';
import { RidgeScene } from './RidgeScene';
import { PERSON_PORTRAIT_SPECS, SCENE_REGISTRY, type PersonPortraitSpec } from './scene';

export interface ProceduralArtProps {
  id: ArtSlotId;
  parallax?: { x: number; y: number };
  className?: string;
}

export const ProceduralArt: React.FC<ProceduralArtProps> = ({
  id,
  parallax,
  className = '',
}) => {
  const spec = ART_MANIFEST[id];

  if (id in PERSON_PORTRAIT_SPECS) {
    return (
      <PortraitArt
        id={id as PersonPortraitSpec['id']}
        className={className}
      />
    );
  }

  const sceneCfg = SCENE_REGISTRY[id];
  if (sceneCfg) {
    return (
      <RidgeScene
        seed={sceneCfg.seed}
        palette={sceneCfg.palette}
        mist={sceneCfg.mist}
        sun={sceneCfg.sun}
        clouds={sceneCfg.clouds}
        time={sceneCfg.time}
        ridges={sceneCfg.ridges}
        motif={sceneCfg.motif}
        parallax={parallax}
        className={className}
      />
    );
  }

  return (
    <RidgeScene
      seed={`arkvoid-${spec.id}`}
      palette="mist-valleys"
      mist={0.7}
      sun="seal"
      clouds={0.6}
      time="dawn"
      ridges={6}
      motif="mist-valleys"
      parallax={parallax}
      className={className}
    />
  );
};
