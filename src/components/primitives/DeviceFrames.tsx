import React from 'react';
import { SealStampIcon } from '../../icons/ArkvoidIcons';

export interface DeviceFrameProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
}

export const MacBookProFrame: React.FC<DeviceFrameProps> = ({
  title = 'arkvoid.com / Mist Valleys',
  children,
  className = '',
}) => {
  return (
    <div className={`w-full select-none ${className}`.trim()}>
      {/* Display lid */}
      <div className="relative mx-auto rounded-t-[24px] md:rounded-t-[28px] bg-[#0B0F1E] p-[8px] md:p-[12px] shadow-[0_24px_60px_-16px_rgba(10,13,24,0.28)] border border-white/10">
        {/* Camera notch */}
        <div
          aria-hidden="true"
          className="absolute top-[8px] md:top-[12px] left-1/2 -translate-x-1/2 z-20 flex items-center justify-center w-[76px] h-[16px] rounded-b-[10px] bg-[#0B0F1E]"
        >
          <span className="w-2 h-2 rounded-full bg-[#1C243B] border border-white/10" />
        </div>

        {/* Live DOM screen */}
        <div className="relative overflow-hidden rounded-[16px] md:rounded-[18px] bg-[var(--porcelain)] aspect-[16/10] flex flex-col">
          {/* Browser chrome inside DOM */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[var(--paper)] border-b border-[var(--mist)]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--mist)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--mist)]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--mist)]" />
            </div>
            <span className="type-mono-label text-[10px] text-[var(--slate)] truncate max-w-[220px]">
              {title}
            </span>
            <span className="text-[var(--cinnabar)]">
              <SealStampIcon size={14} />
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden">{children}</div>
        </div>
      </div>

      {/* Unibody aluminum base lip */}
      <div className="relative mx-auto w-[104%] -ml-[2%] h-[12px] md:h-[16px] rounded-b-[14px] bg-gradient-to-b from-[#DDE2EC] to-[#C2C9D6] shadow-[0_12px_28px_-10px_rgba(10,13,24,0.22)]">
        <div className="mx-auto w-[16%] h-[4px] rounded-b-[6px] bg-[#AAB3C4]" />
      </div>
    </div>
  );
};

export const IPhone16ProFrame: React.FC<DeviceFrameProps> = ({
  title = 'Mist Valleys',
  children,
  className = '',
}) => {
  return (
    <div className={`w-full max-w-[290px] mx-auto select-none ${className}`.trim()}>
      <div className="relative rounded-[44px] bg-[#141824] p-[10px] shadow-[0_28px_64px_-16px_rgba(10,13,24,0.32)] border border-white/15">
        {/* Side hardware button details */}
        <span
          aria-hidden="true"
          className="absolute -left-[3px] top-[92px] w-[3px] h-[28px] rounded-l-sm bg-[#252B3D]"
        />
        <span
          aria-hidden="true"
          className="absolute -right-[3px] top-[110px] w-[3px] h-[48px] rounded-r-sm bg-[#252B3D]"
        />

        {/* Inner screen */}
        <div className="relative overflow-hidden rounded-[34px] bg-[var(--porcelain)] aspect-[9/19.2] flex flex-col">
          {/* Dynamic Island */}
          <div className="pt-3 pb-2 px-5 flex items-center justify-between bg-[var(--paper)]/90 border-b border-[var(--mist)]">
            <span className="type-mono-label text-[10px] text-[var(--ink)] tabular-nums">9:41</span>
            <div
              aria-hidden="true"
              className="w-[74px] h-[20px] rounded-full bg-[#0A0D18] flex items-center justify-end px-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#1F2A4D]" />
            </div>
            <span className="type-mono-label text-[10px] text-[var(--slate)] truncate max-w-[64px]">
              {title}
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden">{children}</div>

          {/* Home indicator */}
          <div className="py-2 flex justify-center bg-[var(--paper)]/80">
            <span aria-hidden="true" className="w-24 h-1 rounded-full bg-[var(--ink)]/20" />
          </div>
        </div>
      </div>
    </div>
  );
};
