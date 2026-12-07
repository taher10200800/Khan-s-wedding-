import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ARTWORK } from '../../config/artwork';
import { InvitationConfig } from '../../config/invitationConfig';
import { OrnamentalDivider } from '../OrnamentalDivider';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenCountdownProps {
  config: InvitationConfig;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  hasPassed: boolean;
}

function calculateRemaining(targetISO: string): TimeRemaining {
  const targetMs = new Date(targetISO).getTime();
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: false };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, hasPassed: true };
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds, hasPassed: false };
}

export const ScreenCountdown: React.FC<ScreenCountdownProps> = ({ config }) => {
  const [vignetteFailed, setVignetteFailed] = useState(false);
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateRemaining(config.weddingDate.targetISO)
  );

  useEffect(() => {
    setRemaining(calculateRemaining(config.weddingDate.targetISO));
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(config.weddingDate.targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [config.weddingDate.targetISO]);

  const pad2 = (n: number) => String(n).padStart(2, '0');

  const tiles = [
    { label: 'Days', value: String(remaining.days).padStart(2, '0') },
    { label: 'Hours', value: pad2(remaining.hours) },
    { label: 'Minutes', value: pad2(remaining.minutes) },
    { label: 'Seconds', value: pad2(remaining.seconds) },
  ];

  return (
    <ScreenPaperShell className="justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[310px] mx-auto flex flex-col items-center"
      >
        {/* Top Romantic Couple Hands Vignette matching reference video */}
        <div className="relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden shadow-sm border border-[#B89B6A]/35 mb-4 bg-[#EAD1C2]">
          {!vignetteFailed ? (
            <img
              src={ARTWORK.countdownCoupleVignette}
              alt="Couple holding hands with blush rose bouquet"
              referrerPolicy="no-referrer"
              onError={() => setVignetteFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#EDD3C5] to-[#DFB9A7]" />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#F3DDD0]/60 via-transparent to-transparent"
          />
        </div>

        <h2 className="font-calligraphy text-[36px] sm:text-[40px] leading-tight text-[#2A241F] text-balance mb-4">
          Counting Down to Forever
        </h2>

        {/* 4 Dark Charcoal Countdown Tiles matching reference video */}
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5 w-full">
          {tiles.map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col items-center justify-center rounded-xl bg-[#27221E] border border-[#9E855F]/45 py-3 px-1 shadow-sm"
            >
              <span className="text-[24px] sm:text-[26px] font-semibold text-[#F7ECE4] tabular-nums leading-none">
                {tile.value}
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-[#D7C4AE] mt-1.5 font-medium">
                {tile.label}
              </span>
            </div>
          ))}
        </div>

        {remaining.hasPassed && (
          <p className="text-[13px] italic text-[#5D5148] mt-3">
            The wedding day celebration has arrived!
          </p>
        )}

        <OrnamentalDivider motif="clock" className="my-5" />

        <p className="text-[14px] text-[#4E4137] leading-relaxed">
          {config.weddingDate.displayDate} · {config.weddingDate.displayTime}
        </p>
        <p className="text-[13px] italic text-[#6D5B4E] mt-0.5">{config.venue.name}</p>
      </motion.div>
    </ScreenPaperShell>
  );
};
