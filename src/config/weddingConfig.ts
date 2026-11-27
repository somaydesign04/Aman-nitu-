// ============================================================================
// CENTRAL WEDDING INVITATION CONFIGURATION — AMAN & NITU
// Replace any names, dates, venue details, photographs, Instagram link,
// guest notes, or background music URL in this single file.
// ============================================================================

import ganeshImg from '../assets/images/ganesh_royal_3d_1795237268872.jpg';
import palaceGardenImg from '../assets/images/palace_garden_hero_1795237273099.jpg';
import royalElephantImg from '../assets/images/royal_elephant_3d_1795237270704.jpg';
import celebrationMandapImg from '../assets/images/wedding_celebration_mandap_1795237273574.jpg';
import sunsetClosingImg from '../assets/images/sunset_closing_palace_1795237271356.jpg';
import somayMonogramGold from '../assets/images/somay_monogram_gold.png';

import gallery01Img from '../assets/images/gallery_royal_01_1795237270860.jpg';
import gallery02Img from '../assets/images/gallery_royal_02_1795237271143.jpg';
import gallery03Img from '../assets/images/gallery_royal_04_1795237270901.jpg';

import event01Img from '../assets/images/event_01_ganesh_pujan_1795237271035.jpg';
import event02Img from '../assets/images/event_02_mehendi_1795237270059.jpg';
import event03Img from '../assets/images/event_03_sakdi_rakhi_1795237271104.jpg';
import event04Img from '../assets/images/event_04_karnipata_haldi_1795237270677.jpg';
import event05Img from '../assets/images/event_05_bhat_1795237270943.jpg';
import event06Img from '../assets/images/event_06_tilak_samaroh_1795237271041.jpg';
import event07Img from '../assets/images/event_07_dj_night_1795237269617.jpg';
import event08Img from '../assets/images/event_08_var_nikasi_1795237270309.jpg';
import event09Img from '../assets/images/event_09_samela_1795237270828.jpg';
import event10Img from '../assets/images/event_10_shubh_lagna_1795237271080.jpg';
import event11Img from '../assets/images/event_11_ashirwad_samaroh_1795237272269.jpg';

export interface VenueInfo {
  id: 'prahlad-homes' | 'krishna-resort';
  name: string;
  address: string;
  mapsUrl: string;
  roleLabel: string;
}

export interface WeddingEvent {
  id: string;
  number: string;
  name: string;
  date: string;
  dayShort: string;
  time: string;
  venueId: 'prahlad-homes' | 'krishna-resort';
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  image: string;
  imageAlt: string;
  accentMood: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  subtitle: string;
}

