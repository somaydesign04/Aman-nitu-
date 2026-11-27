import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerFiligree, GoldDivider, RoyalFloralAccent } from './RoyalOrnaments';
import { RoyalThreeCanvas } from './RoyalThreeCanvas';

interface OpeningInvitationProps {
  isOpen: boolean;
  onStartMusic?: () => void;
  onOpen: () => void;
}

export const OpeningInvitation: React.FC<OpeningInvitationProps> = ({
  isOpen,
  onStartMusic,
  onOpen,
}) => {
  const [isUnfolding, setIsUnfolding] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [ganeshError, setGaneshError] = useState(false);

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isUnfolding) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 7,
      ry: x * 8,
    });
  };

  const handleCardPointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handleTapToOpen = () => {
    if (isUnfolding) return;
    setIsUnfolding(true);
    // Start music synchronously inside direct user tap gesture for reliable mobile/desktop playback
    onStartMusic?.();
    // Complete transition after the 3D double-leaf royal card unfolds
    window.setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.section
          key="opening-invitation"
          aria-label="Royal Wedding Invitation Cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden velvet-burgundy damask-pattern px-4 py-5 sm:px-6"
        >
          {/* Ambient radial golden spotlight behind card */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(226, 197, 139, 0.22) 0%, rgba(91, 16, 37, 0.1) 42%, rgba(28, 3, 10, 0.78) 100%)',
            }}
          />

          {/* Genuine Three.js 3D floating petals & antique gold motes */}
          <RoyalThreeCanvas
            mode={isUnfolding ? 'petals-burst' : 'opening'}
            petalCount={44}
            className="absolute inset-0 z-0 opacity-85"
          />

          {/* Symmetrical Royal Floral Ornaments Left & Right */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: isUnfolding ? 0 : 0.92, x: isUnfolding ? -60 : 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-24 sm:w-40 md:w-52 lg:w-64 z-10"
          >
            <RoyalFloralAccent side="left" className="w-full h-auto drop-shadow-[0_12px_24px_rgba(20,2,8,0.6)]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: isUnfolding ? 0 : 0.92, x: isUnfolding ? 60 : 0 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-24 sm:w-40 md:w-52 lg:w-64 z-10"
          >
            <RoyalFloralAccent side="right" className="w-full h-auto drop-shadow-[0_12px_24px_rgba(20,2,8,0.6)]" />
          </motion.div>

          {/* Warm Palace Glow revealed as the 3D card unfolds */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{
              opacity: isUnfolding ? 1 : 0,
              scale: isUnfolding ? 1.45 : 0.75,
            }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255, 240, 200, 0.92) 0%, rgba(226, 185, 108, 0.55) 38%, rgba(91, 16, 37, 0) 72%)',
            }}
          />

          {/* 3D Perspective Stage for the Physical Royal Invitation Card */}
          <div className="relative z-20 w-full max-w-[440px] sm:max-w-[490px] perspective-1600">
            {/* Unfolding 3D Royal Bi-Fold Doors Overlay when tapped */}
            {isUnfolding && (
              <div className="pointer-events-none absolute inset-0 z-30 flex preserve-3d">
                {/* Left Door Leaf */}
                <motion.div
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: -115, opacity: 0.1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left center' }}
                  className="w-1/2 h-full parchment-surface border-y-2 border-l-2 border-[#C69A45] rounded-l-2xl shadow-[inset_-14px_0_24px_rgba(58,7,24,0.22)]"
                />
                {/* Right Door Leaf */}
                <motion.div
                  initial={{ rotateY: 0, opacity: 1 }}
                  animate={{ rotateY: 115, opacity: 0.1 }}
                  transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'right center' }}
                  className="w-1/2 h-full parchment-surface border-y-2 border-r-2 border-[#C69A45] rounded-r-2xl shadow-[inset_14px_0_24px_rgba(58,7,24,0.22)]"
                />
              </div>
            )}

            {/* Main 3D Physical Ivory Invitation Card */}
            <motion.div
              onMouseMove={handleCardPointerMove}
              onMouseLeave={handleCardPointerLeave}
              initial={{ opacity: 0, y: 34, rotateX: 12, scale: 0.94 }}
              animate={
                isUnfolding
                  ? {
                      opacity: 0,
                      scale: 1.18,
                      rotateX: -14,
                      z: 140,
                      transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                    }
                  : {
                      opacity: 1,
                      y: 0,
                      rotateX: tilt.rx,
                      rotateY: tilt.ry,
                      scale: 1,
                      transition: {
                        opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        y: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        rotateX: { type: 'spring', stiffness: 160, damping: 20 },
                        rotateY: { type: 'spring', stiffness: 160, damping: 20 },
                      },
                    }
              }
              className="relative parchment-surface rounded-2xl p-3 sm:p-4 royal-card-3d preserve-3d"
            >
              {/* Raised Embossed Outer Antique-Gold Border Frame */}
              <div className="relative rounded-xl border-2 border-[#C69A45]/85 p-5 sm:p-7 text-center overflow-hidden">
                {/* Inner fine hairline gold frame */}
                <div className="pointer-events-none absolute inset-2 rounded-lg border border-[#C69A45]/45" />

                {/* 4 Sculpted Mughal Corner Filigree Ornaments */}
                <CornerFiligree position="tl" className="absolute top-1.5 left-1.5" />
                <CornerFiligree position="tr" className="absolute top-1.5 right-1.5" />
                <CornerFiligree position="bl" className="absolute bottom-1.5 left-1.5" />
                <CornerFiligree position="br" className="absolute bottom-1.5 right-1.5" />

                {/* Top 3D Embossed Ganesh Medallion */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="relative mx-auto mb-3 w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-br from-[#F3DC9B] via-[#C69A45] to-[#7D5517] shadow-[0_10px_22px_rgba(58,7,24,0.28)]"
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#F7EEDC] border border-[#FFF5D6]/80 flex items-center justify-center">
                    {!ganeshError ? (
                      <img
                        src={weddingConfig.scenes.ganeshEmblem}
                        alt="Lord Ganesha Royal Gold Emblem"
                        referrerPolicy="no-referrer"
                        onError={() => setGaneshError(true)}
                        className="w-full h-full object-cover scale-115"
                      />
                    ) : (
                      <span className="font-devanagari text-2xl text-[#8C621F]">श्री</span>
                    )}
                  </div>
                </motion.div>

                {/* Sanskrit Invocation */}
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38, duration: 0.65 }}
                  className="font-devanagari text-sm sm:text-base font-semibold tracking-wider text-[#6D142C] mb-2"
                >
                  {weddingConfig.couple.sanskritInvocation}
                </motion.p>

                <GoldDivider className="mb-3" />

                {/* Main Cordial Invitation Text */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.48, duration: 0.65 }}
                  className="font-editorial text-xs sm:text-sm leading-relaxed text-[#4E1A27] max-w-[310px] mx-auto mb-3.5"
                >
                  {weddingConfig.couple.openingLead}
                </motion.p>

                {/* Prominent Couple Names */}
                <motion.h1
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.58, duration: 0.75 }}
                  className="font-display text-3xl sm:text-4xl font-bold tracking-[0.14em] text-[#5B1025] leading-tight mb-2"
                >
                  <span>{weddingConfig.couple.groomFirstName.toUpperCase()}</span>
                  <span className="block sm:inline font-editorial italic font-normal text-gold-metallic text-2xl sm:text-3xl mx-2 my-0.5 sm:my-0">
                    &amp;
                  </span>
                  <span>{weddingConfig.couple.brideFirstName.toUpperCase()}</span>
                </motion.h1>

                {/* Wedding Date Line */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.68, duration: 0.65 }}
                  className="font-display text-xs tracking-[0.22em] text-[#8C621F] uppercase mb-3"
                >
                  {weddingConfig.couple.weddingDateDisplay}
                </motion.p>

                {/* Short Elegant Invitation Message */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.76, duration: 0.65 }}
                  className="font-editorial italic text-xs sm:text-[13px] text-[#5B2231]/90 max-w-[290px] mx-auto mb-6 leading-relaxed"
                >
                  {weddingConfig.couple.openingSubtitle}
                </motion.p>

                {/* Burgundy Embossed TAP TO OPEN Button */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85, duration: 0.65 }}
                >
                  <button
                    type="button"
                    onClick={handleTapToOpen}
                    disabled={isUnfolding}
                    className="royal-btn-burgundy inline-flex items-center justify-center min-h-[46px] px-8 py-3 rounded-lg font-display text-xs sm:text-sm font-semibold tracking-[0.24em] text-[#F7EEDC] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A45]"
                  >
                    {isUnfolding ? 'OPENING...' : 'TAP TO OPEN'}
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};
