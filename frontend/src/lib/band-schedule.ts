import type { EventItem, ImageObject } from '@/types/api';

export interface BandProfile {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly genre: string;
  readonly description: string;
  readonly image?: ImageObject | undefined;
  readonly badgeTone: 'amber' | 'orange' | 'emerald' | 'purple' | 'red' | 'sky' | 'neutral';
  readonly colorClasses: {
    readonly bg: string;
    readonly border: string;
    readonly text: string;
    readonly hoverBorder: string;
    readonly glow: string;
    readonly pillBg: string;
    readonly pillText: string;
  };
  readonly totalShows: number;
}

export type BandKey =
  | 'zaremba'
  | 'todd-hines-band'
  | 'captain-kori'
  | 'ashwater-saints'
  | 'deez-nutz'
  | 'line-dancing'
  | 'live-music-tba';

export const BAND_PROFILES: Record<BandKey, BandProfile> = {
  zaremba: {
    id: 'zaremba',
    name: 'Zaremba',
    shortName: 'Zaremba',
    genre: 'Classic Rock, Pop & Dance Hits (Resident Favorite)',
    description:
      'Resident fairway favorite delivering crowd-pleasing classic rock anthems, 80s/90s dance hits, and energetic singalong live sets on the heated patio.',
    image: {
      src: '/media/bands/zaremba.jpg',
      alt: 'Zaremba classic rock duo live on guitar and keyboard',
      width: 800,
      height: 600,
    },
    badgeTone: 'amber',
    colorClasses: {
      bg: 'bg-linear-to-r from-amber-950/90 via-stone-900/90 to-amber-950/90',
      border: 'border-amber-500/70',
      text: 'text-amber-200',
      hoverBorder: 'hover:border-amber-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(245,158,11,0.35)]',
      pillBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
      pillText: 'text-amber-300',
    },
    totalShows: 7,
  },
  'todd-hines-band': {
    id: 'todd-hines-band',
    name: 'Todd Hines Band',
    shortName: 'Todd Hines Band',
    genre: 'Country, Blues & Southern Rock',
    description:
      'Full-throttle Southern rock, driving country favorites, and Texas blues with full rhythm section and blistering guitar under the festoon lights.',
    image: {
      src: '/media/bands/todd-hines-band.jpg',
      alt: 'The Todd Hines Band live on stage',
      width: 800,
      height: 500,
    },
    badgeTone: 'orange',
    colorClasses: {
      bg: 'bg-linear-to-r from-orange-950/90 via-stone-900/90 to-orange-950/90',
      border: 'border-orange-500/70',
      text: 'text-orange-200',
      hoverBorder: 'hover:border-orange-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(249,115,22,0.35)]',
      pillBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
      pillText: 'text-orange-300',
    },
    totalShows: 3,
  },
  'captain-kori': {
    id: 'captain-kori',
    name: 'Captain Kori',
    shortName: 'Captain Kori',
    genre: 'Coastal Rock, Acoustic Classics & Fairway Harmonies',
    description:
      'Smooth acoustic guitar favorites, breezy coastal rock, and singalong classics perfect for sunset fire pit dining fairway-side.',
    image: {
      src: '/media/bands/captain-kori.jpg',
      alt: 'Captain Kori performing acoustic guitar and vocals',
      width: 800,
      height: 500,
    },
    badgeTone: 'emerald',
    colorClasses: {
      bg: 'bg-linear-to-r from-emerald-950/90 via-stone-900/90 to-emerald-950/90',
      border: 'border-emerald-500/70',
      text: 'text-emerald-200',
      hoverBorder: 'hover:border-emerald-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(16,185,129,0.35)]',
      pillBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
      pillText: 'text-emerald-300',
    },
    totalShows: 3,
  },
  'ashwater-saints': {
    id: 'ashwater-saints',
    name: 'AshWater Saints',
    shortName: 'AshWater Saints',
    genre: 'Americana, Roots Rock & Blues',
    description:
      'Gritty roots rock, soulful Americana storytelling, and deep-groove California blues live on the 18th hole patio stage.',
    image: {
      src: '/media/bands/ashwater-saints.png',
      alt: 'The AshWater Saints live music',
      width: 800,
      height: 600,
    },
    badgeTone: 'purple',
    colorClasses: {
      bg: 'bg-linear-to-r from-purple-950/90 via-stone-900/90 to-purple-950/90',
      border: 'border-purple-500/70',
      text: 'text-purple-200',
      hoverBorder: 'hover:border-purple-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(168,85,247,0.35)]',
      pillBg: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      pillText: 'text-purple-300',
    },
    totalShows: 1,
  },
  'deez-nutz': {
    id: 'deez-nutz',
    name: 'Deez Nutz',
    shortName: 'Deez Nutz',
    genre: 'Classic Rock Covers • 60s to 80s',
    description:
      'High-voltage classic rock covers from the 60s, 70s, and 80s with searing guitar riffs, powerhouse vocals, and crowd-pleasing rock anthems live on the heated fairway patio.',
    image: {
      src: '/media/bands/deez-nutz.jpg',
      alt: 'Deez Nutz classic rock band live on stage',
      width: 609,
      height: 454,
    },
    badgeTone: 'red',
    colorClasses: {
      bg: 'bg-linear-to-r from-red-950/90 via-stone-900/90 to-red-950/90',
      border: 'border-red-500/70',
      text: 'text-red-200',
      hoverBorder: 'hover:border-red-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(239,68,68,0.35)]',
      pillBg: 'bg-red-500/20 text-red-300 border-red-500/40',
      pillText: 'text-red-300',
    },
    totalShows: 1,
  },
  'line-dancing': {
    id: 'line-dancing',
    name: 'Line Dancing',
    shortName: 'Line Dancing',
    genre: 'Wednesday Night Outdoor Patio Line Dancing',
    description:
      'Line dancing returns every Wednesday night on the fairway patio! Open to all skill levels, paired with slow-smoked BBQ and craft drafts.',
    badgeTone: 'sky',
    colorClasses: {
      bg: 'bg-linear-to-r from-sky-950/90 via-stone-900/90 to-sky-950/90',
      border: 'border-sky-500/70',
      text: 'text-sky-200',
      hoverBorder: 'hover:border-sky-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(14,165,233,0.35)]',
      pillBg: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
      pillText: 'text-sky-300',
    },
    totalShows: 5,
  },
  'live-music-tba': {
    id: 'live-music-tba',
    name: 'Holiday Live Music (Performer TBA)',
    shortName: 'Performer TBA',
    genre: 'Holiday Live Patio Concert',
    description:
      'Special holiday weekend live patio music. Special guest performer announcement coming soon! Slow-smoked BBQ and craft drafts served all evening.',
    badgeTone: 'neutral',
    colorClasses: {
      bg: 'bg-linear-to-r from-stone-900/90 via-stone-800/90 to-stone-900/90',
      border: 'border-stone-500/60',
      text: 'text-stone-200',
      hoverBorder: 'hover:border-stone-400',
      glow: 'hover:shadow-[0_4px_16px_rgba(120,113,108,0.35)]',
      pillBg: 'bg-stone-500/20 text-stone-300 border-stone-500/40',
      pillText: 'text-stone-300',
    },
    totalShows: 1,
  },
};

