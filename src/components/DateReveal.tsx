import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, GoldDivider } from './RoyalOrnaments';
import { RoyalThreeCanvas } from './RoyalThreeCanvas';

interface PetalParticle {
  id: number;
  startX: number;
  endX: number;
  endY: number;
  rotate: number;
  delay: number;
  color: string;
  size: number;
}

const CELEBRATION_PETALS: PetalParticle[] = Array.from({ length: 28 }, (_, i) => {
  const fromLeft = i % 2 === 0;
  const colors = ['#D9687C', '#E8A838', '#F2B8C6', '#C6415D', '#F3D283'];
  return {
    id: i,
    startX: fromLeft ? -120 - (i % 5) * 14 : 120 + (i % 5) * 14,
    endX: (fromLeft ? -1 : 1) * (15 + ((i * 19) % 130)),
    endY: 175 + (i % 6) * 26,
    rotate: (i % 2 === 0 ? 1 : -1) * (140 + ((i * 23) % 180)),
    delay: (i % 7) * 0.14,
    color: colors[i % colors.length],
    size: 8 + (i % 4) * 3,
  };
});

const ROW_HEIGHT = 64;

interface SlotReelProps {
  items: string[];
  phase: 'idle' | 'spinning' | 'revealed';
  duration: number;
  widthClass: string;
  isLocked: boolean;
  allRevealed: boolean;
  reducedMotion: boolean;
  onLock: () => void;
  ariaLabel: string;
}

/**
 * Single independent vertical mechanical slot-machine reel with
 * smooth acceleration, high-speed vertical rolling, gradual deceleration,
 * and a tiny mechanical overshoot bounce when locking into position.
 */
