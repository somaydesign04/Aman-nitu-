import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';
import { RoyalHangingScroll } from './RoyalHangingScroll';

export const BestCompliments: React.FC = () => {
  return (
    <section
      id="best-compliments"
      aria-label="With Best Compliments From"
      className="relative w-full directions-floral-damask pt-20 sm:pt-26 pb-10 sm:pb-14 px-5 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-2xl mx-auto">
        <RoyalHangingScroll maxWidthClass="max-w-2xl">
          <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#F0D38C] mb-2.5">
            Warm Regards &amp; Blessings
          </p>

          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.15em] text-gold-metallic-light text-balance">
            {weddingConfig.compliments.heading}
          </h2>

          <GoldDivider variant="light" className="my-5" />

          <div className="space-y-3 py-1">
            <p className="font-display text-lg sm:text-2xl font-bold tracking-[0.12em] text-[#FBF2DA] text-balance">
              {weddingConfig.compliments.primaryLine}
            </p>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#E8C984] leading-none">
              &amp;
            </p>
            <p className="font-display text-lg sm:text-2xl font-bold tracking-[0.12em] text-[#FBF2DA] text-balance">
              {weddingConfig.compliments.secondaryLine}
            </p>
          </div>
        </RoyalHangingScroll>
      </div>
    </section>
  );
};
