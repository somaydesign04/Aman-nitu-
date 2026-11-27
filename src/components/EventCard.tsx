import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import type { WeddingEvent } from '../config/weddingConfig';
import { EventImage } from './EventImage';
import { CornerFiligree, GoldDivider } from './RoyalOrnaments';

interface EventCardProps {
  event: WeddingEvent;
  index: number;
}

export const EventCard: React.FC<EventCardProps> = ({ event, index }) => {
  const isReception = event.id === 'ashirwad-samaroh';

  return (
    <motion.article
      initial={{ opacity: 0, y: 34, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.75,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative perspective-1600 h-full"
    >
      {/* Physical Raised Ivory Parchment Wedding Invitation Card */}
      <div className="relative h-full flex flex-col parchment-surface rounded-t-[28px] rounded-b-2xl p-3 sm:p-4 royal-event-card-3d transition-transform duration-300 ease-out hover:-translate-y-1.5">
        {/* Embossed Antique-Gold Inner Frame */}
        <div className="relative flex-1 flex flex-col rounded-t-[22px] rounded-b-xl border-[1.5px] border-[#C69A45]/80 p-3 sm:p-4 overflow-hidden">
          {/* Bottom Corner Filigrees */}
          <CornerFiligree
            position="bl"
            className="absolute bottom-1 left-1 w-8 h-8 opacity-75"
          />
          <CornerFiligree
            position="br"
            className="absolute bottom-1 right-1 w-8 h-8 opacity-75"
          />

          {/* 1. Large 4:3 Function-Related 3D Photograph (60–65% of card visual weight) */}
          <EventImage
            src={event.image}
            alt={event.imageAlt}
            eventName={event.name}
            eventNumber={event.number}
          />

          {/* 2. Event Details Section Below Photograph */}
          <div className="relative z-10 flex-1 flex flex-col items-center text-center pt-5 pb-2 px-2 sm:px-3">
            {/* Editorial Ceremony Index & Mood */}
            <p className="font-display text-[11px] tracking-[0.24em] uppercase text-[#8C621F] mb-1.5">
              <span>{event.number}</span>
              <span className="mx-2 text-[#C69A45]" aria-hidden="true">
                ·
              </span>
              <span>{event.accentMood}</span>
            </p>

            {/* Event Name */}
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[0.12em] uppercase text-[#5B1025] leading-snug text-balance">
              {event.name}
            </h3>

            <GoldDivider className="my-3" />

            {/* Date & Timing */}
            <div className="space-y-1.5 mb-4 text-[#3B0B1A]">
              <p className="flex items-center justify-center gap-2 font-editorial text-sm sm:text-[15px] font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#9B6F27] shrink-0" aria-hidden="true" />
                <span>{event.date}</span>
              </p>
              <p className="flex items-center justify-center gap-2 font-display text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#6D142C] tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#9B6F27] shrink-0" aria-hidden="true" />
                <span>{event.time}</span>
              </p>
            </div>

            {/* Venue Name & Address */}
            <div className="mt-auto w-full pt-3 border-t border-[#C69A45]/35">
              <a
                href={event.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${event.venueName} on Google Maps`}
                className="inline-block font-display text-sm sm:text-[15px] font-bold tracking-[0.1em] text-[#5B1025] hover:underline underline-offset-4 decoration-[#C69A45] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1025] rounded-sm"
              >
                {event.venueName}
              </a>
              <p className="font-editorial text-xs sm:text-[13px] text-[#5C2A37] leading-relaxed mt-0.5 max-w-[290px] mx-auto">
                {event.venueAddress}
              </p>

              {/* View Location Interactive Google Maps Link */}
              <div className="mt-4">
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View location for ${event.name} at ${event.venueName}`}
                  className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-5 py-2 rounded-lg font-display text-[11px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1025] ${
                    isReception
                      ? 'royal-btn-burgundy text-[#F7EEDC]'
                      : 'border border-[#8C621F]/70 bg-[#5B1025]/6 text-[#5B1025] hover:bg-[#5B1025] hover:text-[#F7EEDC] hover:border-[#5B1025]'
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>View Location</span>
                  <ExternalLink className="w-3 h-3 opacity-75 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