/**
 * Full live music schedule provided by client for October, November, and December 2026.
 * Attached with authentic client-provided band photography.
 * All shows take place on the Fairway Patio Stage (6:00 PM – 9:00 PM Pacific).
 */
const RAW_SCHEDULED_BANDS: EventItem[] = [
  // ── OCTOBER 2026 ─────────────────────────────────────────────────────────────
  {
    id: 9101,
    slug: 'captain-kori-oct-30',
    title: 'Live Music: Captain Kori',
    performerName: 'Captain Kori',
    summary:
      'Acoustic favorites, coastal rock, and classic fairway sunset harmonies on the heated patio stage.',
    descriptionHtml:
      '<p>Join us on the 18th hole patio for an evening of acoustic coastal rock, classic favorites, and great barbecue with Captain Kori. Free patio admission, fire pit seating, and 16 craft beers on tap.</p>',
    startDateTime: '2026-10-30T18:00:00-07:00',
    endDateTime: '2026-10-30T21:00:00-07:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Captain Kori Live on the Patio | Grill on the Green',
      description: 'Acoustic coastal rock live on the heated fairway patio in Simi Valley.',
      noindex: false,
    },
  },
  {
    id: 9102,
    slug: 'zaremba-halloween-oct-31',
    title: 'Halloween Live Music Bash: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Halloween live concert with Zaremba! Classic rock dance hits, costume contest, smoked brisket specials, and craft beers.',
    descriptionHtml:
      '<p>Celebrate Halloween under the festoon lights! Resident powerhouse Zaremba rocks the fairway patio with classic rock, dance covers, and costume prizes. Arrive early for patio seating.</p>',
    startDateTime: '2026-10-31T18:00:00-07:00',
    endDateTime: '2026-10-31T21:00:00-07:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Halloween Live Music Bash with Zaremba | Grill on the Green',
      description: 'Celebrate Halloween with Zaremba live on the fairway patio stage.',
      noindex: false,
    },
  },

  // ── NOVEMBER 2026 ────────────────────────────────────────────────────────────
  {
    id: 9103,
    slug: 'todd-hines-band-nov-06',
    title: 'Live Music: Todd Hines Band',
    performerName: 'Todd Hines Band',
    summary:
      'High-energy country rock, driving blues, and Southern favorites live on the heated fairway patio stage.',
    descriptionHtml:
      '<p>Kick off November with the Todd Hines Band playing high-energy country and Southern rock classics. Smoked brisket sliders, craft drafts, and heated patio tables.</p>',
    startDateTime: '2026-11-06T18:00:00-08:00',
    endDateTime: '2026-11-06T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Todd Hines Band Live | Grill on the Green',
      description: 'High-energy country rock and blues on the fairway patio in Simi Valley.',
      noindex: false,
    },
  },
  {
    id: 9104,
    slug: 'zaremba-nov-07',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Resident patio favorite Zaremba delivers popular classic rock, pop dance hits, and crowd singalongs.',
    descriptionHtml:
      '<p>Saturday night fairway concert with Zaremba. Enjoy slow-smoked Texas BBQ, fire pit tables, and craft draft beers with golf course mountain views.</p>',
    startDateTime: '2026-11-07T18:00:00-08:00',
    endDateTime: '2026-11-07T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Live on the Fairway Patio | Grill on the Green',
      description: 'Classic rock dance hits live on Saturday night at Grill on the Green.',
      noindex: false,
    },
  },
  {
    id: 9105,
    slug: 'todd-hines-band-nov-13',
    title: 'Live Music: Todd Hines Band',
    performerName: 'Todd Hines Band',
    summary:
      'Country rock favorites and blues under the patio festoon lights with slow-smoked Texas BBQ.',
    descriptionHtml:
      '<p>Friday night country and Southern rock with the Todd Hines Band. Heated patio dining, craft draft beers, and great barbecue.</p>',
    startDateTime: '2026-11-13T18:00:00-08:00',
    endDateTime: '2026-11-13T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Todd Hines Band Live | Grill on the Green',
      description: 'Country rock live on the heated patio stage at Simi Hills.',
      noindex: false,
    },
  },
  {
    id: 9106,
    slug: 'zaremba-nov-14',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Saturday night live classic rock and dance grooves on the 18th hole patio stage.',
    descriptionHtml:
      '<p>Zaremba returns for another high-energy Saturday night set. Classic rock anthems, craft cocktails, and slow-smoked ribs.</p>',
    startDateTime: '2026-11-14T18:00:00-08:00',
    endDateTime: '2026-11-14T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Live Concert | Grill on the Green',
      description: 'Live classic rock and dance hits on Saturday night.',
      noindex: false,
    },
  },
  {
    id: 9107,
    slug: 'captain-kori-nov-20',
    title: 'Live Music: Captain Kori',
    performerName: 'Captain Kori',
    summary:
      'Acoustic soul, coastal classics, and relaxed fairway sunset vibes by fire pit tables.',
    descriptionHtml:
      '<p>Unwind your Friday evening with Captain Kori playing acoustic favorites and coastal rock hits. Free admission, fire pits, and seasonal dinner specials.</p>',
    startDateTime: '2026-11-20T18:00:00-08:00',
    endDateTime: '2026-11-20T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Captain Kori Live Acoustic | Grill on the Green',
      description: 'Acoustic coastal favorites live on the fairway patio.',
      noindex: false,
    },
  },
  {
    id: 9108,
    slug: 'ashwater-saints-nov-21',
    title: 'Live Music: AshWater Saints',
    performerName: 'AshWater Saints',
    summary:
      'Americana roots rock, soulful blues, and gritty Southern anthems live on the patio stage.',
    descriptionHtml:
      '<p>AshWater Saints bring their signature sound of California Americana, soulful roots rock, and deep-groove blues to Grill on the Green. Full band, great food, and craft beers on tap.</p>',
    startDateTime: '2026-11-21T18:00:00-08:00',
    endDateTime: '2026-11-21T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'AshWater Saints Live on the Patio | Grill on the Green',
      description: 'Americana and roots rock live on the heated fairway patio in Simi Valley.',
      noindex: false,
    },
  },
  {
    id: 9109,
    slug: 'deez-nutz-nov-27',
    title: 'Live Music: Deez Nutz',
    performerName: 'Deez Nutz',
    summary:
      'Black Friday classic rock party with Deez Nutz covering iconic 60s to 80s rock anthems.',
    descriptionHtml:
      '<p>Celebrate Black Friday weekend at Grill on the Green with Deez Nutz! High-energy classic rock hits from the 60s, 70s, and 80s, blazing guitar solos, craft brews, and slow-smoked pit BBQ under the heated fairway patio.</p>',
    startDateTime: '2026-11-27T18:00:00-08:00',
    endDateTime: '2026-11-27T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Deez Nutz Live Classic Rock | Grill on the Green',
      description: 'Deez Nutz live classic rock covers from the 60s to 80s on Friday, November 27.',
      noindex: false,
    },
  },
  {
    id: 9110,
    slug: 'zaremba-nov-28',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Holiday weekend party with Zaremba playing classic rock dance hits on the fairway patio.',
    descriptionHtml:
      '<p>Keep the Thanksgiving weekend energy rolling with Zaremba live on stage. Classic rock hits, dance favorites, cold brews, and brisket.</p>',
    startDateTime: '2026-11-28T18:00:00-08:00',
    endDateTime: '2026-11-28T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Holiday Weekend Live | Grill on the Green',
      description: 'Zaremba live classic rock concert on the fairway patio.',
      noindex: false,
    },
  },

  // ── DECEMBER 2026 ────────────────────────────────────────────────────────────
  {
    id: 9111,
    slug: 'zaremba-dec-04',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Kick off December with resident favorite Zaremba playing classic rock anthems, pop hits, and warm patio hospitality.',
    descriptionHtml:
      '<p>Come in out of the cold this Friday and warm up with great slow-smoked BBQ, craft brews, and live music by Zaremba on the heated fairway patio stage.</p>',
    startDateTime: '2026-12-04T18:00:00-08:00',
    endDateTime: '2026-12-04T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Live in December | Grill on the Green',
      description: 'Resident favorite Zaremba live on the heated fairway patio stage Friday night, Dec 4.',
      noindex: false,
    },
  },
  {
    id: 9113,
    slug: 'zaremba-dec-11',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Holiday season live music with Zaremba playing classic rock favorites on the heated patio.',
    descriptionHtml:
      '<p>Join us for Friday night holiday cheers with Zaremba rocking the fairway patio stage. Free admission, heaters running, and great holiday cocktails.</p>',
    startDateTime: '2026-12-11T18:00:00-08:00',
    endDateTime: '2026-12-11T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Holiday Live Music | Grill on the Green',
      description: 'Holiday live music with Zaremba in Simi Valley.',
      noindex: false,
    },
  },
  {
    id: 9114,
    slug: 'captain-kori-dec-12',
    title: 'Live Music: Captain Kori',
    performerName: 'Captain Kori',
    summary:
      'Acoustic coastal favorites, folk rock, and singalong classics fairway-side.',
    descriptionHtml:
      '<p>Saturday night acoustic sets with Captain Kori. Relax under the festoon lights by our fire tables with slow-smoked meats and local craft brews.</p>',
    startDateTime: '2026-12-12T18:00:00-08:00',
    endDateTime: '2026-12-12T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Captain Kori Live Acoustic | Grill on the Green',
      description: 'Acoustic classics and coastal rock live fairway-side.',
      noindex: false,
    },
  },
  {
    id: 9115,
    slug: 'zaremba-dec-18',
    title: 'Live Music: Zaremba',
    performerName: 'Zaremba',
    summary:
      'Friday night holiday celebration with Zaremba bringing classic rock energy to Simi Valley.',
    descriptionHtml:
      '<p>One of our biggest holiday weekend live shows! Zaremba rocks the house on the patio with classic rock, high-energy crowd singalongs, and Texas BBQ favorites.</p>',
    startDateTime: '2026-12-18T18:00:00-08:00',
    endDateTime: '2026-12-18T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Zaremba Pre-Christmas Live Concert | Grill on the Green',
      description: 'Holiday live concert with Zaremba on the heated patio.',
      noindex: false,
    },
  },
  {
    id: 9116,
    slug: 'todd-hines-band-dec-19',
    title: 'Live Music: Todd Hines Band',
    performerName: 'Todd Hines Band',
    summary:
      'Holiday Saturday night live country and Southern rock bash before Christmas week.',
    descriptionHtml:
      '<p>The Todd Hines Band brings their full-band country rock powerhouse to Grill on the Green for a festive holiday Saturday show. Enjoy dinner, drinks, and live music.</p>',
    startDateTime: '2026-12-19T18:00:00-08:00',
    endDateTime: '2026-12-19T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Todd Hines Band Holiday Live Concert | Grill on the Green',
      description: 'Country rock live concert on Saturday night at Simi Hills.',
      noindex: false,
    },
  },
  {
    id: 9117,
    slug: 'holiday-live-music-dec-26',
    title: 'Post-Holiday Live Music: Performer TBA',
    performerName: 'Live Music TBA',
    summary:
      'Post-Christmas Saturday evening live music on the patio. Performer announcement coming soon!',
    descriptionHtml:
      '<p>Keep the holiday celebration alive with live music on our heated patio following Christmas. Special guest artist announcement coming soon!</p>',
    startDateTime: '2026-12-26T18:00:00-08:00',
    endDateTime: '2026-12-26T21:00:00-08:00',
    eventType: 'live_music',
    isTicketed: false,
    isRecurringInstance: true,
    seo: {
      title: 'Post-Christmas Live Music | Grill on the Green',
      description: 'Live music on the heated patio on Saturday, December 26.',
      noindex: false,
    },
  },
];

