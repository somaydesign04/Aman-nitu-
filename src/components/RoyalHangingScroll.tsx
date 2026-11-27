import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { CornerFiligree, PinkLotusOrnament, ScrollRod3D } from './RoyalOrnaments';

interface RoyalHangingScrollProps {
  children: React.ReactNode;
  maxWidthClass?: string;
  showBottomLotus?: boolean;
}

/**
 * Unified Royal Burgundy (#57001F) & Antique-Gold Physical Hanging Scroll.
 *
 * Shared globally by every scroll-style section across the website:
 * - Thick burgundy cylindrical top & bottom rollers with antique-gold metallic end caps.
 * - Deep royal burgundy (#57001F) textured interior with repeating traditional gold floral motifs.
 * - Thin vertical antique-gold ornamental borders & Mughal corner filigrees.
 * - Symmetrical pink lotus floral artwork near the bottom edge.
 * - Physically synchronized scroll unrolling in both directions (zero gap, zero squashing).
 */
export const RoyalHangingScroll: React.FC<RoyalHangingScrollProps> = ({
  children,
  maxWidthClass = 'max-w-[400px]',
  showBottomLotus = true,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [containerHeight, setContainerHeight] = useState<number>(420);
  const sheetHeightMv = useMotionValue<number>(420);
  const prefersReducedMotion = useReducedMotion();

  // Track exact natural unrolled parchment height reactively
  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;

    const updateHeight = () => {
      const measured = Math.ceil(el.getBoundingClientRect().height);
      if (measured > 40) {
        sheetHeightMv.set(measured);
        setContainerHeight(measured);
      }
    };

    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [sheetHeightMv]);

  // Bidirectional scroll progress as the scroll enters and settles into reading view
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start 90%', 'center 52%'],
  });

  // Weighted physical spring for silky, continuous rolling in both directions
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.45,
    restDelta: 0.001,
  });

  // Rolled-up visible collar snugly tucked between upper & bottom rollers
  const minRolledPx = 22;
  // Curl shading lip (20px minus -2px overlap = 18px) + 3px roller seat overlap = zero gap
  const curlLipHeight = 18;
  const rodSeatOverlap = 3;

  const visibleHeight = useTransform(
    [smoothProgress, sheetHeightMv],
    ([p, h]: number[]) => {
      if (prefersReducedMotion) return h;
      const clamped = Math.max(0, Math.min(1, p));
      return minRolledPx + clamped * Math.max(h - minRolledPx, 0);
    }
  );

  const clipPath = useTransform(
    [visibleHeight, sheetHeightMv],
    ([vh, h]: number[]) => {
      const insetBottom = Math.max(h - vh, 0);
      return `inset(0px 0px ${insetBottom.toFixed(1)}px 0px)`;
    }
  );

  // Pixel-locked Y coordinate for the traveling bottom roller & burgundy curl lip
  const bottomRodY = useTransform(visibleHeight, (vh: number) =>
    Math.max(vh - curlLipHeight - rodSeatOverlap, 1)
  );

  // Synchronized soft wall shadow behind the unrolling burgundy parchment
  const shadowScaleY = useTransform(
    [visibleHeight, sheetHeightMv],
    ([vh, h]: number[]) => (h > 0 ? Math.max(vh / h, 0.06) : 1)
  );

  const curlShadowOpacity = useTransform(
    smoothProgress,
    [0, 0.25, 0.9, 1],
    [0.95, 0.84, 0.72, 0.58]
  );
  const topSpoolOpacity = useTransform(smoothProgress, [0, 1], [0.85, 0.48]);

  return (
    <div ref={outerRef} className={`relative w-full ${maxWidthClass} mx-auto`}>
      <div className="relative flex flex-col items-center">
        {/* 1. FIXED UPPER THICK BURGUNDY & ANTIQUE-GOLD CYLINDRICAL ROLLER */}
        <ScrollRod3D position="top" variant="burgundy-gold" showCord />

        {/* 2. PARCHMENT STAGE (Fixed outer height prevents scroll-jump feedback loops) */}
        <div
          className="relative w-full flex justify-center -mt-[4px]"
          style={{ height: containerHeight + 36 }}
        >
          {/* Synchronized Soft 3D Wall Contact Shadow */}
          <motion.div
            aria-hidden="true"
            style={{
              height: containerHeight,
              scaleY: shadowScaleY,
              transformOrigin: 'top center',
            }}
            className="pointer-events-none absolute top-0 w-[90%] rounded-b-md bg-[#22000B]/34 blur-[16px] will-change-transform"
          />

          {/* Single Continuous Royal Burgundy (#57001F) Parchment Sheet */}
          <motion.div
            ref={sheetRef}
            style={{ clipPath }}
            className="relative w-[92%] self-start overflow-hidden will-change-[clip-path] royal-scroll-burgundy border-x-[2.5px] border-[#D4A94E]/85 shadow-[inset_16px_0_26px_-12px_rgba(16,0,6,0.78),inset_-16px_0_26px_-12px_rgba(16,0,6,0.78)]"
          >
            {/* Cylindrical Contact Shadow under the Fixed Upper Roller */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: topSpoolOpacity }}
              className="pointer-events-none absolute inset-x-0 top-0 h-9 z-20 bg-gradient-to-b from-[#170008]/90 via-[#170008]/38 to-transparent"
            />

            {/* Thin Vertical Antique-Gold Ornamental Side Lines & Repeating Floral Trim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 left-2.5 w-[1px] bg-gradient-to-b from-transparent via-[#E8C984]/65 to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 right-2.5 w-[1px] bg-gradient-to-b from-transparent via-[#E8C984]/65 to-transparent z-10"
            />

            {/* Inner Antique-Gold Framed Royal Composition */}
            <div className="relative m-3.5 sm:m-4 border border-[#E2C58B]/65 rounded-sm px-5 pt-9 pb-7 sm:px-8 sm:pt-11 sm:pb-8 text-center">
              {/* Fine secondary hairline gold frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-[#C69A45]/32 rounded-[2px]"
              />

              {/* Symmetrical Antique-Gold Corner Filigrees */}
              <CornerFiligree
                position="tl"
                color="#E8C984"
                className="absolute top-1 left-1 w-9 h-9 sm:w-10 sm:h-10"
              />
              <CornerFiligree
                position="tr"
                color="#E8C984"
                className="absolute top-1 right-1 w-9 h-9 sm:w-10 sm:h-10"
              />
              <CornerFiligree
                position="bl"
                color="#E8C984"
                className="absolute bottom-1 left-1 w-9 h-9 sm:w-10 sm:h-10"
              />
              <CornerFiligree
                position="br"
                color="#E8C984"
                className="absolute bottom-1 right-1 w-9 h-9 sm:w-10 sm:h-10"
              />

              {/* Scroll Content */}
              <div className="relative z-10">{children}</div>

              {/* Symmetrical Pink Lotus Floral Artwork near Bottom */}
              {showBottomLotus && <PinkLotusOrnament className="mt-6 -mb-1" />}
            </div>

            {/* Subtle Bottom Edge Depth Shading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-7 z-20 bg-gradient-to-t from-[#190009]/78 to-transparent"
            />
          </motion.div>

          {/* 3. TRAVELING BOTTOM BURGUNDY & GOLD ROLLER + PAPER CURL LIP */}
          <motion.div
            style={{ y: bottomRodY }}
            className="absolute top-0 inset-x-0 z-30 flex flex-col items-center will-change-transform"
          >
            {/* Curved Burgundy Rolling-Edge Shading directly above Bottom Cylinder */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: curlShadowOpacity }}
              className="pointer-events-none w-[92%] h-5 -mb-[2px] border-x-[2.5px] border-[#D4A94E]/70 bg-gradient-to-b from-transparent via-[#380014]/78 to-[#190008]/94"
            />

            {/* Bottom Thick Burgundy Cylindrical Roller with Antique-Gold End Caps */}
            <ScrollRod3D position="bottom" variant="burgundy-gold" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
