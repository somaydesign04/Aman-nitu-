import React, { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingConfig, type GalleryPhoto } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';

export const PhotoGallery: React.FC = () => {
  const photos = weddingConfig.gallery;
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [swingPulse, setSwingPulse] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const goTo = (nextIdx: number, dir: 1 | -1) => {
    const wrapped = (nextIdx + photos.length) % photos.length;
    setDirection(dir);
    setActiveIndex(wrapped);
    setSwingPulse((p) => p + 1);
  };

  const handleNext = () => goTo(activeIndex + 1, 1);
  const handlePrev = () => goTo(activeIndex - 1, -1);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  // Compute relative slot (-1 = left, 0 = center focus, 1 = right)
  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > photos.length / 2) diff -= photos.length;
    if (diff < -photos.length / 2) diff += photos.length;
    return diff;
  };

  return (
    <section
      id="photo-gallery"
      aria-label="Royal Swinging Photo Gallery"
      className="relative w-full directions-floral-damask py-20 sm:py-28 px-4 sm:px-8 overflow-hidden border-t-4 border-[#C69A45]/55"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="font-display text-xs font-semibold tracking-[0.28em] uppercase text-[#5B1025] mb-2">
            Moments in Gold
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-[#5B1025] text-balance">
            ROYAL GALLERY
          </h2>
          <GoldDivider className="mt-3.5" />
          <p className="font-editorial italic text-sm text-[#6B3342] mt-3">
            Swipe or use the arrows to swing through our cherished frames
          </p>
        </motion.div>

        {/* Ornamental Horizontal Antique-Gold Hanging Rod across Gallery */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative flex items-center justify-center px-1 sm:px-3 z-20">
            {/* Left Brass Finial */}
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full gold-rod-3d shrink-0 shadow-md" />
            <div className="w-2 h-6 sm:h-7 rounded-sm bg-gradient-to-b from-[#6B4712] via-[#FFF3C4] to-[#52340B] shrink-0" />
            {/* Main Horizontal Hanging Rod */}
            <div className="flex-1 h-3 sm:h-3.5 gold-rod-3d relative">
              <div className="absolute inset-x-0 top-[22%] h-[1.5px] bg-gradient-to-r from-transparent via-[#FFF9E2]/80 to-transparent" />
            </div>
            {/* Right Brass Finial */}
            <div className="w-2 h-6 sm:h-7 rounded-sm bg-gradient-to-b from-[#6B4712] via-[#FFF3C4] to-[#52340B] shrink-0" />
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full gold-rod-3d shrink-0 shadow-md" />
          </div>

          {/* Hanging 3D Swinging Frames Stage */}
          <div className="relative h-[470px] sm:h-[520px] flex items-start justify-center perspective-1600 -mt-1.5 select-none">
            {photos.map((photo, index) => {
              const offset = getRelativeOffset(index);
              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1;

              // Calculate horizontal spacing cleanly for desktop & mobile
              const xPos = offset * 280;
              const restingRotateZ = offset * -2.6;
              const swingKeyframes = isCenter
                ? [direction * 6.5, -direction * 3.2, direction * 1.3, 0]
                : [restingRotateZ + direction * 4, restingRotateZ];

              return (
                <motion.div
                  key={`${photo.id}-${swingPulse}`}
                  drag={isCenter ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.28}
                  onDragEnd={isCenter ? handleDragEnd : undefined}
                  onClick={() => {
                    if (isCenter) {
                      setLightboxPhoto(photo);
                    } else {
                      goTo(index, offset > 0 ? 1 : -1);
                    }
                  }}
                  initial={{
                    x: xPos,
                    scale: isCenter ? 1 : 0.84,
                    opacity: isVisible ? (isCenter ? 1 : 0.58) : 0,
                    rotateY: offset * -14,
                    rotateZ: restingRotateZ,
                  }}
                  animate={{
                    x: xPos,
                    scale: isCenter ? 1 : 0.84,
                    opacity: isVisible ? (isCenter ? 1 : 0.62) : 0,
                    rotateY: offset * -14,
                    rotateZ: swingKeyframes,
                    zIndex: isCenter ? 30 : isVisible ? 15 : 0,
                  }}
                  transition={{
                    x: { type: 'spring', stiffness: 210, damping: 24 },
                    scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 0.4 },
                    rotateY: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    rotateZ: {
                      duration: isCenter ? 1.35 : 0.85,
                      ease: 'easeOut',
                    },
                  }}
                  style={{
                    transformOrigin: 'top center',
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`absolute top-0 w-[268px] sm:w-[300px] flex flex-col items-center preserve-3d ${
                    isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
                  }`}
                >
                  {/* Brass Ring & Twisted Gold Hanging Silk Cord */}
                  <div className="flex flex-col items-center pointer-events-none">
                    <div className="w-4 h-4 rounded-full border-[2.5px] border-[#C69A45] bg-[#F7EEDC] shadow-[0_2px_4px_rgba(38,12,8,0.35)]" />
                    <svg
                      viewBox="0 0 180 56"
                      className="w-44 h-12 -mt-1 overflow-visible"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M90 2 L24 54 M90 2 L156 54"
                        stroke="#A87B2A"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M90 2 L24 54 M90 2 L156 54"
                        stroke="#F5DF9F"
                        strokeWidth="0.7"
                        strokeDasharray="3 3"
                      />
                    </svg>
                  </div>

                  {/* Physical 3D Sculpted Antique-Gold & Burgundy Photo Frame */}
                  <div className="relative w-full -mt-1.5 rounded-xl p-2.5 bg-gradient-to-br from-[#F4DC9A] via-[#C69A45] to-[#785015] shadow-[0_28px_46px_-14px_rgba(44,10,18,0.52),0_10px_18px_-6px_rgba(44,10,18,0.35),0_4px_0_#6B4510]">
                    {/* Inner Burgundy Velvet Mat Frame */}
                    <div className="relative rounded-lg p-2.5 bg-[#4D0C20] border border-[#F5DF9F]/55 shadow-[inset_0_2px_10px_rgba(16,2,6,0.75)]">
                      {/* Photograph Window with Realistic Glass Reflection */}
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#2D0713] border border-[#D8B56A]/65">
                        {!failedImages[photo.id] ? (
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            draggable={false}
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                            }
                            className="w-full h-full object-cover object-center transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full velvet-burgundy flex flex-col items-center justify-center p-6 text-center">
                            <p className="font-display text-sm tracking-[0.18em] text-[#E8C984] uppercase">
                              {photo.caption}
                            </p>
                          </div>
                        )}

                        {/* Diagonal 3D Glass Specular Reflection Overlay */}
                        <div className="pointer-events-none absolute inset-0 frame-glass-sheen" />
                        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(24,3,10,0.45)]" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Controls (Desktop Arrows + Frame Selectors) */}
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous gallery photograph"
              className="w-11 h-11 rounded-full border border-[#C69A45] bg-[#F7EEDC] text-[#5B1025] shadow-[0_6px_14px_rgba(58,7,24,0.16)] hover:bg-[#5B1025] hover:text-[#F7EEDC] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1025]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5" role="tablist" aria-label="Gallery slides">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View frame ${idx + 1}: ${photo.caption}`}
                  onClick={() => goTo(idx, idx >= activeIndex ? 1 : -1)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1025] ${
                    idx === activeIndex
                      ? 'w-8 bg-[#5B1025] border border-[#C69A45]'
                      : 'w-2.5 bg-[#C69A45]/45 hover:bg-[#C69A45]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next gallery photograph"
              className="w-11 h-11 rounded-full border border-[#C69A45] bg-[#F7EEDC] text-[#5B1025] shadow-[0_6px_14px_rgba(58,7,24,0.16)] hover:bg-[#5B1025] hover:text-[#F7EEDC] transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1025]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox when guest taps center frame */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 bg-[#1B030A]/90 flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-2xl p-2 bg-gradient-to-br from-[#F3DC9B] via-[#C69A45] to-[#7D5517] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close photograph preview"
                className="absolute -top-3 -right-3 z-20 w-10 h-10 rounded-full bg-[#3A0718] border border-[#E8C984] text-[#F7EEDC] flex items-center justify-center shadow-lg hover:bg-[#5B1025] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="rounded-xl overflow-hidden bg-[#2B0612]">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[75vh] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