const WEDNESDAY_LINE_DANCING_DATES: readonly string[] = [
  '2026-12-02',
  '2026-12-09',
  '2026-12-16',
  '2026-12-23',
  '2026-12-30',
];

function createWednesdayLineDancingEvents(dates: readonly string[]): EventItem[] {
  return dates.map((isoDate, index) => {
    const [, monthStr = '12', dayStr = '02'] = isoDate.split('-');
    const monthLabel = monthStr === '12' ? 'dec' : monthStr;
    return {
      id: 9201 + index,
      slug: `line-dancing-${monthLabel}-${dayStr}`,
      title: index === 0 ? 'Line Dancing Returns: Wednesday Night' : 'Wednesday Night Line Dancing',
      performerName: 'Line Dancing',
      summary:
        index === 0
          ? 'Line dancing resumes this Wednesday on our outdoor fairway patio! Open to all levels, with dinner, BBQ, and drinks available.'
          : 'Weekly Wednesday night line dancing on the outdoor fairway patio. Open to dancers of all levels with great food and drinks.',
      descriptionHtml:
        '<p>Grab your boots and hit the outdoor fairway patio every Wednesday evening for weekly line dancing at Grill on the Green! Beginners and seasoned dancers are all welcome.</p>',
      startDateTime: `${isoDate}T18:00:00-08:00`,
      endDateTime: `${isoDate}T21:00:00-08:00`,
      eventType: 'other',
      isTicketed: false,
      isRecurringInstance: true,
      seo: {
        title: `Wednesday Night Line Dancing (${monthStr}/${dayStr}) | Grill on the Green`,
        description: 'Weekly Wednesday line dancing on the fairway patio at Grill on the Green in Simi Valley.',
        noindex: false,
      },
    };
  });
}

