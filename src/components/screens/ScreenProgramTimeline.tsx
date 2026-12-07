import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, MapPin } from 'lucide-react';
import { InvitationConfig } from '../../config/invitationConfig';
import { getGoogleMapsUrl } from '../../lib/calendarAndShare';
import { OrnamentalDivider } from '../OrnamentalDivider';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenProgramTimelineProps {
  config: InvitationConfig;
}

export const ScreenProgramTimeline: React.FC<ScreenProgramTimelineProps> = ({ config }) => {
  return (
    <ScreenPaperShell className="justify-start">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[305px] mx-auto pb-2"
      >
        <div className="text-center">
          <OrnamentalDivider motif="clock" className="mt-0 mb-2" />
          <h2 className="font-calligraphy text-[38px] sm:text-[42px] leading-tight text-[#2A241F]">
            Program Timeline
          </h2>
        </div>

        {/* Vertical hairline timeline matching reference video */}
        <div className="relative mt-4 pl-6 space-y-4">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-[#7A6857]/45"
          />
          {config.programTimeline.map((item) => (
            <div key={item.id} className="relative text-left">
              <span
                aria-hidden="true"
                className="absolute -left-[22px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#3B3129] ring-3 ring-[#F3DDD0]"
              />
              <h3 className="text-[17px] font-semibold text-[#2A241F] leading-snug">
                {item.title}
              </h3>
              <p className="text-[12px] text-[#6D5B4E] mt-0.5 tabular-nums">
                {item.date} · {item.time}
              </p>
              <p className="text-[12px] text-[#7A6652] italic">{item.venue}</p>
              <p className="text-[13px] text-[#4E4137] mt-0.5 leading-snug">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Venue & Google Maps Directions */}
        <div className="mt-5 pt-2 text-center">
          <OrnamentalDivider motif="pin" className="my-2" />
          <h3 className="font-calligraphy text-[34px] leading-tight text-[#2A241F]">
            Venue
          </h3>
          <p className="text-[17px] font-semibold text-[#2A241F] mt-0.5">
            {config.venue.name}
          </p>
          <p className="text-[13px] text-[#5D5148] mb-3.5">{config.venue.addressLine}</p>

          <a
            href={getGoogleMapsUrl(config.venue.mapsQuery || `${config.venue.name} ${config.venue.addressLine}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2A241F] hover:bg-[#1E1915] text-[#F7ECE4] text-xs uppercase tracking-[0.14em] font-semibold shadow-sm transition-transform active:scale-[0.98] min-h-[44px]"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>View on Google Maps</span>
            <ExternalLink className="w-3 h-3 opacity-80" />
          </a>
        </div>
      </motion.div>
    </ScreenPaperShell>
  );
};
