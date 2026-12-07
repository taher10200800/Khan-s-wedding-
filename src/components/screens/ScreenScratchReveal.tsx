import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { InvitationConfig } from '../../config/invitationConfig';
import { ScreenPaperShell } from '../ScreenPaperShell';

interface ScreenScratchRevealProps {
  config: InvitationConfig;
  revealed: boolean;
  onRevealChange: (revealed: boolean) => void;
  onScratchInteractionChange?: (isScratching: boolean) => void;
}

const HEART_WIDTH = 248;
const HEART_HEIGHT = 228;

function drawHeartPath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.beginPath();
  const topCurveHeight = h * 0.3;
  ctx.moveTo(w / 2, h * 0.28);
  ctx.bezierCurveTo(w / 2, h * 0.06, w * 0.04, h * 0.04, w * 0.04, topCurveHeight + h * 0.04);
  ctx.bezierCurveTo(
    w * 0.04,
    h * 0.62,
    w * 0.42,
    h * 0.84,
    w / 2,
    h * 0.96
  );
  ctx.bezierCurveTo(
    w * 0.58,
    h * 0.84,
    w * 0.96,
    h * 0.62,
    w * 0.96,
    topCurveHeight + h * 0.04
  );
  ctx.bezierCurveTo(w * 0.96, h * 0.04, w / 2, h * 0.06, w / 2, h * 0.28);
  ctx.closePath();
}

