import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { invitationConfig } from './config/invitationConfig';
import { invitationAudio } from './lib/audioPlayer';
import { BottomNavBar, ScreenDefinition } from './components/BottomNavBar';
import { CoverOpeningStage, CoverPhase } from './components/CoverOpeningStage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ShareSheet } from './components/ShareSheet';
import { ScreenCountdown } from './components/screens/ScreenCountdown';
import { ScreenCoupleIntro } from './components/screens/ScreenCoupleIntro';
import { ScreenFinalMessage } from './components/screens/ScreenFinalMessage';
import { ScreenProgramTimeline } from './components/screens/ScreenProgramTimeline';
import { ScreenSaveTheDate } from './components/screens/ScreenSaveTheDate';
import { ScreenScratchReveal } from './components/screens/ScreenScratchReveal';

const INVITATION_SCREENS: ScreenDefinition[] = [
  { id: 1, shortLabel: 'Cover', title: 'Invitation Cover' },
  { id: 2, shortLabel: 'Couple', title: 'Couple Introduction' },
  { id: 3, shortLabel: 'Scratch', title: 'Scratch to Reveal' },
  { id: 4, shortLabel: 'Save Date', title: 'Save The Date' },
  { id: 5, shortLabel: 'Countdown', title: 'Countdown' },
  { id: 6, shortLabel: 'Programme', title: 'Programme & Venue' },
  { id: 7, shortLabel: 'Blessing', title: 'Final Message' },
];

