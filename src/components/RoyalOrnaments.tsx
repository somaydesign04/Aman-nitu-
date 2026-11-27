import React from 'react';

/**
 * Embossed 3D Metallic Antique-Gold Horizontal Divider with central lotus jewel.
 */
export const GoldDivider: React.FC<{ className?: string; variant?: 'gold' | 'light' }> = ({
  className = '',
  variant = 'gold',
}) => {
  const strokeMain = variant === 'light' ? '#F3DCA1' : '#C69A45';
  const strokeAccent = variant === 'light' ? '#FFF5D8' : '#8C621F';

  return (
    <div className={`flex items-center justify-center w-full ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 360 32"
        className="w-full max-w-[280px] h-7 overflow-visible drop-shadow-[0_2px_3px_rgba(32,6,14,0.3)]"
        fill="none"
      >
        <defs>
          <linearGradient id={`goldDiv-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={strokeMain} stopOpacity="0" />
            <stop offset="22%" stopColor={strokeMain} stopOpacity="0.85" />
            <stop offset="50%" stopColor={strokeAccent} stopOpacity="1" />
            <stop offset="78%" stopColor={strokeMain} stopOpacity="0.85" />
            <stop offset="100%" stopColor={strokeMain} stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="8" y1="16" x2="146" y2="16" stroke={`url(#goldDiv-${variant})`} strokeWidth="1.2" />
        <line x1="214" y1="16" x2="352" y2="16" stroke={`url(#goldDiv-${variant})`} strokeWidth="1.2" />
        {/* Delicate flanking filigree curls */}
        <path
          d="M142 16 C148 10, 158 10, 165 16 C158 22, 148 22, 142 16 Z"
          stroke={strokeMain}
          strokeWidth="1.1"
          fill={strokeMain}
          fillOpacity="0.16"
        />
        <path
          d="M218 16 C212 10, 202 10, 195 16 C202 22, 212 22, 218 16 Z"
          stroke={strokeMain}
          strokeWidth="1.1"
          fill={strokeMain}
          fillOpacity="0.16"
        />
        {/* Central sculpted royal lotus diamond */}
        <path
          d="M180 5 L189 16 L180 27 L171 16 Z"
          stroke={strokeAccent}
          strokeWidth="1.3"
          fill={strokeMain}
          fillOpacity="0.32"
        />
        <circle cx="180" cy="16" r="2.6" fill={strokeAccent} />
        <circle cx="128" cy="16" r="1.6" fill={strokeMain} />
        <circle cx="232" cy="16" r="1.6" fill={strokeMain} />
      </svg>
    </div>
  );
};

/**
 * Embossed 3D Mughal Corner Filigree Ornament.
 */
export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
  className?: string;
  color?: string;
}> = ({ position, className = '', color = '#C69A45' }) => {
  const rotationMap = {
    tl: 'rotate-0',
    tr: 'scale-x-[-1]',
    bl: 'scale-y-[-1]',
    br: 'scale-[-1]',
  };

  return (
    <svg
      viewBox="0 0 80 80"
      className={`w-12 h-12 sm:w-14 sm:h-14 pointer-events-none select-none ${rotationMap[position]} ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 4 H58 C44 4 36 12 32 22 C28 14 22 10 12 10 H4 Z"
        fill={color}
        fillOpacity="0.15"
      />
      <path
        d="M6 6 V62 M6 6 H62"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 12 V44 C12 28 24 16 44 12 H12 Z"
        stroke={color}
        strokeWidth="1.1"
        fill={color}
        fillOpacity="0.1"
      />
      <path
        d="M12 12 C24 12 30 22 22 28 C16 32 12 24 18 20"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.6" fill={color} />
      <circle cx="32" cy="12" r="1.4" fill={color} />
      <circle cx="12" cy="32" r="1.4" fill={color} />
    </svg>
  );
};

/**
 * Symmetrical Royal Floral Garland Ornament for Velvet Backgrounds (Left or Right).
 */
export const RoyalFloralAccent: React.FC<{ side: 'left' | 'right'; className?: string }> = ({
  side,
  className = '',
}) => (
  <svg
    viewBox="0 0 180 420"
    className={`pointer-events-none select-none ${side === 'right' ? 'scale-x-[-1]' : ''} ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id={`goldLeaf-${side}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F5E1A4" />
        <stop offset="50%" stopColor="#C69A45" />
        <stop offset="100%" stopColor="#7C5418" />
      </linearGradient>
      <radialGradient id={`petalBloom-${side}`} cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#F3C1CA" />
        <stop offset="65%" stopColor="#C86D80" />
        <stop offset="100%" stopColor="#6D1831" />
      </radialGradient>
    </defs>

    {/* Flowing gold vine */}
    <path
      d="M-8 30 C48 65, 92 120, 62 195 C32 270, 96 315, 22 398"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path
      d="M-4 85 C38 112, 58 158, 28 216 C8 256, 48 310, 8 362"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.48"
    />

    {/* Sculpted sage & gold leaves */}
    <path
      d="M42 78 C66 64, 92 70, 102 88 C78 96, 56 94, 42 78 Z"
      fill="#71845B"
      fillOpacity="0.65"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="0.9"
    />
    <path
      d="M66 155 C94 140, 122 148, 128 168 C102 178, 80 172, 66 155 Z"
      fill="#596A46"
      fillOpacity="0.7"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="0.9"
    />
    <path
      d="M44 252 C74 238, 102 246, 108 268 C82 278, 58 272, 44 252 Z"
      fill="#71845B"
      fillOpacity="0.62"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="0.9"
    />
    <path
      d="M52 328 C82 316, 106 326, 110 346 C86 354, 66 348, 52 328 Z"
      fill="#596A46"
      fillOpacity="0.62"
      stroke={`url(#goldLeaf-${side})`}
      strokeWidth="0.9"
    />

    {/* Royal lotus / rose blossoms with metallic gold centers */}
    {[
      { cx: 52, cy: 118, r: 22 },
      { cx: 68, cy: 208, r: 26 },
      { cx: 48, cy: 302, r: 20 },
    ].map((flower, idx) => (
      <g key={idx} transform={`translate(${flower.cx}, ${flower.cy})`}>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy={-flower.r * 0.52}
            rx={flower.r * 0.34}
            ry={flower.r * 0.56}
            fill={`url(#petalBloom-${side})`}
            stroke="#E8C984"
            strokeWidth="0.55"
            transform={`rotate(${angle})`}
            opacity="0.88"
          />
        ))}
        <circle r={flower.r * 0.28} fill={`url(#goldLeaf-${side})`} />
        <circle r={flower.r * 0.13} fill="#FFF3C8" />
      </g>
    ))}

    {/* Gold filigree buds */}
    <circle cx="96" cy="112" r="3.2" fill="#E8C984" opacity="0.8" />
    <circle cx="104" cy="238" r="2.8" fill="#E8C984" opacity="0.75" />
    <circle cx="88" cy="364" r="3" fill="#E8C984" opacity="0.7" />
  </svg>
);

/**
 * Traditional Symmetrical Pink Lotus Floral Artwork with Antique-Gold Edging
 * for the bottom of Royal Burgundy & Gold Scrolls.
 */
export const PinkLotusOrnament: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    className={`flex items-center justify-center w-full pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 220 76"
      className="w-36 sm:w-44 h-auto overflow-visible drop-shadow-[0_4px_10px_rgba(20,0,8,0.55)]"
      fill="none"
    >
      <defs>
        <linearGradient id="lotusOuterPetal" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#F8C8D4" />
          <stop offset="52%" stopColor="#DC7C96" />
          <stop offset="100%" stopColor="#8E2444" />
        </linearGradient>
        <linearGradient id="lotusInnerPetal" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFE1E9" />
          <stop offset="55%" stopColor="#E998AE" />
          <stop offset="100%" stopColor="#A93458" />
        </linearGradient>
        <linearGradient id="lotusGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0BC" />
          <stop offset="50%" stopColor="#D4A94E" />
          <stop offset="100%" stopColor="#8C621F" />
        </linearGradient>
      </defs>

      {/* Delicate Flanking Antique-Gold Floral Vines */}
      <path
        d="M14 54 C36 52, 54 46, 72 54 M206 54 C184 52, 166 46, 148 54"
        stroke="url(#lotusGold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle cx="14" cy="54" r="2.2" fill="#E8C984" />
      <circle cx="206" cy="54" r="2.2" fill="#E8C984" />
      <circle cx="44" cy="49" r="1.6" fill="#F3DC9B" opacity="0.85" />
      <circle cx="176" cy="49" r="1.6" fill="#F3DC9B" opacity="0.85" />

      {/* Symmetrical Sage & Gold Lotus Leaves */}
      <path
        d="M110 58 C88 58, 66 56, 52 44 C70 40, 92 45, 110 58 Z"
        fill="#536843"
        fillOpacity="0.85"
        stroke="url(#lotusGold)"
        strokeWidth="0.9"
      />
      <path
        d="M110 58 C132 58, 154 56, 168 44 C150 40, 128 45, 110 58 Z"
        fill="#536843"
        fillOpacity="0.85"
        stroke="url(#lotusGold)"
        strokeWidth="0.9"
      />

      {/* Wide Outer Lotus Petals */}
      <path
        d="M110 56 C88 52, 70 38, 66 24 C84 26, 98 38, 110 56 Z"
        fill="url(#lotusOuterPetal)"
        stroke="#F3DC9B"
        strokeWidth="0.85"
      />
      <path
        d="M110 56 C132 52, 150 38, 154 24 C136 26, 122 38, 110 56 Z"
        fill="url(#lotusOuterPetal)"
        stroke="#F3DC9B"
        strokeWidth="0.85"
      />

      {/* Mid Symmetrical Lotus Petals */}
      <path
        d="M110 56 C92 46, 82 28, 86 12 C98 20, 106 36, 110 56 Z"
        fill="url(#lotusInnerPetal)"
        stroke="#F5DF9F"
        strokeWidth="0.9"
      />
      <path
        d="M110 56 C128 46, 138 28, 134 12 C122 20, 114 36, 110 56 Z"
        fill="url(#lotusInnerPetal)"
        stroke="#F5DF9F"
        strokeWidth="0.9"
      />

      {/* Central Crown Lotus Petal */}
      <path
        d="M110 56 C97 40, 98 20, 110 6 C122 20, 123 40, 110 56 Z"
        fill="url(#lotusInnerPetal)"
        stroke="#FFF0BC"
        strokeWidth="1.05"
      />

      {/* Antique-Gold Stamen Base Jewel */}
      <path
        d="M96 57 Q110 65 124 57 Q110 51 96 57 Z"
        fill="url(#lotusGold)"
      />
      <circle cx="110" cy="56" r="2.6" fill="#FFF4CC" />
    </svg>
  </div>
);

/**
 * Physical 3D Turned Cylindrical Royal Scroll Roller with Antique-Gold Metallic End Caps.
 */
export const ScrollRod3D: React.FC<{
  position: 'top' | 'bottom';
  variant?: 'burgundy-gold' | 'gold' | 'wood-gold';
  showCord?: boolean;
}> = ({ position, variant = 'burgundy-gold', showCord = false }) => {
  const shaftClass =
    variant === 'burgundy-gold'
      ? 'burgundy-roller-3d'
      : variant === 'wood-gold'
        ? 'bg-gradient-to-b from-[#3E1C14] via-[#7A3E2A] via-40% to-[#2A100A] shadow-[0_8px_16px_-3px_rgba(24,6,8,0.5)]'
        : 'gold-rod-3d';

  return (
    <div className="relative w-full flex flex-col items-center select-none z-30">
      {/* Hanging silk cord anchored cleanly into brass rings on the upper roller */}
      {position === 'top' && showCord && (
        <div className="relative w-full flex flex-col items-center -mb-[3px] pointer-events-none">
          {/* Wall brass mounting medallion */}
          <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#FFF4CC] via-[#C69A45] to-[#6E4912] shadow-[0_3px_6px_rgba(32,10,8,0.45)] border border-[#E8C984] z-10" />
          <svg
            viewBox="0 0 260 34"
            className="w-[74%] max-w-[260px] h-8 -mt-1.5 overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M130 2 L24 33 M130 2 L236 33"
              stroke="#9D7023"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M130 2 L24 33 M130 2 L236 33"
              stroke="#F3DC9B"
              strokeWidth="0.7"
              strokeDasharray="3 3"
              opacity="0.78"
            />
            {/* Brass attachment eyelets sitting directly on the upper roller */}
            <circle cx="24" cy="33" r="3.4" fill="#E8C984" stroke="#6E4912" strokeWidth="1.1" />
            <circle cx="236" cy="33" r="3.4" fill="#E8C984" stroke="#6E4912" strokeWidth="1.1" />
          </svg>
        </div>
      )}

      {/* Thick Cylindrical Roller Assembly with Sculpted Antique-Gold Metallic End Caps */}
      <div className="relative w-[108%] -mx-[4%] flex items-center justify-center">
        {/* Left Antique-Gold Metallic End Cap */}
        <div className="flex items-center shrink-0">
          <div className="w-3 h-3 rounded-full gold-rod-3d -mr-0.5 shadow-md" />
          <div className="w-6 h-7 sm:w-7 sm:h-8 rounded-l-full rounded-r-sm gold-rod-3d border-r border-[#6E4912]/70 shadow-[0_6px_14px_rgba(24,0,8,0.52)]" />
          <div className="w-2.5 h-8 sm:h-9 rounded-sm bg-gradient-to-b from-[#5E3B0C] via-[#FFF0BE] to-[#4E2F08] border-x border-[#5E3B0C]/60 shadow-md" />
        </div>

        {/* Thick Main Cylindrical Roller Shaft */}
        <div className={`relative flex-1 h-5 sm:h-6 overflow-hidden ${shaftClass}`}>
          {/* Specular warm golden reflection along top cylinder curve */}
          <div className="absolute inset-x-0 top-[20%] h-[2.5px] bg-gradient-to-r from-transparent via-[#F9E4A6]/75 to-transparent" />
          {/* Secondary subtle golden gleam line */}
          <div className="absolute inset-x-0 top-[34%] h-[1px] bg-gradient-to-r from-[#E2C58B]/15 via-[#FFF4D2]/35 to-[#E2C58B]/15" />
          {/* Cylindrical bottom shadow */}
          <div className="absolute inset-x-0 bottom-0 h-[4px] bg-black/35" />
          {/* Inlaid antique-gold ornamental collar bands near each end */}
          <div className="absolute left-5 sm:left-9 inset-y-0 w-2.5 bg-gradient-to-b from-[#6B4712] via-[#FFF1BE] to-[#4F320A] border-x border-[#3D2406]/50" />
          <div className="absolute right-5 sm:right-9 inset-y-0 w-2.5 bg-gradient-to-b from-[#6B4712] via-[#FFF1BE] to-[#4F320A] border-x border-[#3D2406]/50" />
        </div>

        {/* Right Antique-Gold Metallic End Cap */}
        <div className="flex items-center shrink-0">
          <div className="w-2.5 h-8 sm:h-9 rounded-sm bg-gradient-to-b from-[#5E3B0C] via-[#FFF0BE] to-[#4E2F08] border-x border-[#5E3B0C]/60 shadow-md" />
          <div className="w-6 h-7 sm:w-7 sm:h-8 rounded-r-full rounded-l-sm gold-rod-3d border-l border-[#6E4912]/70 shadow-[0_6px_14px_rgba(24,0,8,0.52)]" />
          <div className="w-3 h-3 rounded-full gold-rod-3d -ml-0.5 shadow-md" />
        </div>
      </div>

      {/* Hanging royal burgundy & gold silk tassels attached beneath the bottom roller */}
      {position === 'bottom' && (
        <div className="w-[92%] flex items-start justify-between px-3 sm:px-5 -mt-0.5 pointer-events-none">
          {[0, 1].map((t) => (
            <div key={t} className="flex flex-col items-center">
              <div className="w-2 h-2 rounded-full bg-gradient-to-b from-[#FFF0BC] to-[#8C621F] shadow-sm" />
              <div className="w-2.5 h-5 rounded-b-full bg-gradient-to-b from-[#7B0B31] via-[#57001F] to-[#2B000F] shadow-[0_4px_8px_rgba(20,0,8,0.48)] border-t border-[#E8C984]" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
