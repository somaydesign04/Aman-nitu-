import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Phone } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';
import { RoyalThreeCanvas } from './RoyalThreeCanvas';

export const ClosingInvitation: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14]);

  return (
    <section
      ref={sectionRef}
      id="closing-invitation"
      aria-label="Your Presence Means the World to Us"
      className="relative w-full min-h-[82vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#260510] border-t-4 border-[#C69A45]/75"
    >
      {/* Full-Bleed Royal Sunset Palace & Reflecting Water Pool */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {!imgError ? (
          <img
            src={weddingConfig.scenes.sunsetClosingPalace}
            alt="Grand royal Indian palace archway and reflecting water pool bathed in warm golden sunset light"
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center animate-royal-pan"
          />
        ) : (
          <div className="w-full h-full velvet-burgundy damask-pattern" />
        )}
      </motion.div>

      {/* Warm Golden Amber & Deep Wine Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(42, 6, 17, 0.72) 0%, rgba(42, 6, 17, 0.36) 44%, rgba(42, 6, 17, 0.76) 100%)',
        }}
      />

      {/* Ambient 3D Sunset Embers & Floating Rose Petals */}
      <RoyalThreeCanvas
        mode="sunset"
        petalCount={28}
        className="absolute inset-0 z-15 opacity-85"
      />

      {/* Sculpted Ornamental Frame */}
      <div className="pointer-events-none absolute inset-4 sm:inset-8 z-15 rounded-2xl border border-[#E8C984]/40" />

      {/* Centered Emotional Closing Message */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 max-w-2xl mx-auto px-6 py-20 text-center"
      >
        <div className="px-7 py-10 sm:px-12 sm:py-14 rounded-2xl bg-[#2B0613]/68 border border-[#E8C984]/45 shadow-[0_28px_64px_rgba(16,2,6,0.68)]">
          <p className="font-display text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#F3DC9B] mb-3.5">
            {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
          </p>

          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-gold-metallic-light leading-tight text-balance mb-5">
            {weddingConfig.copy.closingHeading}
          </h2>

          <GoldDivider variant="light" className="mb-6" />

          <p className="font-editorial text-sm sm:text-lg text-[#F7EEDC] leading-relaxed max-w-xl mx-auto">
            {weddingConfig.copy.closingMessage}
          </p>

          <p className="font-display text-xs tracking-[0.26em] uppercase text-[#E8C984] mt-7">
            {weddingConfig.couple.weddingDateDisplay}
            <span className="mx-2.5" aria-hidden="true">
              ·
            </span>
            Khargone
          </p>

          {/* Premium SomayDesign Brand Signature */}
          <div className="mt-8 flex flex-col items-center">
            {/* Thin Ornamental Gold Divider */}
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-2.5 w-full max-w-[220px] mb-6"
            >
              <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E2C58B]/75 to-[#F5DF9F]" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#F5DF9F] shadow-[0_0_8px_rgba(245,223,159,0.75)]" />
              <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E2C58B]/75 to-[#F5DF9F]" />
            </div>

            {/* Exact SM Monogram from Uploaded Logo */}
            <img
              src={weddingConfig.brandSignature.monogramSrc}
              alt="Somay Design Monogram"
              className="h-14 sm:h-16 w-auto object-contain mb-3 drop-shadow-[0_0_12px_rgba(245,223,159,0.38)]"
            />

            {/* SOMAY DESIGN Uppercase Serif Title */}
            <p className="font-display text-sm sm:text-base font-semibold tracking-[0.26em] uppercase text-gold-metallic-light drop-shadow-[0_1px_6px_rgba(18,2,8,0.85)]">
              {weddingConfig.brandSignature.name}
            </p>

            {/* Contact Number with Subtle Circular Phone Icon */}
            <a
              href={weddingConfig.brandSignature.phoneHref}
              className="mt-2 inline-flex items-center gap-2 font-editorial text-xs sm:text-sm tracking-[0.16em] text-[#F1D696] hover:text-[#FFF3CC] transition-colors [text-shadow:0_1px_4px_rgba(18,2,8,0.85)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C984] rounded"
            >
              <span className="w-5 h-5 rounded-full border border-[#E8C984]/80 flex items-center justify-center shrink-0">
                <Phone className="w-2.5 h-2.5 text-[#F5DF9F]" strokeWidth={2.2} />
              </span>
              <span>{weddingConfig.brandSignature.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
