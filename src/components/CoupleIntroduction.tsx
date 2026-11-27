import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';
import { RoyalThreeCanvas } from './RoyalThreeCanvas';

interface CoupleIntroductionProps {
  isRevealed: boolean;
}

export const CoupleIntroduction: React.FC<CoupleIntroductionProps> = ({
  isRevealed,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Cinematic 3D camera push-in & vertical parallax as visitor scrolls
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.18]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="couple-intro"
      aria-label="Royal Couple Introduction"
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#2B0612]"
    >
      {/* 3D Royal Palace Garden Background with cinematic camera depth */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {!imgError ? (
          <img
            src={weddingConfig.scenes.palaceGardenHero}
            alt="Royal Indian palace garden at golden hour sunset with Mughal arches and reflecting water pool"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center animate-royal-pan"
          />
        ) : (
          <div className="w-full h-full velvet-burgundy damask-pattern" />
        )}
      </motion.div>

      {/* Warm golden sunset & burgundy atmospheric contrast scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(42, 6, 17, 0.62) 0%, rgba(42, 6, 17, 0.32) 38%, rgba(42, 6, 17, 0.56) 72%, rgba(42, 6, 17, 0.88) 100%)',
        }}
      />

      {/* Sculpted Ornamental Mughal Arch Silhouette Overlay */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 z-10 rounded-t-[180px] sm:rounded-t-[260px] border border-[#E8C984]/40 shadow-[inset_0_0_60px_rgba(32,4,12,0.55)]" />

      {/* Live Three.js 3D Floating Petals & Golden Light Dust */}
      {isRevealed && (
        <RoyalThreeCanvas
          mode="palace"
          petalCount={36}
          className="absolute inset-0 z-15 opacity-85"
        />
      )}

      {/* Centered Royal Couple Typography */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-20 max-w-2xl mx-auto px-6 py-24 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-devanagari text-sm sm:text-base text-[#F5DF9F] tracking-widest mb-4 drop-shadow-[0_2px_6px_rgba(20,2,8,0.85)]"
        >
          {weddingConfig.couple.sanskritInvocation}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial italic text-base sm:text-xl text-[#F7EEDC] tracking-wide mb-6 drop-shadow-[0_2px_10px_rgba(20,2,8,0.8)]"
        >
          {weddingConfig.couple.togetherLine}
        </motion.p>

        {/* Grand Couple Names Stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.92, y: 24 }
          }
          transition={{ delay: 0.42, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6"
        >
          <h1 className="font-display font-bold tracking-[0.18em] leading-[1.12] text-gold-metallic-light text-[clamp(3rem,9.5vw,5.75rem)]">
            {weddingConfig.couple.groomFirstName.toUpperCase()}
          </h1>

          <div className="my-2 sm:my-3 flex items-center justify-center gap-4">
            <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#E8C984]" />
            <span className="font-editorial italic text-3xl sm:text-5xl text-[#F7EEDC] drop-shadow-[0_4px_12px_rgba(20,2,8,0.85)]">
              &amp;
            </span>
            <span className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#E8C984]" />
          </div>

          <p className="font-display font-bold tracking-[0.18em] leading-[1.12] text-gold-metallic-light text-[clamp(3rem,9.5vw,5.75rem)]">
            {weddingConfig.couple.brideFirstName.toUpperCase()}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.65, duration: 0.85 }}
        >
          <GoldDivider variant="light" className="mb-5" />
          <p className="font-display text-xs sm:text-sm tracking-[0.26em] uppercase text-[#F7EEDC] drop-shadow-[0_2px_8px_rgba(20,2,8,0.85)]">
            {weddingConfig.couple.weddingDateDisplay}
            <span className="mx-3 text-[#E8C984]" aria-hidden="true">
              ·
            </span>
            Khargone, Madhya Pradesh
          </p>
        </motion.div>
      </motion.div>

      {/* Graceful Scroll Down Affordance */}
      <motion.a
        href="#family-scrolls"
        aria-label="Scroll to Family Scrolls"
        initial={{ opacity: 0 }}
        animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[#F7EEDC]/90 hover:text-[#FFF3CC] transition-colors focus-visible:outline-2 focus-visible:outline-[#E8C984] rounded-md px-3 py-1"
      >
        <span className="font-display text-[10px] tracking-[0.28em] uppercase">
          Scroll to Explore
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-[#E8C984]" />
        </motion.span>
      </motion.a>
    </section>
  );
};