export const ScreenScratchReveal: React.FC<ScreenScratchRevealProps> = ({
  config,
  revealed,
  onRevealChange,
  onScratchInteractionChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCounterRef = useRef(0);
  const [scratchProgress, setScratchProgress] = useState(revealed ? 100 : 0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = HEART_WIDTH * dpr;
    canvas.height = HEART_HEIGHT * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, HEART_WIDTH, HEART_HEIGHT);

    ctx.save();
    drawHeartPath(ctx, HEART_WIDTH, HEART_HEIGHT);
    ctx.clip();

    // Rich antique olive-champagne metallic foil gradient matching the reference video
    const grad = ctx.createRadialGradient(
      HEART_WIDTH * 0.42,
      HEART_HEIGHT * 0.36,
      12,
      HEART_WIDTH * 0.5,
      HEART_HEIGHT * 0.5,
      HEART_WIDTH * 0.72
    );
    grad.addColorStop(0, '#B9AB84');
    grad.addColorStop(0.55, '#9A8D69');
    grad.addColorStop(1, '#796E4D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, HEART_WIDTH, HEART_HEIGHT);

    // Fine metallic foil shimmer texture
    for (let i = 0; i < 420; i += 1) {
      const sx = ((i * 73) % 997) / 997 * HEART_WIDTH;
      const sy = ((i * 139) % 991) / 991 * HEART_HEIGHT;
      const alpha = (i % 5) * 0.06 + 0.08;
      ctx.fillStyle = i % 2 === 0 ? `rgba(255, 245, 220, ${alpha})` : `rgba(48, 42, 28, ${alpha * 0.7})`;
      ctx.fillRect(sx, sy, 1.5, 1.5);
    }

    // Center subtle heart crest & gentle hint
    ctx.fillStyle = 'rgba(42, 36, 31, 0.72)';
    ctx.font = '600 11px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('RUB TO REVEAL', HEART_WIDTH / 2, HEART_HEIGHT * 0.57);

    // Small center heart emblem
    ctx.save();
    ctx.translate(HEART_WIDTH / 2 - 8, HEART_HEIGHT * 0.41);
    ctx.scale(0.68, 0.68);
    ctx.beginPath();
    ctx.moveTo(12, 21.35);
    ctx.lineTo(10.55, 20.03);
    ctx.bezierCurveTo(5.4, 15.36, 2, 12.28, 2, 8.5);
    ctx.bezierCurveTo(2, 5.42, 4.42, 3, 7.5, 3);
    ctx.bezierCurveTo(9.24, 3, 10.91, 3.81, 12, 5.09);
    ctx.bezierCurveTo(13.09, 3.81, 14.76, 3, 16.5, 3);
    ctx.bezierCurveTo(19.58, 3, 22, 5.42, 22, 8.5);
    ctx.bezierCurveTo(22, 12.28, 18.6, 15.36, 13.45, 20.04);
    ctx.closePath();
    ctx.fillStyle = 'rgba(42, 36, 31, 0.75)';
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }, []);

  useEffect(() => {
    if (!revealed) {
      paintFoil();
      setScratchProgress(0);
    }
  }, [revealed, paintFoil]);

  const measureScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d');
    if (!ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    // Check central heart area pixels (step by 16 bytes for speed)
    let totalSampled = 0;
    let transparentSampled = 0;
    for (let y = Math.floor(height * 0.16); y < Math.floor(height * 0.85); y += 6) {
      for (let x = Math.floor(width * 0.14); x < Math.floor(width * 0.86); x += 6) {
        const idx = (y * width + x) * 4;
        totalSampled += 1;
        if (data[idx + 3] < 32) {
          transparentSampled += 1;
        }
      }
    }
    return totalSampled > 0 ? Math.round((transparentSampled / totalSampled) * 100) : 0;
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * HEART_WIDTH;
    const y = ((clientY - rect.top) / rect.height) * HEART_HEIGHT;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    drawHeartPath(ctx, HEART_WIDTH, HEART_HEIGHT);
    ctx.clip();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCounterRef.current += 1;

    if (strokeCounterRef.current % 6 === 0) {
      const pct = measureScratchedRatio();
      setScratchProgress(pct);
      if (pct >= 46) {
        onRevealChange(true);
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    onScratchInteractionChange?.(true);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.stopPropagation();
    isDrawingRef.current = false;
    lastPointRef.current = null;
    onScratchInteractionChange?.(false);
    if (!revealed) {
      const pct = measureScratchedRatio();
      setScratchProgress(pct);
      if (pct >= 46) {
        onRevealChange(true);
      }
    }
  };

  return (
    <ScreenPaperShell className="justify-center items-center text-center">
      {/* Subtle Celebration Dots when revealed */}
      {revealed && (
        <div className="pointer-events-none absolute inset-x-8 top-10 flex justify-around" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: -16, scale: 0.6 }}
              animate={{ opacity: [0, 0.9, 0], y: [0, 34, 58], scale: [0.7, 1, 0.8] }}
              transition={{ duration: 1.9, delay: idx * 0.08 }}
              className={`w-2 h-2 rounded-full ${
                idx % 2 === 0 ? 'bg-[#B89B6A]' : 'bg-[#D99D94]'
              }`}
            />
          ))}
        </div>
      )}

      <div className="w-full max-w-[290px] mx-auto flex flex-col items-center">
        <motion.h2
          key={revealed ? 'revealed' : 'prompt'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-calligraphy text-[38px] sm:text-[42px] leading-tight text-[#2A241F] mb-3"
        >
          {revealed
            ? config.weddingDate.scratchRevealedSubtitle
            : config.weddingDate.scratchRevealHeadline}
        </motion.h2>

        {/* Heart Reveal Container */}
        <div
          className="relative flex items-center justify-center"
          style={{ width: HEART_WIDTH, height: HEART_HEIGHT }}
        >
          {/* SVG Blush Heart Underneath */}
          <svg
            viewBox={`0 0 ${HEART_WIDTH} ${HEART_HEIGHT}`}
            className="absolute inset-0 w-full h-full drop-shadow-[0_6px_16px_rgba(94,65,48,0.16)]"
            aria-hidden="true"
          >
            <path
              d={`M ${HEART_WIDTH / 2} ${HEART_HEIGHT * 0.28}
                  C ${HEART_WIDTH / 2} ${HEART_HEIGHT * 0.06}, ${HEART_WIDTH * 0.04} ${HEART_HEIGHT * 0.04}, ${HEART_WIDTH * 0.04} ${HEART_HEIGHT * 0.34}
                  C ${HEART_WIDTH * 0.04} ${HEART_HEIGHT * 0.62}, ${HEART_WIDTH * 0.42} ${HEART_HEIGHT * 0.84}, ${HEART_WIDTH / 2} ${HEART_HEIGHT * 0.96}
                  C ${HEART_WIDTH * 0.58} ${HEART_HEIGHT * 0.84}, ${HEART_WIDTH * 0.96} ${HEART_HEIGHT * 0.62}, ${HEART_WIDTH * 0.96} ${HEART_HEIGHT * 0.34}
                  C ${HEART_WIDTH * 0.96} ${HEART_HEIGHT * 0.04}, ${HEART_WIDTH / 2} ${HEART_HEIGHT * 0.06}, ${HEART_WIDTH / 2} ${HEART_HEIGHT * 0.28} Z`}
              fill="#F6CFCB"
              stroke="#5A4C41"
              strokeWidth="1.5"
            />
          </svg>

          {/* Revealed Date Content */}
          <div className="relative z-10 flex flex-col items-center justify-center px-8 pt-2 text-center">
            <span className="text-[13px] italic text-[#5D4C42]">You&apos;re Invited!</span>
            <p className="text-[19px] font-semibold text-[#2A241F] leading-snug mt-1 text-balance">
              {config.weddingDate.displayDate}
            </p>
            <p className="text-[13px] text-[#4E4137] mt-0.5">{config.weddingDate.displayDay}</p>
            <p className="text-[12px] tracking-wider uppercase text-[#5D5148] mt-1 font-medium">
              {config.weddingDate.displayTime}
            </p>
          </div>

          {/* Interactive Canvas Scratch Foil */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ width: HEART_WIDTH, height: HEART_HEIGHT }}
            aria-label="Scratch off the heart foil to reveal the wedding date"
            className={`absolute inset-0 z-20 touch-none cursor-grab active:cursor-grabbing transition-opacity duration-500 ${
              revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        </div>

        {/* Progress / Accessibility Controls */}
        <div className="mt-5 flex flex-col items-center gap-2">
          {!revealed ? (
            <>
              <p className="text-[13px] text-[#5D5148]">
                Drag your finger or cursor across the heart
                {scratchProgress > 0 ? ` · ${Math.min(100, scratchProgress * 2)}%` : ''}
              </p>
              <button
                type="button"
                onClick={() => onRevealChange(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium text-[#4C3F35] hover:text-[#2A241F] underline underline-offset-4 min-h-[44px]"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tap to Reveal</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                onRevealChange(false);
                setScratchProgress(0);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium text-[#5D5148] hover:text-[#2A241F] min-h-[44px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Scratch Again</span>
            </button>
          )}
        </div>
      </div>
    </ScreenPaperShell>
  );
};