const buildMapsSearchUrl = (venueName: string, address: string): string => {
  const query = encodeURIComponent(`${venueName}, ${address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
};

export const VENUES: Record<'prahlad-homes' | 'krishna-resort', VenueInfo> = {
  'prahlad-homes': {
    id: 'prahlad-homes',
    name: 'Prahlad Homes',
    address: 'Janki Nagar, Khargone, Madhya Pradesh, India.',
    mapsUrl: 'https://maps.app.goo.gl/eX1tEB6MauEbNeHQ8',
    roleLabel: 'Wedding Ceremonies Venue',
  },
  'krishna-resort': {
    id: 'krishna-resort',
    name: 'Krishna Resort',
    address: 'Sanawad Road, Khargone, Madhya Pradesh, India.',
    mapsUrl: buildMapsSearchUrl(
      'Krishna Resort',
      'Sanawad Road, Khargone, Madhya Pradesh, India'
    ),
    roleLabel: 'Wedding & Ashirwad Samaroh Venue',
  },
};

export const weddingConfig = {
  // 1. Couple & Date Details
  couple: {
    groomFirstName: 'Aman',
    brideFirstName: 'Nitu',
    groomFullName: 'AMAN',
    brideFullName: 'NITU',
    weddingDateDisplay: '14 December 2026',
    dateParts: {
      day: '14',
      month: 'DEC',
      year: '2026',
    },
    location: 'Khargone, Madhya Pradesh, India',
    sanskritInvocation: '॥ श्री गणेशाय नमः ॥',
    openingLead:
      'We cordially invite you to grace the auspicious occasion of the marriage of',
    openingSubtitle:
      'With the blessings of our elders and the joy of two families uniting as one.',
    togetherLine: 'Together with their families',
  },

  // 2. Editable Family Placeholders (Easy to replace here)
  families: {
    groom: {
      grandparentsLabel: 'Grandson of',
      grandmother: 'Mrs. Shakuntala',
      grandfather: 'Mr. Kanhaiyalal Goyal',
      relationLabel: 'Son of',
      mother: 'Mrs. Sadhana Goyal',
      father: 'Mr. Rakesh Goyal',
      complimentsLine: 'Mr. Rakesh Goyal & Family',
      sideTitle: "Groom's Family",
    },
    bride: {
      grandparentsLabel: 'Granddaughter of',
      grandmother: 'Late Mrs. Jamna Devi',
      grandfather: 'Mr. Kishorilal Ji Bhansal',
      relationLabel: 'Daughter of',
      mother: 'Mrs. Lochana',
      father: 'Mr. Prem Kumar Ji Bhansal',
      complimentsLine: 'Mr. Prem Kumar Ji Bhansal & Family',
      sideTitle: "Bride's Family",
    },
  },

  // 3. Venues
  venues: VENUES,

  // 4. Visual Scene Assets (All Replaceable)
  scenes: {
    ganeshEmblem: ganeshImg,
    palaceGardenHero: palaceGardenImg,
    royalElephant: royalElephantImg,
    weddingCelebrationMandap: celebrationMandapImg,
    sunsetClosingPalace: sunsetClosingImg,
  },

  // 5. Swinging Photo Gallery (Replaceable Demo Wedding Photographs)
  gallery: [
    {
      id: 'frame-1',
      src: gallery01Img,
      alt: 'Royal sandstone palace corridor adorned with roses and velvet curtains',
      caption: 'Royal Heritage Arches',
      subtitle: 'Timeless Splendor',
    },
    {
      id: 'frame-2',
      src: gallery02Img,
      alt: 'Heirloom bridal Kundan jewelry, embroidered burgundy veil, and blush rose petals',
      caption: 'Bridal Grace & Gold',
      subtitle: 'Heirloom Elegance',
    },
    {
      id: 'frame-3',
      src: gallery03Img,
      alt: 'Royal embroidered ceremonial turban with pearl kalgi brooch and emerald necklace',
      caption: 'Regal Traditions',
      subtitle: 'Auspicious Beginnings',
    },
    {
      id: 'frame-4',
      src: '/assets/aistudio/PARA4183.JPG_fccecd91.jpg',
      alt: 'Aman and Nitu embracing in sunlit golden grass framed by a horse',
      caption: 'The Sacred Courtyard',
      subtitle: '14 December 2026',
    },
  ] as GalleryPhoto[],

  // 6. All 11 Wedding Functions — Exact Sequence, Dates, Times, Venues & Unique 3D Photographs
  events: [
    {
      id: 'ganesh-pujan',
      number: '01',
      name: 'Ganesh Pujan',
      date: 'Thursday, 10 December 2026',
      dayShort: 'Thu · 10 Dec',
      time: '12:15 PM',
      venueId: 'prahlad-homes',
      venueName: VENUES['prahlad-homes'].name,
      venueAddress: VENUES['prahlad-homes'].address,
      mapsUrl: VENUES['prahlad-homes'].mapsUrl,
      image: event01Img,
      imageAlt: 'Traditional 3D Ganesh Pujan setup with Lord Ganesha idol, brass diyas, and marigolds',
      accentMood: 'Auspicious Invocation',
    },
    {
      id: 'mehendi',
      number: '02',
      name: 'Mehendi',
      date: 'Friday, 11 December 2026',
      dayShort: 'Fri · 11 Dec',
      time: '1:30 PM',
      venueId: 'prahlad-homes',
      venueName: VENUES['prahlad-homes'].name,
      venueAddress: VENUES['prahlad-homes'].address,
      mapsUrl: VENUES['prahlad-homes'].mapsUrl,
      image: event02Img,
      imageAlt: 'Intricately decorated henna hands with fresh rose petals and festive Mehendi courtyard',
      accentMood: 'Henna & Floral Joy',
    },
    {
      id: 'sakdi-rakhi',
      number: '03',
      name: 'Sakdi Rakhi',
      date: 'Saturday, 12 December 2026',
      dayShort: 'Sat · 12 Dec',
      time: '10:00 AM',
      venueId: 'prahlad-homes',
      venueName: VENUES['prahlad-homes'].name,
      venueAddress: VENUES['prahlad-homes'].address,
      mapsUrl: VENUES['prahlad-homes'].mapsUrl,
      image: event03Img,
      imageAlt: 'Traditional Indian family ceremonial thali with sacred threads, silk fabrics, and flowers',
      accentMood: 'Sacred Family Ritual',
    },
    {
      id: 'karnipata-haldi',
      number: '04',
      name: 'Karnipata Haldi',
      date: 'Sunday, 13 December 2026',
      dayShort: 'Sun · 13 Dec',
      time: '10:30 AM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event04Img,
      imageAlt: 'Vibrant Haldi ceremony with brass bowls of turmeric, marigold canopy, and celebration',
      accentMood: 'Golden Turmeric Blessings',
    },
    {
      id: 'bhat',
      number: '05',
      name: 'Bhat',
      date: 'Sunday, 13 December 2026',
      dayShort: 'Sun · 13 Dec',
      time: '2:30 PM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event05Img,
      imageAlt: 'Traditional Bhat family ritual with ceremonial platters, silk textiles, and warm gathering',
      accentMood: 'Maternal Family Tradition',
    },
    {
      id: 'tilak-samaroh',
      number: '06',
      name: 'Tilak Samaroh',
      date: 'Sunday, 13 December 2026',
      dayShort: 'Sun · 13 Dec',
      time: '6:00 PM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event06Img,
      imageAlt: 'Royal Tilak Samaroh ceremony with ornate silver thali, kumkum, rice, and velvet throne',
      accentMood: 'Royal Ceremonial Honour',
    },
    {
      id: 'dj-night',
      number: '07',
      name: 'DJ Night',
      date: 'Sunday, 13 December 2026',
      dayShort: 'Sun · 13 Dec',
      time: '8:00 PM onwards',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event07Img,
      imageAlt: 'Illuminated royal Indian wedding DJ Night celebration with chandeliers and dance floor',
      accentMood: 'Music & Festivity',
    },
    {
      id: 'var-nikasi',
      number: '08',
      name: 'Var Nikasi',
      date: 'Monday, 14 December 2026',
      dayShort: 'Mon · 14 Dec',
      time: '10:00 AM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event08Img,
      imageAlt: 'Grand Var Nikasi groom wedding procession with decorated white horse and royal gate',
      accentMood: 'Royal Baraat Procession',
    },
    {
      id: 'samela',
      number: '09',
      name: 'Samela',
      date: 'Monday, 14 December 2026',
      dayShort: 'Mon · 14 Dec',
      time: '11:00 AM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event09Img,
      imageAlt: 'Traditional Samela wedding welcome ceremony at floral palace archway with aarti lamps',
      accentMood: 'Grand Family Welcome',
    },
    {
      id: 'shubh-lagna',
      number: '10',
      name: 'Shubh Lagna',
      date: 'Monday, 14 December 2026',
      dayShort: 'Mon · 14 Dec',
      time: '2:30 PM',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event10Img,
      imageAlt: 'Grand sacred Shubh Lagna wedding mandap with carved pillars, crimson roses, and havan fire',
      accentMood: 'Sacred Wedding Vows',
    },
    {
      id: 'ashirwad-samaroh',
      number: '11',
      name: 'Ashirwad Samaroh',
      date: 'Monday, 14 December 2026',
      dayShort: 'Mon · 14 Dec',
      time: '8:00 PM onwards',
      venueId: 'krishna-resort',
      venueName: VENUES['krishna-resort'].name,
      venueAddress: VENUES['krishna-resort'].address,
      mapsUrl: VENUES['krishna-resort'].mapsUrl,
      image: event11Img,
      imageAlt: 'Opulent Ashirwad Samaroh wedding blessing reception stage with Maharaja velvet thrones and chandeliers',
      accentMood: 'Blessings & Reception',
    },
  ] as WeddingEvent[],

  // 7. Celebration & Closing Quotes
  copy: {
    celebrationHeading: 'THE WEDDING CELEBRATION',
    celebrationQuote:
      'Two hearts, one beautiful journey, and a lifetime of togetherness.',
    closingHeading: 'YOUR PRESENCE MEANS THE WORLD TO US',
    closingMessage:
      'We would be delighted to have you with us as we begin this beautiful journey together. Your presence and blessings will make our celebration truly special.',
    thankYouHeading: 'THANK YOU',
    thankYouMessage: 'Your presence and blessings mean a lot to us.',
    brandCredit: 'SOMAY DESIGN',
  },

  // 7b. Designer Brand Signature (Closing Page)
  brandSignature: {
    monogramSrc: somayMonogramGold,
    name: 'SOMAY DESIGN',
    phoneDisplay: '+91 8120004090',
    phoneHref: 'tel:+918120004090',
  },

  // 8. With Best Compliments From Scroll
  compliments: {
    heading: 'WITH BEST COMPLIMENTS FROM',
    primaryLine: 'GOYAL FAMILY',
    secondaryLine: 'PRAHLAD GROUP, KHARGONE',
  },

  // 9. Editable Guest Notes (A Note to Our Dear Guests)
  guestNotesHeading: 'A NOTE TO OUR DEAR GUESTS',
  guestNotes: [
    {
      title: 'Come Celebrate With Us',
      description:
        'Join us in celebrating the beautiful traditions, joy and togetherness of our families.',
    },
    {
      title: 'Be Part of Every Moment',
      description:
        'We look forward to sharing laughter, love and countless beautiful memories with you.',
    },
    {
      title: 'A Little Reminder',
      description:
        'Kindly refer to the event schedule for the respective function timings and venues.',
    },
  ],

  // 9. Editable Social Links
  social: {
    instagramUrl: 'https://www.instagram.com/amankinitu?lqvp=bHU5cjB6M3FnajEz',
    instagramLabel: 'Instagram',
  },

  // 10. Optional Replaceable Background Music
  // Supports a YouTube link (youtubeUrl), a direct audio file (audioUrl),
  // or falls back to gentle synthesized royal classical ambience when both are empty.
  music: {
    youtubeUrl:
      'https://www.youtube.com/watch?v=-2w18bd-ZQ4&list=RD-2w18bd-ZQ4&start_radio=1',
    audioUrl: '',
    label: 'Wedding Music',
  },
};
