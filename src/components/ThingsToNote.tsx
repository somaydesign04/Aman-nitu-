import React from 'react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';
import { RoyalHangingScroll } from './RoyalHangingScroll';

export const ThingsToNote: React.FC = () => {
  return (
    <section
      id="things-to-note"
      aria-label="A Note to Our Dear Guests"
      className="relative w-full directions-floral-damask pt-10 sm:pt-14 pb-20 sm:pb-26 px-5 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-2xl mx-auto">
        <RoyalHangingScroll maxWidthClass="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[0.15em] text-gold-metallic-light text-balance">
            {weddingConfig.guestNotesHeading}
          </h2>

          <GoldDivider variant="light" className="my-6" />

          <div className="space-y-7 max-w-lg mx-auto text-center">
            {weddingConfig.guestNotes.map((note) => (
              <div key={note.title} className="space-y-2">
                <h3 className="font-display text-base sm:text-lg font-semibold tracking-[0.1em] text-[#F0D38C] text-balance">
                  {note.title}
                </h3>
                <p className="font-editorial text-sm sm:text-base text-[#FBF2DA]/95 leading-relaxed">
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        </RoyalHangingScroll>
      </div>
    </section>
  );
};
