import React from 'react';
import { Art } from '../../art/Art';
import type { ArtSlotId } from '../../art/manifest';
import { useViewNavigate } from '../../lib/navigation';
import { Button, Card, Chip } from '../primitives';

export interface LayerPreviewBlockProps {
  artId: ArtSlotId;
  eyebrow: string;
  status: 'IN BUILD' | 'TARGET' | 'CONCEPT' | 'EXPLORING';
  heading: string;
  body: string;
  ctaLabel: string;
  ctaTo: string;
  reverse?: boolean;
}

export const LayerPreviewBlock: React.FC<LayerPreviewBlockProps> = ({
  artId,
  eyebrow,
  status,
  heading,
  body,
  ctaLabel,
  ctaTo,
  reverse = false,
}) => {
  const navigate = useViewNavigate();

  return (
    <section className="ark-container pb-16 md:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
        <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
          <Card radius="panel" grain className="h-full">
            <Art id={artId} className="h-full" />
          </Card>
        </div>

        <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
          <Card
            radius="panel"
            className="h-full p-7 md:p-10 flex flex-col justify-between gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="type-mono-label text-[var(--slate)]">{eyebrow}</span>
                <Chip tone="neutral">{status}</Chip>
              </div>
              <h2 className="type-h3 text-[var(--ink)]">{heading}</h2>
              <p className="mt-4 text-[16px] md:text-[17px] leading-[1.55] text-[var(--slate)]">
                {body}
              </p>
            </div>

            <div>
              <Button variant="primary" onClick={() => navigate(ctaTo)} cursorLabel="Open">
                {ctaLabel}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
