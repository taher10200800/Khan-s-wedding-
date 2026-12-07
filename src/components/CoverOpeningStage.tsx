import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ARTWORK } from '../config/artwork';
import { InvitationConfig } from '../config/invitationConfig';

export type CoverPhase = 'closed' | 'opening' | 'opened';

interface CoverOpeningStageProps {
  config: InvitationConfig;
  phase: CoverPhase;
  onTapOpen: () => void;
  onContinue: () => void;
}

export const CoverOpeningStage: React.FC<CoverOpeningStageProps> = ({
  config,
  phase,
  onTapOpen,
  onContinue,
}) => {
  const [courtyardFailed, setCourtyardFailed] = useState(false);
  const [oliveFailed, setOliveFailed] = useState(false);
  const [curtainFailed, setCurtainFailed] = useState(false);
  const [curtainsParted, setCurtainsParted] = useState(phase === 'opened');

  useEffect(() => {
    if (phase === 'closed') {
      setCurtainsParted(false);
      return;
    }
    if (phase === 'opened') {
      setCurtainsParted(true);
      return;
    }
    // Phase === 'opening': doors swing first, then silk curtains part smoothly
    const timer = window.setTimeout(() => {
      setCurtainsParted(true);
    }, 340);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const doorsOpen = phase !== 'closed';

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F2D8C7] perspective-1400 select-none">
      {/* LAYER 1 (Deepest): Revealed Main Courtyard Invitation Screen */}
      <div className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden bg-[#F2D8C7]">
        {!courtyardFailed ? (
          <img
            src={ARTWORK.courtyardFloralBackdrop}
            alt="Vintage floral courtyard invitation backdrop"
            referrerPolicy="no-referrer"
            onError={() => setCourtyardFailed(true)}
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#F5E4D7] via-[#F1D8C6] to-[#E6C7B3]" />
        )}

        {/* Top hanging heart tassel + subtle vignette */}
        <div className="relative z-10 flex flex-col items-center w-full pt-3 px-8 text-center">
          <div className="flex flex-col items-center" aria-hidden="true">
            <span className="w-[1px] h-7 bg-[#4B3F36]/55" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#4B3F36]/75 -mt-0.5" />
            <svg viewBox="0 0 24 22" className="w-3.5 h-3.5 text-[#2E2620] mt-0.5 fill-current">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>

          <motion.div
            initial={false}
            animate={{
              opacity: curtainsParted ? 1 : 0,
              y: curtainsParted ? 0 : 12,
            }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 flex flex-col items-center max-w-[260px]"
          >
            <p className="text-[15px] tracking-[0.06em] text-[#4C3F35] italic mb-1.5">
              {config.announcementKicker}
            </p>

            {/* Groom */}
            <h1 className="font-calligraphy text-[44px] sm:text-[48px] leading-[1.08] text-[#26201B] text-balance">
              {config.groom.name}
            </h1>
            <p className="text-[13px] leading-snug text-[#4E4137] mt-0.5">
              {config.groom.parentLine}
            </p>
            <p className="text-[12px] tracking-wide text-[#6A5A4E] italic">
              {config.groom.credentials}
            </p>

            {/* Ampersand */}
            <span className="font-calligraphy text-[30px] leading-none text-[#7E6648] my-1.5">
              &amp;
            </span>

            {/* Bride */}
            <h2 className="font-calligraphy text-[44px] sm:text-[48px] leading-[1.08] text-[#26201B] text-balance">
              {config.bride.name}
            </h2>
            <p className="text-[13px] leading-snug text-[#4E4137] mt-0.5">
              {config.bride.parentLine}
            </p>
            <p className="text-[12px] tracking-wide text-[#6A5A4E] italic">
              {config.bride.credentials}
            </p>
          </motion.div>
        </div>

        {/* Bottom prompt over fountain area */}
        <motion.div
          initial={false}
          animate={{
            opacity: curtainsParted ? 1 : 0,
            y: curtainsParted ? 0 : 10,
          }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="relative z-20 pb-3"
        >
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2A241F]/90 hover:bg-[#2A241F] text-[#F7ECE4] text-xs tracking-[0.14em] uppercase font-medium shadow-md transition-transform active:scale-95 min-h-[44px] backdrop-blur-xs"
          >
            <span>Enter Invitation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>

      {/* LAYER 2 (Middle): Parting Blush-Champagne Silk Curtains */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {/* Top scalloped silk valance */}
        <motion.div
          initial={false}
          animate={{
            y: doorsOpen ? 0 : -14,
            opacity: doorsOpen ? 1 : 0.95,
          }}
          transition={{ duration: 0.6 }}
          className="absolute top-0 left-0 right-0 h-14 z-30 overflow-hidden"
        >
          <div className="w-full h-full flex">
            <div className="w-1/2 h-full rounded-b-[100%] bg-gradient-to-b from-[#DFB69D] via-[#ECC8B2] to-[#D8AE94] border-b border-[#8C6E54]/40 shadow-md" />
            <div className="w-1/2 h-full rounded-b-[100%] bg-gradient-to-b from-[#DFB69D] via-[#ECC8B2] to-[#D8AE94] border-b border-[#8C6E54]/40 shadow-md" />
          </div>
        </motion.div>

        {/* Left Curtain Panel */}
        <motion.div
          initial={false}
          animate={{
            x: curtainsParted ? '-78%' : '0%',
            skewY: curtainsParted ? 2 : 0,
          }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 bottom-0 left-0 w-[52%] overflow-hidden shadow-[8px_0_24px_rgba(45,28,18,0.35)]"
        >
          {!curtainFailed ? (
            <img
              src={ARTWORK.blushSilkCurtain}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setCurtainFailed(true)}
              className="w-full h-full object-cover object-right scale-[1.08]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-r from-[#D5AC95] via-[#ECCABB] to-[#E1B8A0]" />
          )}
          {/* Beaded antique gold inner edge */}
          <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-l from-[#7F6445]/60 via-[#C7A97A]/80 to-transparent" />
        </motion.div>

        {/* Right Curtain Panel */}
        <motion.div
          initial={false}
          animate={{
            x: curtainsParted ? '78%' : '0%',
            skewY: curtainsParted ? -2 : 0,
          }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-0 bottom-0 right-0 w-[52%] overflow-hidden shadow-[-8px_0_24px_rgba(45,28,18,0.35)]"
        >
          {!curtainFailed ? (
            <img
              src={ARTWORK.blushSilkCurtain}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setCurtainFailed(true)}
              className="w-full h-full object-cover object-left scale-[1.08] -scale-x-[1.08]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-l from-[#D5AC95] via-[#ECCABB] to-[#E1B8A0]" />
          )}
          {/* Beaded antique gold inner edge */}
          <div className="absolute top-0 bottom-0 left-0 w-2 bg-gradient-to-r from-[#7F6445]/60 via-[#C7A97A]/80 to-transparent" />
        </motion.div>
      </div>

      {/* LAYER 3 (Topmost when closed): Olive Botanical Embossed Double Doors + Gold Medallion */}
      <div
        className={`absolute inset-0 z-30 flex preserve-3d transition-opacity duration-500 ${
          curtainsParted ? 'pointer-events-none' : ''
        }`}
      >
        {/* Left Botanical Door */}
        <motion.div
          initial={false}
          animate={{
            rotateY: doorsOpen ? -78 : 0,
            x: doorsOpen ? '-100%' : '0%',
            opacity: doorsOpen ? 0.15 : 1,
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="relative w-1/2 h-full overflow-hidden bg-[#686B47] shadow-[inset_-1px_0_0_rgba(218,194,142,0.55),6px_0_24px_rgba(0,0,0,0.28)]"
        >
          {!oliveFailed ? (
            <img
              src={ARTWORK.coverOliveBotanical}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setOliveFailed(true)}
              className="w-[200%] max-w-none h-full object-cover object-left scale-[1.12]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#727550] to-[#565939]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-l from-black/15 via-transparent to-black/10" />
          {/* Antique gold center seam trim */}
          <div className="absolute top-0 bottom-0 right-0 w-[3px] bg-gradient-to-b from-[#D7BA83] via-[#A98850] to-[#D7BA83]" />
        </motion.div>

        {/* Right Botanical Door */}
        <motion.div
          initial={false}
          animate={{
            rotateY: doorsOpen ? 78 : 0,
            x: doorsOpen ? '100%' : '0%',
            opacity: doorsOpen ? 0.15 : 1,
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'right center' }}
          className="relative w-1/2 h-full overflow-hidden bg-[#686B47] shadow-[inset_1px_0_0_rgba(218,194,142,0.55),-6px_0_24px_rgba(0,0,0,0.28)]"
        >
          {!oliveFailed ? (
            <img
              src={ARTWORK.coverOliveBotanical}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setOliveFailed(true)}
              className="w-[200%] max-w-none h-full object-cover object-right -translate-x-1/2 scale-[1.12]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-bl from-[#727550] to-[#565939]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/10" />
          {/* Antique gold center seam trim */}
          <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-[#D7BA83] via-[#A98850] to-[#D7BA83]" />
        </motion.div>

        {/* Hanging Gold Cord & Ornate Scalloped Medallion Seal */}
        <motion.div
          initial={false}
          animate={{
            opacity: doorsOpen ? 0 : 1,
            scale: doorsOpen ? 0.84 : 1,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className={`absolute inset-0 flex flex-col items-center justify-center ${
            doorsOpen ? 'pointer-events-none' : ''
          }`}
        >
          {/* Vertical gold cord from top */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 h-[38%] w-[2px] bg-gradient-to-b from-[#C7A770] via-[#E5CC9A] to-[#B79458] shadow-xs"
          />

          <button
            type="button"
            onClick={onTapOpen}
            aria-label="Tap to open wedding invitation"
            className="group relative flex items-center justify-center w-[154px] h-[196px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5CC9A] rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            {/* Scalloped Filigree Medallion SVG */}
            <svg
              viewBox="0 0 180 230"
              className="w-full h-full drop-shadow-[0_12px_24px_rgba(24,22,12,0.45)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="sealBlushGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5D7C6" />
                  <stop offset="55%" stopColor="#ECC5B0" />
                  <stop offset="100%" stopColor="#DFAF96" />
                </linearGradient>
                <linearGradient id="sealGoldTrim" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E6C995" />
                  <stop offset="50%" stopColor="#B89152" />
                  <stop offset="100%" stopColor="#E8CD9A" />
                </linearGradient>
              </defs>
              {/* Outer scalloped gold frame */}
              <path
                d="M90 8 C105 8 112 20 124 24 C138 29 152 38 156 54 C160 68 170 78 170 96 C170 112 162 122 162 136 C162 152 152 164 142 176 C132 188 122 204 106 212 C98 216 94 222 90 222 C86 222 82 216 74 212 C58 204 48 188 38 176 C28 164 18 152 18 136 C18 122 10 112 10 96 C10 78 20 68 24 54 C28 38 42 29 56 24 C68 20 75 8 90 8 Z"
                fill="url(#sealBlushGrad)"
                stroke="url(#sealGoldTrim)"
                strokeWidth="3.5"
              />
              {/* Inner delicate filigree border */}
              <path
                d="M90 19 C102 19 109 29 120 33 C131 37 143 45 147 58 C150 70 159 80 159 95 C159 109 152 119 152 132 C152 146 143 157 134 168 C125 178 117 192 103 200 C96 204 93 209 90 209 C87 209 84 204 77 200 C63 192 55 178 46 168 C37 157 28 146 28 132 C28 119 21 109 21 95 C21 80 30 70 33 58 C37 45 49 37 60 33 C71 29 78 19 90 19 Z"
                fill="none"
                stroke="#8F6E42"
                strokeWidth="1.2"
                strokeDasharray="2 2"
              />
              {/* Tiny botanical flourish top & bottom */}
              <path
                d="M90 40 C93 48 93 52 90 58 C87 52 87 48 90 40 M82 49 C87 50 89 52 90 55 C86 55 83 53 82 49 M98 49 C93 50 91 52 90 55 C94 55 97 53 98 49"
                fill="#7D623C"
              />
              <path
                d="M90 190 C93 182 93 178 90 172 C87 178 87 182 90 190 M82 181 C87 180 89 178 90 175 C86 175 83 177 82 181 M98 181 C93 180 91 178 90 175 C94 175 97 177 98 181"
                fill="#7D623C"
              />
            </svg>

            {/* Centered Serif Seal Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#5B452B] font-semibold mb-1">
                {config.brandTitle}
              </span>
              <span className="h-[1px] w-10 bg-[#8F6E42]/50 mb-1.5" />
              <span className="text-[15px] uppercase tracking-[0.18em] font-semibold text-[#3C2D1C] group-hover:text-[#23190E]">
                {config.coverPrompt}
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </div>
  );
};
