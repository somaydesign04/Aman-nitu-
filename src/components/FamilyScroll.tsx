import React from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { GoldDivider } from './RoyalOrnaments';
import { RoyalHangingScroll } from './RoyalHangingScroll';

interface FamilyLineageBlock {
  label: string;
  firstPerson: string;
  secondPerson: string;
}

interface SingleRoyalScrollProps {
  titleTag: string;
  personName: string;
  lineageBlocks: FamilyLineageBlock[];
}

const SingleRoyalScroll: React.FC<SingleRoyalScrollProps> = ({
  titleTag,
  personName,
  lineageBlocks,
}) => {
  return (
    <RoyalHangingScroll maxWidthClass="max-w-[400px]">
      <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#F0D38C] mb-3.5">
        {titleTag}
      </p>

      {/* Main Name in Warm Metallic Antique Gold */}
      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[0.1em] text-gold-metallic-light leading-tight mb-3 text-balance">
        {personName}
      </h3>

      <GoldDivider variant="light" className="my-4" />

      {/* Family Lineage Blocks */}
      <div className="space-y-5">
        {lineageBlocks.map((block) => (
          <div key={block.label}>
            <p className="font-editorial italic text-sm sm:text-base text-[#F0D38C]/90 mb-2.5">
              {block.label}
            </p>

            <div className="space-y-1.5 font-display text-sm sm:text-base font-semibold tracking-[0.08em] text-[#FBF2DA]">
              <p>{block.firstPerson}</p>
              <p className="font-editorial italic font-normal text-[#E8C984] text-lg leading-none">
                &amp;
              </p>
              <p>{block.secondPerson}</p>
            </div>
          </div>
        ))}
      </div>
    </RoyalHangingScroll>
  );
};

export const FamilyScroll: React.FC = () => {
  return (
    <section
      id="family-scrolls"
      aria-label="Groom and Bride Family Scrolls"
      className="relative w-full directions-floral-damask py-20 sm:py-28 px-5 sm:px-8 overflow-hidden border-t-4 border-[#C69A45]/60"
    >
      {/* Subtle top ornamental gold trim */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#3A0718]/12 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 sm:mb-18"
        >
          <p className="font-display text-xs font-semibold tracking-[0.28em] uppercase text-[#5B1025] mb-2.5">
            With the Blessings of Our Families
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-[#5B1025] text-balance">
            THE ROYAL UNION
          </h2>
          <GoldDivider className="mt-4" />
        </motion.div>

        {/* Two Hanging Physical Royal Burgundy & Gold Scrolls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-12 lg:gap-16 items-start">
          <SingleRoyalScroll
            titleTag="The Groom"
            personName={weddingConfig.couple.groomFullName}
            lineageBlocks={[
              {
                label: weddingConfig.families.groom.grandparentsLabel,
                firstPerson: weddingConfig.families.groom.grandmother,
                secondPerson: weddingConfig.families.groom.grandfather,
              },
              {
                label: weddingConfig.families.groom.relationLabel,
                firstPerson: weddingConfig.families.groom.mother,
                secondPerson: weddingConfig.families.groom.father,
              },
            ]}
          />

          <SingleRoyalScroll
            titleTag="The Bride"
            personName={weddingConfig.couple.brideFullName}
            lineageBlocks={[
              {
                label: weddingConfig.families.bride.grandparentsLabel,
                firstPerson: weddingConfig.families.bride.grandmother,
                secondPerson: weddingConfig.families.bride.grandfather,
              },
              {
                label: weddingConfig.families.bride.relationLabel,
                firstPerson: weddingConfig.families.bride.mother,
                secondPerson: weddingConfig.families.bride.father,
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
};