export function InvitationExperience() {
  const [coverPhase, setCoverPhase] = useState<CoverPhase>('closed');
  const [screenIndex, setScreenIndex] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicMutedByGuest, setMusicMutedByGuest] = useState(false);
  const [scratchRevealed, setScratchRevealed] = useState(false);
  const [isScratching, setIsScratching] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    invitationAudio.configure(invitationConfig.audio.customAudioUrl);
    return () => {
      invitationAudio.pause();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await invitationAudio.toggle();
    setIsMusicPlaying(playing);
    setMusicMutedByGuest(!playing);
  }, []);

  const handleTapOpen = useCallback(async () => {
    if (coverPhase !== 'closed') return;
    setCoverPhase('opening');

    if (!musicMutedByGuest && !invitationAudio.isPlaying()) {
      const started = await invitationAudio.play();
      setIsMusicPlaying(started);
    }

    window.setTimeout(() => {
      setCoverPhase('opened');
    }, 1550);
  }, [coverPhase, musicMutedByGuest]);

  const handleReplayCover = useCallback(() => {
    setScreenIndex(0);
    setCoverPhase('closed');
  }, []);

  const goToScreen = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(INVITATION_SCREENS.length - 1, nextIndex));
      if (clamped > 0 && coverPhase === 'closed') {
        setCoverPhase('opened');
      }
      setScreenIndex(clamped);
    },
    [coverPhase]
  );

  const goNext = useCallback(() => {
    if (screenIndex === 0 && coverPhase === 'closed') {
      void handleTapOpen();
      return;
    }
    goToScreen(screenIndex + 1);
  }, [screenIndex, coverPhase, handleTapOpen, goToScreen]);

  const goPrev = useCallback(() => {
    goToScreen(screenIndex - 1);
  }, [screenIndex, goToScreen]);

  // Keyboard arrow navigation (ignored while typing inside form inputs)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        goNext();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isScratching || coverPhase !== 'opened') return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isScratching || coverPhase !== 'opened' || !touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      if (dx < 0 && screenIndex < INVITATION_SCREENS.length - 1) {
        goNext();
      } else if (dx > 0 && screenIndex > 0) {
        goPrev();
      }
    }
  };

  const renderActiveScreen = () => {
    switch (screenIndex) {
      case 0:
        return (
          <CoverOpeningStage
            config={invitationConfig}
            phase={coverPhase}
            onTapOpen={() => void handleTapOpen()}
            onContinue={() => goToScreen(1)}
          />
        );
      case 1:
        return <ScreenCoupleIntro config={invitationConfig} />;
      case 2:
        return (
          <ScreenScratchReveal
            config={invitationConfig}
            revealed={scratchRevealed}
            onRevealChange={setScratchRevealed}
            onScratchInteractionChange={setIsScratching}
          />
        );
      case 3:
        return <ScreenSaveTheDate config={invitationConfig} />;
      case 4:
        return <ScreenCountdown config={invitationConfig} />;
      case 5:
        return <ScreenProgramTimeline config={invitationConfig} />;
      case 6:
      default:
        return (
          <ScreenFinalMessage
            config={invitationConfig}
            onReplayCover={handleReplayCover}
          />
        );
    }
  };

  const showBottomControls = coverPhase === 'opened';

  return (
    <div className="min-h-dvh w-full bg-[radial-gradient(circle_at_top,#F4ECE2_0%,#E6D8C7_60%,#DCCBB7_100%)] flex items-center justify-center sm:p-4 lg:p-6 overflow-hidden">
      <div className="w-full max-w-6xl flex items-center justify-center lg:gap-10">
        {/* Desktop Quiet Left Chapter Index */}
        <aside
          aria-label="Invitation chapters"
          className="hidden lg:flex flex-col w-56 shrink-0 py-4 text-left"
        >
          <p className="font-calligraphy text-[30px] text-[#2A241F] leading-none mb-1">
            {invitationConfig.brandTitle}
          </p>
          <p className="text-[12px] tracking-[0.14em] uppercase text-[#6D5B4E] mb-5">
            {invitationConfig.groom.name} &amp; {invitationConfig.bride.name}
          </p>

          <nav className="flex flex-col gap-0.5">
            {INVITATION_SCREENS.map((screen, idx) => {
              const active = idx === screenIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => goToScreen(idx)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors text-left cursor-pointer ${
                    active
                      ? 'bg-[#2A241F]/8 text-[#2A241F] font-semibold'
                      : 'text-[#5D5148] hover:text-[#2A241F] hover:bg-[#2A241F]/4'
                  }`}
                >
                  <span className="tabular-nums text-[11px] text-[#8E7A65] w-4">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">{screen.title}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Desktop Prev Button */}
        <button
          type="button"
          onClick={goPrev}
          disabled={screenIndex === 0}
          aria-label="Previous invitation screen"
          className="hidden sm:flex lg:flex w-11 h-11 rounded-full items-center justify-center border border-[#8E7A65]/40 bg-[#F7ECE4]/80 hover:bg-[#F7ECE4] text-[#2A241F] shadow-sm disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Primary Mobile-First Portrait Invitation Frame */}
        <main
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-dvh sm:w-[420px] sm:h-[min(835px,92dvh)] sm:rounded-[30px] overflow-hidden bg-[#F3DDD0] sm:border sm:border-[#B89B6A]/50 sm:shadow-[0_28px_72px_rgba(38,27,18,0.24)] flex flex-col shrink-0"
        >
          {/* Floating Top Controls (Music & Share) matching video's top-right icon */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 z-40 flex items-center justify-between">
            <div>
              {coverPhase === 'opened' && screenIndex > 0 && (
                <span className="pointer-events-auto inline-block px-2.5 py-1 rounded-md bg-[#F7ECE4]/75 backdrop-blur-xs text-[11px] tracking-[0.14em] uppercase text-[#4E4137] font-medium border border-[#8E7A65]/25">
                  {INVITATION_SCREENS[screenIndex].shortLabel}
                </span>
              )}
            </div>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                aria-label="Share invitation"
                title="Share invitation"
                className="w-11 h-11 rounded-xl bg-[#2A241F]/55 hover:bg-[#2A241F]/75 backdrop-blur-sm border border-[#F7ECE4]/25 flex items-center justify-center text-[#F7ECE4] shadow-sm transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => void handleToggleMusic()}
                aria-label={isMusicPlaying ? 'Pause background music' : 'Play background music'}
                title={isMusicPlaying ? 'Pause music' : 'Play music'}
                className="w-11 h-11 rounded-xl bg-[#2A241F]/55 hover:bg-[#2A241F]/75 backdrop-blur-sm border border-[#F7ECE4]/25 flex items-center justify-center text-[#F7ECE4] shadow-sm transition-colors cursor-pointer"
              >
                {isMusicPlaying ? (
                  <Volume2 className="w-4 h-4 text-[#EAD1A6]" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Active Screen Viewport */}
          <div className="relative flex-1 min-h-0 overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={screenIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                {renderActiveScreen()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Compact Bottom Navigation Controls */}
          {showBottomControls && (
            <BottomNavBar
              screens={INVITATION_SCREENS}
              currentIndex={screenIndex}
              onSelectScreen={goToScreen}
              onPrev={goPrev}
              onNext={goNext}
            />
          )}

          {/* Share Sheet Overlay */}
          <ShareSheet
            open={shareOpen}
            onClose={() => setShareOpen(false)}
            config={invitationConfig}
          />
        </main>

        {/* Desktop Next Button */}
        <button
          type="button"
          onClick={goNext}
          disabled={screenIndex === INVITATION_SCREENS.length - 1}
          aria-label="Next invitation screen"
          className="hidden sm:flex lg:flex w-11 h-11 rounded-full items-center justify-center border border-[#8E7A65]/40 bg-[#F7ECE4]/80 hover:bg-[#F7ECE4] text-[#2A241F] shadow-sm disabled:opacity-25 disabled:pointer-events-none transition-all cursor-pointer shrink-0"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <InvitationExperience />
    </ErrorBoundary>
  );
}
