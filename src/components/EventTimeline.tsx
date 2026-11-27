import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { EventCard } from './EventCard';
import { GoldDivider } from './RoyalOrnaments';

export const EventTimeline: React.FC = () => {
  const events = weddingConfig.events;

  return (
    <section
      id="wedding-functions"
      aria-label="Wedding Functions Schedule"
      className="relative w-full velvet-burgundy damask-pattern py-22 sm:py-28 px-4 sm:px-8 overflow-hidden border-y-4 border-[#C69A45]/75"
    >
      {/* Subtle Top & Bottom Warm Gold Ambient Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(226, 197, 139, 0.16) 0%, transparent 45%), radial-gradient(ellipse at 50% 100%, rgba(226, 197, 139, 0.14) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-18"
        >
          <p className="font-display text-xs tracking-[0.3em] uppercase text-[#F3DC9B] mb-2.5">
            10 – 14 December 2026 · Khargone
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[0.14em] text-gold-metallic-light text-balance mb-3">
            WEDDING FUNCTIONS
          </h2>
          <GoldDivider variant="light" className="my-4" />
          <p className="font-editorial italic text-sm sm:text-base text-[#F7EEDC]/90 max-w-xl mx-auto leading-relaxed">
            Five auspicious days of sacred rituals, family warmth, music, and royal celebrations.
          </p>
        </motion.div>

        {/* Responsive Balanced Grid of All 11 Individual Wedding Function Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 items-stretch">
          {events.map((event, idx) => {
            // Center the grand 11th closing ceremony (Ashirwad Samaroh) cleanly on lg 3-col layout
            const isGrandFinale = idx === events.length - 1;
            return (
              <div
                key={event.id}
                className={
                  isGrandFinale
                    ? 'md:col-span-2 lg:col-span-1 lg:col-start-2'
                    : ''
                }
              >
                <EventCard event={event} index={idx} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
