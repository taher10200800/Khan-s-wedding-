import React, { useState } from 'react';
import { ARTWORK } from '../config/artwork';

interface ScreenPaperShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Renders the warm vintage blush-ivory cotton paper backdrop framed along the left
 * and right margins by delicate watercolor botanical borders, matching Screens 2-10
 * of the reference invitation.
 */
export const ScreenPaperShell: React.FC<ScreenPaperShellProps> = ({
  children,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F3DDD0] vintage-paper-grain flex flex-col">
      {!imgFailed ? (
        <img
          src={ARTWORK.floralBorderFrame}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center scale-[1.12]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#B89B6A]/35"
        />
      )}

      {/* Subtle warm radial paper wash for crisp text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(247,236,228,0.82)_42%,rgba(242,220,208,0.22)_100%)]"
      />

      {/* Safe inner floral margin */}
      <div
        className={`relative z-10 flex-1 overflow-y-auto card-scroll-area px-11 sm:px-14 pt-14 pb-4 flex flex-col ${className}`}
      >
        {children}
      </div>
    </div>
  );
};