const SlotReel: React.FC<SlotReelProps> = ({
  items,
  phase,
  duration,
  widthClass,
  isLocked,
  allRevealed,
  reducedMotion,
  onLock,
  ariaLabel,
}) => {
  const finalIndex = items.length - 1;
  const targetY = -finalIndex * ROW_HEIGHT;
  const isActive = phase === 'spinning' || phase === 'revealed';

  return (
    <div
      aria-label={ariaLabel}
      className={`relative ${widthClass} h-[64px] overflow-hidden rounded-lg border transition-all duration-500 ${
        allRevealed
          ? 'border-[#F5DF9F]/85 bg-[#2A0410]/85 shadow-[0_0_22px_rgba(243,220,155,0.34),inset_0_8px_14px_rgba(12,1,5,0.8),inset_0_-8px_14px_rgba(12,1,5,0.8)]'
          : isLocked
            ? 'border-[#E8C984]/75 bg-[#2A0410]/82 shadow-[0_0_14px_rgba(226,197,139,0.22),inset_0_8px_14px_rgba(12,1,5,0.8),inset_0_-8px_14px_rgba(12,1,5,0.8)]'
            : 'border-[#C69A45]/40 bg-[#26040F]/72 shadow-[inset_0_8px_14px_rgba(12,1,5,0.8),inset_0_-8px_14px_rgba(12,1,5,0.8)]'
      }`}
    >
      {/* Cylindrical drum top & bottom shading so digits roll over a curved barrel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-4 z-20 bg-gradient-to-b from-[#1B020A]/92 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-4 z-20 bg-gradient-to-t from-[#1B020A]/92 to-transparent"
      />

      {/* Subtle golden metallic sheen flash when this reel locks */}
      {isLocked && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.75 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#FFF3C8]/30 via-[#E8C984]/15 to-transparent"
        />
      )}

      {/* Vertically Rolling Reel Strip */}
      <motion.div
        initial={{ y: 0 }}
        animate={
          !isActive
            ? { y: 0 }
            : isLocked || allRevealed || reducedMotion
              ? { y: targetY }
              : {
                  y: [0, targetY - 10, targetY + 3, targetY],
                }
        }
        transition={
          !isActive || isLocked || allRevealed
            ? { duration: 0 }
            : reducedMotion
              ? { duration: 0.2 }
              : {
                  duration,
                  times: [0, 0.87, 0.945, 1],
                  ease: [
                    [0.2, 0.04, 0.14, 1], // Rapid acceleration -> fast spin -> smooth deceleration
                    'easeOut', // Mechanical overshoot recovery
                    'easeInOut', // Crisp settle into lock
                  ],
                }
        }
        onAnimationComplete={() => {
          if (phase === 'spinning' && !isLocked) {
            onLock();
          }
        }}
        className="flex flex-col will-change-transform"
      >
        {items.map((value, idx) => {
          const isPlaceholder = idx === 0;
          const isFinal = idx === finalIndex;
          return (
            <div
              key={`${value}-${idx}`}
              style={{ height: ROW_HEIGHT }}
              className={`flex items-center justify-center shrink-0 select-none font-display font-bold tabular-nums whitespace-nowrap px-1 ${
                isPlaceholder
                  ? 'text-[#E8C984]/45 text-lg sm:text-2xl tracking-[0.14em]'
                  : isFinal && allRevealed
                    ? 'text-gold-metallic-light text-[clamp(1.25rem,5.2vw,2.25rem)] tracking-[0.04em] sm:tracking-[0.06em]'
                    : 'text-[#F5DF9F] text-[clamp(1.25rem,5.2vw,2.25rem)] tracking-[0.04em] sm:tracking-[0.06em]'
              }`}
            >
              {value}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
};

export const DateReveal: React.FC = () => {
  const [phase, setPhase] = useState<'idle' | 'spinning' | 'revealed'>('idle');
  const [lockedReels, setLockedReels] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);
  const [burstKey, setBurstKey] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { day, month, year } = weddingConfig.couple.dateParts;

  // Build authentic high-speed rolling sequences ending cleanly on 14, DEC, and 2026
  const dayStrip = useMemo(
    () => [
      '••',
      '02', '09', '17', '24', '05', '11', '28', '03', '19', '26',
      '07', '15', '22', '01', '18', '29', '06', '21', '10', '11',
      '12', '13', day,
    ],
    [day]
  );

  const monthStrip = useMemo(
    () => [
      '•••',
      'JAN', 'APR', 'JUL', 'OCT', 'FEB', 'MAY', 'AUG', 'NOV', 'MAR', 'JUN',
      'SEP', 'JAN', 'APR', 'JUL', 'OCT', 'FEB', 'MAY', 'AUG', 'MAR', 'JUN',
      'AUG', 'SEP', 'OCT', 'NOV', month,
    ],
    [month]
  );

  const yearStrip = useMemo(
    () => [
      '••••',
      '2021', '2024', '2028', '2020', '2025', '2029', '2022', '2027', '2023', '2030',
      '2021', '2025', '2028', '2020', '2024', '2029', '2022', '2027', '2023', '2028',
      '2021', '2023', '2024', '2025', year,
    ],
    [year]
  );

  const handleReelLock = (reelIndex: 0 | 1 | 2) => {
    setLockedReels((prev) => {
      if (prev[reelIndex]) return prev;
      const next: [boolean, boolean, boolean] = [...prev] as [boolean, boolean, boolean];
      next[reelIndex] = true;
      return next;
    });

    // Final third reel locking completes the date reveal & triggers the golden glow + petals
    if (reelIndex === 2) {
      setPhase('revealed');
      setBurstKey((prev) => prev + 1);
    }
  };

  const handleButtonClick = () => {
    if (phase === 'idle') {
      if (prefersReducedMotion) {
        setLockedReels([true, true, true]);
        setPhase('revealed');
        setBurstKey((prev) => prev + 1);
      } else {
        setLockedReels([false, false, false]);
        setPhase('spinning');
      }
      return;
    }

    if (phase === 'revealed') {
      // Trigger another flower-petal shower without restarting the number reels
      setBurstKey((prev) => prev + 1);
    }
  };

  const isRevealed = phase === 'revealed';

  return (
    <section
      id="wedding-date"
      aria-label="Wedding Date Reveal"
      className="relative w-full directions-floral-damask py-20 sm:py-28 px-5 sm:px-8 overflow-hidden border-t border-[#C69A45]/40"
    >
      {/* Subtle 3D WebGL petal celebration shower when final date is revealed */}
      {isRevealed && (
        <RoyalThreeCanvas
          key={burstKey}
          mode="petals-burst"
          petalCount={46}
          className="absolute inset-0 z-10 opacity-90"
        />
      )}

      {/* Symmetrical Ornamental Outer Panel */}
      <div className="relative z-20 max-w-5xl mx-auto">
        <div className="relative rounded-2xl border-2 border-[#C69A45]/75 bg-[#F7EEDC]/75 px-4 py-12 sm:px-10 sm:py-16 shadow-[0_22px_48px_-16px_rgba(58,7,24,0.22),inset_0_0_32px_rgba(198,154,69,0.12)] overflow-hidden">
          <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C69A45]/40" />
          <CornerFiligree position="tl" className="absolute top-2 left-2" />
          <CornerFiligree position="tr" className="absolute top-2 right-2" />
          <CornerFiligree position="bl" className="absolute bottom-2 left-2" />
          <CornerFiligree position="br" className="absolute bottom-2 right-2" />

          {/* Section Heading */}
          <div className="text-center mb-10 sm:mb-12 relative z-20">
            <p className="font-display text-xs tracking-[0.28em] uppercase text-[#8C621F] mb-2">
              Save the Auspicious Day
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-[#5B1025] text-balance">
              THE WEDDING DATE
            </h2>
            <GoldDivider className="mt-3.5" />
          </div>

          {/* Center Composition: 3D Embossed Date Plaque with Casino Slot-Machine Reels */}
          <div className="relative flex flex-col items-center justify-center min-h-[260px] sm:min-h-[300px]">
            <div className="relative z-20 w-full max-w-[500px] perspective-1600">
              {/* Gentle Flower Petals Shower triggered once all 3 reels lock */}
              <AnimatePresence>
                {isRevealed && (
                  <div
                    key={`petals-${burstKey}`}
                    className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-full h-64 overflow-visible z-30"
                    aria-hidden="true"
                  >
                    {CELEBRATION_PETALS.map((petal) => (
                      <motion.span
                        key={petal.id}
                        initial={{
                          x: petal.startX,
                          y: 0,
                          opacity: 0,
                          scale: 0.4,
                          rotate: 0,
                        }}
                        animate={{
                          x: [petal.startX, (petal.startX + petal.endX) * 0.5, petal.endX],
                          y: [0, -34, petal.endY],
                          opacity: [0, 1, 1, 0],
                          scale: [0.5, 1.1, 0.95, 0.7],
                          rotate: petal.rotate,
                        }}
                        transition={{
                          duration: 2.8,
                          delay: petal.delay,
                          repeat: Infinity,
                          repeatDelay: 1.4,
                          ease: 'easeOut',
                        }}
                        style={{
                          position: 'absolute',
                          left: '50%',
                          top: '20%',
                          width: petal.size,
                          height: petal.size * 1.4,
                          backgroundColor: petal.color,
                          borderRadius: '60% 40% 70% 30% / 60% 45% 55% 40%',
                          boxShadow: '0 2px 5px rgba(58, 7, 24, 0.22)',
                        }}
                      />
                    ))}
                  </div>
                )}
              </AnimatePresence>

              {/* Raised 3D Antique-Gold Embossed Date Plaque with Final Golden Glow */}
              <motion.div
                animate={
                  isRevealed
                    ? {
                        boxShadow:
                          '0 0 42px rgba(226, 197, 139, 0.72), 0 0 18px rgba(255, 240, 194, 0.55), 0 24px 42px -12px rgba(48, 8, 20, 0.5), 0 6px 0 #7D5417',
                      }
                    : {
                        boxShadow:
                          '0 24px 42px -12px rgba(48, 8, 20, 0.45), 0 6px 0 #7D5417',
                      }
                }
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-2xl p-1.5 bg-gradient-to-br from-[#F7E3A8] via-[#C69A45] to-[#7B5215] preserve-3d"
              >
                <div className="relative rounded-xl velvet-burgundy damask-pattern px-3.5 py-8 sm:px-7 sm:py-10 text-center overflow-hidden border border-[#F3DC9B]/45">
                  {/* Subtle top metallic highlight */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F5DF9F]/18 to-transparent" />

                  {/* Radiant golden aura blooming behind the complete date once all 3 reels stop */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={
                      isRevealed
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0.82 }
                    }
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 52%, rgba(247, 224, 158, 0.24) 0%, rgba(198, 154, 69, 0.08) 48%, transparent 75%)',
                    }}
                  />

                  {/* Top Caption above Reels */}
                  <div className="relative z-10 min-h-[24px] mb-4 flex items-center justify-center">
                    {isRevealed ? (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.55 }}
                        className="font-display text-[11px] tracking-[0.28em] uppercase text-[#F3DC9B]"
                      >
                        Monday · Khargone
                      </motion.p>
                    ) : phase === 'spinning' ? (
                      <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#F3DC9B]/85">
                        Unveiling the Auspicious Date
                      </p>
                    ) : (
                      <p className="font-editorial italic text-sm sm:text-base text-[#F7EEDC]/90">
                        An auspicious day written in gold
                      </p>
                    )}
                  </div>

                  {/* Three Independent Vertical Mechanical Slot Reels: 14 | DEC | 2026 */}
                  <div
                    role="group"
                    aria-label={
                      isRevealed
                        ? `Wedding Date: ${day} ${month} ${year}`
                        : 'Wedding Date Slot Reels'
                    }
                    className="relative z-10 flex items-center justify-center gap-1.5 sm:gap-3 w-full max-w-[440px] mx-auto"
                  >
                    {/* Reel 1: Day — stops 1st at 14 */}
                    <SlotReel
                      items={dayStrip}
                      phase={phase}
                      duration={1.65}
                      widthClass="flex-[0.82] min-w-0"
                      isLocked={lockedReels[0]}
                      allRevealed={isRevealed}
                      reducedMotion={prefersReducedMotion}
                      onLock={() => handleReelLock(0)}
                      ariaLabel="Day reel"
                    />

                    <span
                      aria-hidden="true"
                      className={`font-display text-lg sm:text-3xl font-light select-none shrink-0 transition-colors duration-500 ${
                        isRevealed ? 'text-[#F5DF9F]' : 'text-[#C69A45]/60'
                      }`}
                    >
                      |
                    </span>

                    {/* Reel 2: Month — stops 2nd at DEC */}
                    <SlotReel
                      items={monthStrip}
                      phase={phase}
                      duration={2.4}
                      widthClass="flex-[1.08] min-w-0"
                      isLocked={lockedReels[1]}
                      allRevealed={isRevealed}
                      reducedMotion={prefersReducedMotion}
                      onLock={() => handleReelLock(1)}
                      ariaLabel="Month reel"
                    />

                    <span
                      aria-hidden="true"
                      className={`font-display text-lg sm:text-3xl font-light select-none shrink-0 transition-colors duration-500 ${
                        isRevealed ? 'text-[#F5DF9F]' : 'text-[#C69A45]/60'
                      }`}
                    >
                      |
                    </span>

                    {/* Reel 3: Year — stops 3rd at 2026 (generous proportional width for zero clipping) */}
                    <SlotReel
                      items={yearStrip}
                      phase={phase}
                      duration={3.15}
                      widthClass="flex-[1.36] min-w-0"
                      isLocked={lockedReels[2]}
                      allRevealed={isRevealed}
                      reducedMotion={prefersReducedMotion}
                      onLock={() => handleReelLock(2)}
                      ariaLabel="Year reel"
                    />
                  </div>

                  {/* Bottom Caption below Reels */}
                  <div className="relative z-10 min-h-[24px] mt-4 flex items-center justify-center">
                    {isRevealed ? (
                      <motion.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="font-editorial italic text-sm text-[#F7EEDC]/92"
                      >
                        {weddingConfig.couple.location}
                      </motion.p>
                    ) : phase === 'spinning' ? (
                      <p className="font-editorial italic text-xs sm:text-sm text-[#E2C58B]/80">
                        Moments away from forever...
                      </p>
                    ) : (
                      <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#E2C58B]/75">
                        Tap below to unveil
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* REVEAL THE DATE / SHOWER PETALS AGAIN Button */}
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={handleButtonClick}
                  disabled={phase === 'spinning'}
                  className="royal-btn-burgundy inline-flex items-center justify-center min-h-[46px] px-8 py-3 rounded-lg font-display text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#F7EEDC] uppercase whitespace-nowrap cursor-pointer disabled:opacity-80 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A45]"
                >
                  {phase === 'spinning'
                    ? 'REVEALING...'
                    : isRevealed
                      ? 'SHOWER PETALS AGAIN'
                      : 'REVEAL THE DATE'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
