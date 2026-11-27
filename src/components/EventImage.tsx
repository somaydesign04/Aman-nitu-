import React, { useState } from 'react';
import { motion } from 'motion/react';

interface EventImageProps {
  src: string;
  alt: string;
  eventName: string;
  eventNumber: string;
}

/**
 * 4:3 Ultra-Realistic 3D Framed Function Photograph Component.
 * Occupies ~60-65% of the visual area of each luxury wedding event card,
 * with sculpted antique-gold & burgundy bevel framing and graceful fallback.
 */
export const EventImage: React.FC<EventImageProps> = ({
  src,
  alt,
  eventName,
  eventNumber,
}) => {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative w-full p-2 rounded-t-[20px] rounded-b-lg bg-gradient-to-br from-[#F3DC9B] via-[#C69A45] to-[#7B5215] shadow-[0_14px_26px_-10px_rgba(44,8,18,0.55),inset_0_1px_1px_rgba(255,250,232,0.85)]">
      {/* Inner recessed burgundy velvet mat */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-[14px] rounded-b-[4px] bg-[#2D0713] border border-[#5B1025]/80">
        {!hasError ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 velvet-burgundy flex items-center justify-center">
                <span className="font-display text-xs tracking-[0.22em] text-[#E8C984]/70 uppercase">
                  {eventName}
                </span>
              </div>
            )}
            <motion.img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onLoad={() => setLoaded(true)}
              onError={() => setHasError(true)}
              initial={{ scale: 1.06, opacity: 0.75 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center group-hover:scale-[1.035] transition-transform duration-700 ease-out"
            />
          </>
        ) : (
          <div className="w-full h-full velvet-burgundy damask-pattern flex flex-col items-center justify-center px-6 text-center">
            <span className="font-display text-xs tracking-[0.26em] text-[#E8C984]/80 uppercase mb-1.5">
              Ceremony {eventNumber}
            </span>
            <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#F7EEDC] uppercase">
              {eventName}
            </span>
          </div>
        )}

        {/* Subtle 3D glass & vignette depth inside frame */}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(26,4,10,0.42)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#24040E]/45 to-transparent" />
      </div>
    </div>
  );
};
