import React, { useEffect, useState } from 'react';
import { OpeningInvitation } from './components/OpeningInvitation';
import { CoupleIntroduction } from './components/CoupleIntroduction';
import { FamilyScroll } from './components/FamilyScroll';
import { DateReveal } from './components/DateReveal';
import { RoyalVenueScene } from './components/RoyalVenueScene';
import { PhotoGallery } from './components/PhotoGallery';
import { EventTimeline } from './components/EventTimeline';
import { BestCompliments } from './components/BestCompliments';
import { ThingsToNote } from './components/ThingsToNote';
import { SocialLinks } from './components/SocialLinks';
import { ClosingInvitation } from './components/ClosingInvitation';
import { RoyalMusicPlayer } from './components/RoyalMusicPlayer';

/**
 * Aman & Nitu — Luxury 3D Royal Wedding Invitation Website
 * 11-Section Journey (Zero RSVP):
 * 01. Opening Invitation Card
 * 02. Royal Couple Introduction
 * 03. Groom & Bride Family Scrolls
 * 04. Wedding Date Reveal (Casino Slot Reel & Petal Shower)
 * 05. Royal Wedding Celebration Scene
 * 06. Swinging 3D Photo Gallery
 * 07. 11 Wedding Function Cards with Individual 3D Photographs
 * 08. With Best Compliments From Scroll
 * 09. Things to Note Scroll
 * 10. Social Media & Location Icons
 * 11. Your Presence Means the World to Us (Sunset Palace Closing Page with SomayDesign Branding)
 */
export function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Lock page scrolling until the visitor taps "TAP TO OPEN" on the opening card
  useEffect(() => {
    if (!isInvitationOpen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0 });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isInvitationOpen]);

  const handleStartMusic = () => {
    setIsMusicPlaying(true);
  };

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
  };

  const handleToggleMusic = () => {
    setIsMusicPlaying((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#3A0718] text-[#2A0E15]">
      {/* SECTION 01 — Royal 3D Opening Invitation Card */}
      <OpeningInvitation
        isOpen={isInvitationOpen}
        onStartMusic={handleStartMusic}
        onOpen={handleOpenInvitation}
      />

      {/* Main Wedding Journey Revealed After Opening */}
      <main
        aria-hidden={!isInvitationOpen}
        className={`relative w-full transition-opacity duration-700 ${
          isInvitationOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* SECTION 02 — Royal 3D Couple Introduction */}
        <CoupleIntroduction isRevealed={isInvitationOpen} />

        {/* SECTION 03 — Realistic 3D Groom & Bride Family Scrolls */}
        <FamilyScroll />

        {/* SECTION 04 — 3D Wedding Date Reveal with Casino Slot Reels & Petals */}
        <DateReveal />

        {/* SECTION 05 — Royal 3D Wedding Celebration Scene */}
        <RoyalVenueScene />

        {/* SECTION 06 — Realistic 3D Swinging Photo Gallery */}
        <PhotoGallery />

        {/* SECTION 07 — 11 Wedding Functions with Individual 3D Photographs */}
        <EventTimeline />

        {/* SECTION 08 — With Best Compliments From Royal Scroll */}
        <BestCompliments />

        {/* SECTION 09 — Things to Note Royal Scroll */}
        <ThingsToNote />

        {/* SECTION 10 — Social Media and Location Icons */}
        <SocialLinks />

        {/* SECTION 11 — Your Presence Means the World to Us (Final Sunset Closing Page) */}
        <ClosingInvitation />
      </main>

      {/* Optional Background Music On/Off Control */}
      <RoyalMusicPlayer
        isPlaying={isMusicPlaying}
        onToggle={handleToggleMusic}
        visible={isInvitationOpen}
      />
    </div>
  );
}

export default App;
