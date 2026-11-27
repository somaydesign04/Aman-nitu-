import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';

export const RoyalVenueScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.04, 1.12, 1.06]);

  return (
    <section
      ref={sectionRef}
      id="wedding-celebration"
      aria-label="The Wedding Celebration Royal Scene"
      className="relative w-full min-h-[78vh] sm:min-h-[86vh] flex items-center justify-center overflow-hidden bg-[#260510]"
    >
      {/* Full-Width Immersive 3D Palace Courtyard & Decorated Wedding Mandap */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {!imgError ? (
          <img
            src={weddingConfig.scenes.weddingCelebrationMandap}
            alt="Magnificent Indian royal palace courtyard with illuminated floral wedding mandap reflected in marble water pool"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full velvet-burgundy damask-pattern" />
        )}
      </motion.div>

      {/* Warm Cinematic Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(42, 6, 17, 0.72) 0%, rgba(42, 6, 17, 0.34) 40%, rgba(42, 6, 17, 0.42) 65%, rgba(42, 6, 17, 0.8) 100%)',
        }}
      />

      {/* Sculpted Ornamental Frame Borders */}
      <div className="pointer-events-none absolute inset-x-4 inset-y-6 sm:inset-x-10 sm:inset-y-8 z-10 border border-[#E8C984]/40 rounded-2xl" />

      {/* Centered Editorial Copy */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-2xl mx-auto px-7 py-16 text-center"
      >
        <div className="inline-block px-7 py-9 sm:px-12 sm:py-12 rounded-2xl bg-[#2B0613]/68 border border-[#E8C984]/45 shadow-[0_24px_60px_rgba(16,2,6,0.65)]">
          <p className="font-display text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#F3DC9B] mb-3">
            A Royal Affair in Khargone
          </p>

          <h2 className="font-display text-2xl sm:text-4xl md:text-[2.6rem] font-bold tracking-[0.15em] text-gold-metallic-light leading-tight text-balance mb-4">
            {weddingConfig.copy.celebrationHeading}
          </h2>

          <GoldDivider variant="light" className="mb-5" />

          <p className="font-editorial italic text-base sm:text-xl text-[#F7EEDC] leading-relaxed max-w-lg mx-auto">
            &ldquo;{weddingConfig.copy.celebrationQuote}&rdquo;
          </p>
        </div>
      </motion.div>
    </section>
  );
};
