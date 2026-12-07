import React from 'react';
import { motion } from 'motion/react';
import { InvitationConfig } from '../../config/invitationConfig';
import { OrnamentalDivider } from '../OrnamentalDivider';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenCoupleIntroProps {
  config: InvitationConfig;
}

export const ScreenCoupleIntro: React.FC<ScreenCoupleIntroProps> = ({ config }) => {
  return (
    <ScreenPaperShell className="justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[300px] mx-auto flex flex-col items-center"
      >
        {/* Top subtle botanical monogram arch */}
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#7A6652] font-semibold mb-2">
          {config.brandTitle}
        </p>

        <h2 className="font-calligraphy text-[40px] sm:text-[44px] leading-[1.1] text-[#2A241F] text-balance">
          {config.groom.name}
        </h2>
        <p className="text-[13px] text-[#5D5148] mt-0.5">{config.groom.parentLine}</p>

        <span className="font-calligraphy text-[28px] text-[#8B6F4E] my-1">&amp;</span>

        <h2 className="font-calligraphy text-[40px] sm:text-[44px] leading-[1.1] text-[#2A241F] text-balance">
          {config.bride.name}
        </h2>
        <p className="text-[13px] text-[#5D5148] mt-0.5">{config.bride.parentLine}</p>

        <OrnamentalDivider motif="heart" className="my-5" />

        <p className="text-[16px] sm:text-[17px] leading-[1.68] text-[#352C25] font-normal">
          {config.familyWelcomeMessage}
        </p>

        <OrnamentalDivider motif="heart" className="mt-5" />

        <p className="text-[13px] italic text-[#6D5B4E] mt-2">
          With the blessings of both families
        </p>
      </motion.div>
    </ScreenPaperShell>
  );
};
