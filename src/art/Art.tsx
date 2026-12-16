import React, { useState } from 'react';
import { ART_MANIFEST, type ArtSlotId } from './manifest';
import { ProceduralArt } from './ProceduralArt';

// Eagerly probe optional static artwork assets placed in /public/art/*.webp
const ART_FILES = import.meta.glob('/public/art/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export interface ArtProps {
  id: ArtSlotId;
  alt?: string;
  className?: string;
  priority?: boolean;
  aspectRatio?: string;
  parallax?: { x: number; y: number };
}

export const Art: React.FC<ArtProps> = ({
  id,
  alt,
  className = '',
  priority = false,
  aspectRatio,
  parallax,
}) => {
  const spec = ART_MANIFEST[id];
  const [imgFailed, setImgFailed] = useState(false);

  const globKey = `/public/art/${id}.webp`;
  const resolvedUrl = ART_FILES[globKey];
  const effectiveRatio = aspectRatio ?? spec.aspectRatio;

  return (
    <div
      className={`relative w-full overflow-hidden ${className}`.trim()}
      style={effectiveRatio === 'none' ? undefined : { aspectRatio: effectiveRatio }}
      role="img"
      aria-label={alt ?? spec.title}
    >
      {resolvedUrl && !imgFailed ? (
        <img
          src={resolvedUrl.replace(/^\/public/, '')}
          alt={alt ?? spec.title}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
          style={{ objectPosition: spec.objectPosition }}
        />
      ) : (
        <ProceduralArt id={id} parallax={parallax} className="w-full h-full" />
      )}
    </div>
  );
};
