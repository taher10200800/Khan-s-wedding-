import React, { useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { InvitationConfig } from '../config/invitationConfig';
import {
  getPublicInvitationUrl,
  getWhatsAppShareUrl,
} from '../lib/calendarAndShare';

interface ShareSheetProps {
  open: boolean;
  onClose: () => void;
  config: InvitationConfig;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({ open, onClose, config }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const publicUrl = getPublicInvitationUrl();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="absolute inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1F1A16]/45 backdrop-blur-xs p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Share invitation"
    >
      <div
        className="w-full max-w-[340px] rounded-2xl bg-[#F7ECE4] border border-[#B89B6A]/45 p-5 shadow-2xl text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A6652] font-semibold">
            Share Invitation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#5D5148] hover:bg-[#EAD8CA]/60 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h3 className="font-calligraphy text-[32px] leading-tight text-[#2A241F]">
          {config.brandTitle}
        </h3>
        <p className="text-[13px] text-[#5D5148] mt-1 mb-4">
          Send this invitation link to family and guests.
        </p>

        <div className="flex flex-col gap-2.5">
          <a
            href={getWhatsAppShareUrl(config.finalMessage.shareMessage, publicUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2A241F] hover:bg-[#1E1915] text-[#F7ECE4] text-xs uppercase tracking-[0.14em] font-semibold min-h-[44px]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#8E7A65]/50 bg-[#FBF4EE] hover:bg-white text-[#2A241F] text-xs uppercase tracking-[0.14em] font-semibold min-h-[44px] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#565939]" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Public Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
