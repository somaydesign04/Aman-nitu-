import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Instagram, MapPin, Share2, Check } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';

export const SocialLinks: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: `${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName} — Wedding Invitation`,
      text: `You are cordially invited to the wedding celebrations of ${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName} on ${weddingConfig.couple.weddingDateDisplay} in Khargone.`,
      url: window.location.href,
    };

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User dismissed share sheet; fallback to clipboard below only if needed
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard not permitted in restricted iframe; silently ignore
    }
  };

  const krishnaResort = weddingConfig.venues['krishna-resort'];
  const prahladHomes = weddingConfig.venues['prahlad-homes'];

  return (
    <section
      id="connect-and-venues"
      aria-label="Social Media and Venue Locations"
      className="relative w-full directions-floral-damask py-10 sm:py-14 px-5 sm:px-8 border-t border-[#C69A45]/45 overflow-hidden"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase text-[#5B1025] mb-1">
            Directions &amp; Connections
          </p>
          <h2 className="font-display text-xl sm:text-3xl font-bold tracking-[0.14em] text-[#5B1025] text-balance">
            FIND US &amp; SHARE THE JOY
          </h2>
          <GoldDivider className="mt-2 mb-6" />
        </motion.div>

        {/* Sculpted 3D Metallic Medallion Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-4 sm:gap-6 max-w-md sm:max-w-3xl mx-auto">
          {/* 1. Instagram Medallion */}
          <motion.a
            href={weddingConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, rotateY: 6 }}
            whileTap={{ scale: 0.96 }}
            className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B1025] rounded-xl p-1"
          >
            <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full p-1 bg-gradient-to-br from-[#F7E3A8] via-[#C69A45] to-[#7B5215] shadow-[0_12px_22px_-8px_rgba(58,7,24,0.42),0_3px_0_#7D5417] transition-shadow group-hover:shadow-[0_16px_28px_-8px_rgba(58,7,24,0.55),0_3px_0_#7D5417]">
              <div className="w-full h-full rounded-full velvet-burgundy border border-[#F5DF9F]/60 flex items-center justify-center">
                <Instagram className="w-6 h-6 text-[#F5DF9F] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="leading-tight">
              <p className="font-display text-xs font-bold tracking-[0.15em] uppercase text-[#5B1025]">
                Instagram
              </p>
              <p className="font-editorial italic text-[11px] sm:text-xs text-[#6B3342]">
                Wedding Moments
              </p>
            </div>
          </motion.a>

          {/* 2. Main Reception Venue — Krishna Resort */}
          <motion.a
            href={krishnaResort.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, rotateY: -6 }}
            whileTap={{ scale: 0.96 }}
            className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B1025] rounded-xl p-1"
          >
            <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full p-1 bg-gradient-to-br from-[#F7E3A8] via-[#C69A45] to-[#7B5215] shadow-[0_12px_22px_-8px_rgba(58,7,24,0.42),0_3px_0_#7D5417] transition-shadow group-hover:shadow-[0_16px_28px_-8px_rgba(58,7,24,0.55),0_3px_0_#7D5417]">
              <div className="w-full h-full rounded-full velvet-burgundy border border-[#F5DF9F]/60 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#F5DF9F] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="leading-tight">
              <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#5B1025]">
                {krishnaResort.name}
              </p>
              <p className="font-editorial italic text-[11px] sm:text-xs text-[#6B3342]">
                Ashirwad Samaroh
              </p>
            </div>
          </motion.a>

          {/* 3. Ceremonies Venue — Prahlad Homes */}
          <motion.a
            href={prahladHomes.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -4, rotateY: 6 }}
            whileTap={{ scale: 0.96 }}
            className="group flex flex-col items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B1025] rounded-xl p-1"
          >
            <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full p-1 bg-gradient-to-br from-[#F7E3A8] via-[#C69A45] to-[#7B5215] shadow-[0_12px_22px_-8px_rgba(58,7,24,0.42),0_3px_0_#7D5417] transition-shadow group-hover:shadow-[0_16px_28px_-8px_rgba(58,7,24,0.55),0_3px_0_#7D5417]">
              <div className="w-full h-full rounded-full velvet-burgundy border border-[#F5DF9F]/60 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-[#F5DF9F] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div className="leading-tight">
              <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#5B1025]">
                {prahladHomes.name}
              </p>
              <p className="font-editorial italic text-[11px] sm:text-xs text-[#6B3342]">
                Wedding Ceremonies
              </p>
            </div>
          </motion.a>

          {/* 4. Share Invitation Medallion */}
          <motion.button
            type="button"
            onClick={handleShare}
            whileHover={{ y: -4, rotateY: -6 }}
            whileTap={{ scale: 0.96 }}
            className="group flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B1025] rounded-xl p-1"
          >
            <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full p-1 bg-gradient-to-br from-[#F7E3A8] via-[#C69A45] to-[#7B5215] shadow-[0_12px_22px_-8px_rgba(58,7,24,0.42),0_3px_0_#7D5417] transition-shadow group-hover:shadow-[0_16px_28px_-8px_rgba(58,7,24,0.55),0_3px_0_#7D5417]">
              <div className="w-full h-full rounded-full velvet-burgundy border border-[#F5DF9F]/60 flex items-center justify-center">
                {copied ? (
                  <Check className="w-6 h-6 text-[#F5DF9F]" />
                ) : (
                  <Share2 className="w-6 h-6 text-[#F5DF9F] group-hover:scale-110 transition-transform" />
                )}
              </div>
            </div>
            <div className="leading-tight">
              <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#5B1025]">
                {copied ? 'Link Copied' : 'Share Invite'}
              </p>
              <p className="font-editorial italic text-[11px] sm:text-xs text-[#6B3342]">
                {copied ? 'Ready to Send' : 'Invite Loved Ones'}
              </p>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
