import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarPlus, Check, ExternalLink, MapPin } from 'lucide-react';
import { InvitationConfig } from '../../config/invitationConfig';
import {
  downloadCalendarIcs,
  getGoogleCalendarUrl,
  getGoogleMapsUrl,
} from '../../lib/calendarAndShare';
import { OrnamentalDivider } from '../OrnamentalDivider';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenSaveTheDateProps {
  config: InvitationConfig;
}

export const ScreenSaveTheDate: React.FC<ScreenSaveTheDateProps> = ({ config }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleSaveCalendar = () => {
    downloadCalendarIcs(config);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <ScreenPaperShell className="justify-center items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[295px] mx-auto flex flex-col items-center"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#7A6652] font-semibold">
          Save The Date
        </p>

        {/* Animated Decorative Heart Crest */}
        <div className="my-4 relative flex items-center justify-center w-24 h-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-[#B89B6A]/45 bg-[#F6D6CE]/45"
          />
          <svg
            viewBox="0 0 100 92"
            className="w-16 h-16 animate-heart-gentle drop-shadow-xs"
            aria-hidden="true"
          >
            <path
              d="M50 86 C48 84 10 56 10 29 C10 14 22 6 34 6 C42 6 47 11 50 17 C53 11 58 6 66 6 C78 6 90 14 90 29 C90 56 52 84 50 86 Z"
              fill="#F2C8C2"
              stroke="#7A5F42"
              strokeWidth="2.2"
            />
          </svg>
        </div>

        <h2 className="font-calligraphy text-[40px] leading-tight text-[#2A241F]">
          {config.groom.name} &amp; {config.bride.name}
        </h2>

        <OrnamentalDivider motif="calendar" className="my-3.5" />

        <div className="space-y-1">
          <p className="text-[20px] font-semibold text-[#2A241F]">
            {config.weddingDate.displayDate}
          </p>
          <p className="text-[14px] text-[#5D5148]">
            {config.weddingDate.displayDay} · {config.weddingDate.displayTime}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[14px] text-[#4E4137]">
          <MapPin className="w-3.5 h-3.5 text-[#7A6652] shrink-0" />
          <span>{config.venue.name}</span>
        </div>
        <p className="text-[13px] text-[#6D5B4E]">{config.venue.addressLine}</p>

        {/* Functional Calendar Buttons */}
        <div className="mt-6 w-full flex flex-col gap-2.5">
          <button
            type="button"
            onClick={handleSaveCalendar}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#2A241F] hover:bg-[#1E1915] text-[#F7ECE4] text-xs uppercase tracking-[0.16em] font-semibold shadow-sm transition-transform active:scale-[0.98] min-h-[46px] cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="w-4 h-4 text-[#D9BE8F]" />
                <span>Calendar File Saved</span>
              </>
            ) : (
              <>
                <CalendarPlus className="w-4 h-4" />
                <span>Save the Date</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-4 text-xs text-[#5D5148]">
            <a
              href={getGoogleCalendarUrl(config)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#2A241F] underline underline-offset-4 py-2 min-h-[40px]"
            >
              <span>Google Calendar</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getGoogleMapsUrl(`${config.venue.name} ${config.venue.addressLine}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#2A241F] underline underline-offset-4 py-2 min-h-[40px]"
            >
              <span>Directions</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.div>
    </ScreenPaperShell>
  );
};