/**
 * Excludes any retired Thursday night dancing drafts while preserving
 * official Wednesday Line Dancing and Friday/Saturday live concerts.
 */
export function isExcludedLegacyEvent(evt: EventItem): boolean {
  const text = `${evt.title} ${evt.performerName ?? ''} ${evt.summary} ${evt.slug}`.toLowerCase();
  return text.includes('thursday') && (text.includes('line danc') || text.includes('dance'));
}

/**
 * Resolves band/event details, profile, badge colors, and authentic photography from an event item.
 */
export function getBandProfileForEvent(evt: EventItem): BandProfile {
  const text = `${evt.performerName ?? ''} ${evt.title} ${evt.summary}`.toLowerCase();

  if (text.includes('line danc') || text.includes('line-danc') || text.includes('linedanc')) {
    return BAND_PROFILES['line-dancing'];
  }
  if (text.includes('zaremba')) {
    return BAND_PROFILES.zaremba;
  }
  if (text.includes('todd') || text.includes('hines')) {
    return BAND_PROFILES['todd-hines-band'];
  }
  if (text.includes('kori') || text.includes('captain')) {
    return BAND_PROFILES['captain-kori'];
  }
  if (text.includes('ashwater') || text.includes('saints')) {
    return BAND_PROFILES['ashwater-saints'];
  }
  if (text.includes('deez') || text.includes('nutz')) {
    return BAND_PROFILES['deez-nutz'];
  }

  return BAND_PROFILES['live-music-tba'];
}

/**
 * Authoritative Fall/Winter schedule for October, November, and December 2026
 * including Friday/Saturday live music (6:00 PM – 9:00 PM Pacific) and weekly
 * Wednesday Line Dancing.
 */
export const SCHEDULED_BANDS: EventItem[] = [
  ...RAW_SCHEDULED_BANDS,
  ...createWednesdayLineDancingEvents(WEDNESDAY_LINE_DANCING_DATES),
]
  .map((evt) => {
    const profile = getBandProfileForEvent(evt);
    const item: EventItem = { ...evt };
    if (profile.image) {
      item.image = profile.image;
    }
    return item;
  })
  .sort((a, b) => new Date(a.startDateTime).getTime() - new Date(b.startDateTime).getTime());
