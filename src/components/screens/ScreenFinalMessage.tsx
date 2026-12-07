import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, RotateCcw, Share2 } from 'lucide-react';
import { InvitationConfig } from '../../config/invitationConfig';
import {
  getPublicInvitationUrl,
  getWhatsAppShareUrl,
} from '../../lib/calendarAndShare';
import { OrnamentalDivider } from '../OrnamentalDivider';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenFinalMessageProps {
  config: InvitationConfig;
  onReplayCover: () => void;
}

export const ScreenFinalMessage: React.FC<ScreenFinalMessageProps> = ({
  config,
  onReplayCover,
}) => {
  const [copied, setCopied] = useState(false);
  const publicUrl = getPublicInvitationUrl();

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ScreenPaperShell className="justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="w-full max-w-[295px] mx-auto flex flex-col items-center"
      >
        <OrnamentalDivider motif="heart" className="mt-0 mb-3" />

        <h2 className="font-calligraphy text-[38px] sm:text-[42px] leading-[1.12] text-[#2A241F] text-balance">
          {config.finalMessage.headline}
        </h2>

        <p className="font-calligraphy text-[30px] text-[#6D563D] mt-3">
          {config.groom.name} &amp; {config.bride.name}
        </p>

        <p className="text-[14px] leading-relaxed text-[#4E4137] mt-2">
          {config.finalMessage.familySignOff}
        </p>

        <OrnamentalDivider motif="heart" className="my-5" />

        {/* WhatsApp Share + Copy Link */}
        <div className="w-full flex flex-col gap-2.5">
          <a
            href={getWhatsAppShareUrl(config.finalMessage.shareMessage, publicUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A241F] hover:bg-[#1E1915] text-[#F7ECE4] text-xs uppercase tracking-[0.15em] font-semibold shadow-sm transition-transform active:scale-[0.98] min-h-[46px]"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#7A6857]/55 bg-[#FBF4EE]/75 hover:bg-[#FBF4EE] text-[#2A241F] text-xs uppercase tracking-[0.15em] font-semibold transition-colors min-h-[44px] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#565939]" />
                <span>Invitation Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Invitation Link</span>
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onReplayCover}
          className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#5D5148] hover:text-[#2A241F] py-2 min-h-[44px] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Opening</span>
        </button>
      </motion.div>
    </ScreenPaperShell>
  );
};
