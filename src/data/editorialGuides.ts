export interface EditorialGuide {
  id: string;
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  subheadline: string;
  author: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
  image: string;
  excerpt: string;
  sections: {
    h2: string;
    paragraphs: string[];
  }[];
  featuredProductIds: string[];
  relatedCollectionSlug: string;
  relatedCollectionName: string;
}

export const EDITORIAL_GUIDES: EditorialGuide[] = [
  {
    id: 'verify-rolex-box-papers',
    slug: 'verify-rolex-box-papers-full-set-provenance',
    category: 'HOROLOGY GUIDES',
    title: 'How to Verify Rolex Box, Papers & Full Set Provenance Before Buying Pre-Owned',
    seoTitle: 'Verify Rolex Box & Papers Authenticity | Aurelia & Crown',
    seoDescription: 'Master pre-owned Rolex authentication with our workshop checklist. Learn to inspect green wave boxes, punch warranty cards, rehaut engravings, and movements.',
    primaryKeyword: 'how to verify Rolex box and papers authenticity',
    secondaryKeywords: ['Rolex full set checklist', 'pre-owned Rolex warranty card verification', 'Rolex rehaut serial number check'],
    h1: 'How to Verify Rolex Box, Papers & Full Set Provenance Before Buying Pre-Owned',
    subheadline: 'A comprehensive workshop guide by Aurelia & Crown horologists on inspecting presentation boxes, punch papers, and mechanical pedigree.',
    author: 'Aurelia & Crown Editorial & Workshop Team',
    datePublished: '2026-03-01',
    dateModified: '2026-03-12',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Why a true "Full Set" adds 10%–20% in secondary market liquidity—and how to spot mismatched boxes or altered warranty cards.',
    sections: [
      {
        h2: 'Matching Era-Correct Rolex Boxes & Accessories',
        paragraphs: [
          'Acquiring a true full-set timepiece requires meticulous inspection of the presentation box, outer cardboard sleeve, and accompanying accessories. Genuine modern Rolex presentation boxes feature deep forest green leatherette textures with subtle gold trim, transitioning from earlier oak-leaf textured boxes of the late 1990s.',
          'Verify that the model-specific booklet (e.g., Submariner or Datejust manuals), red chronometer seal tag, and green hang tag bearing the matching serial number correspond correctly to the watch generation. Mismatched accessories often indicate pieced-together sets assembled by secondary dealers.'
        ]
      },
      {
        h2: 'Reading Warranty Cards & Punch Papers',
        paragraphs: [
          'For contemporary watches equipped with plastic warranty cards, verify the country code (e.g., 170 for Italy, 888 for Hong Kong) and authorized dealer stamp. Under UV light, authentic cards reveal microscopic watermark security threads and crisp holographic security strips.',
          'For vintage references accompanied by punch paper certificates, ensure the serial numbers are mechanically perforated into the paper stock rather than printed or stamped by hand. Any sign of alteration around the serial number field immediately invalidates factory provenance.'
        ]
      },
      {
        h2: 'Physical Case & Crystal Checks',
        paragraphs: [
          'Inspect the internal flange (rehaut) at 6 o\'clock for the laser-etched Rolex coronet and the alphanumeric serial number, ensuring digits match the warranty card. The sapphire crystal should feature an unblemished 2.5x Cyclops magnifier over the date aperture, with anti-reflective coating on the underside.',
          'Examine the case geometry for factory bevels and chamfers. An unpolished case maintains crisp transitions between polished upper lugs and satin-brushed top surfaces.'
        ]
      },
      {
        h2: 'Inside the Workshop: Timegrapher & Movement Inspection',
        paragraphs: [
          'At our London and Geneva restoration workshops, horologists place every timepiece on a Witschi chronometry machine to verify amplitude (targeting 260°–300° for healthy calibres like the 3235 or 4130), beat error of less than 0.6 ms, and rate tolerances well within COSC specification (-2/+2 seconds per day).',
          'Explore our certified pre-owned Rolex collection for fully authenticated references accompanied by our 12-month mechanical warranty.'
        ]
      }
    ],
    featuredProductIds: [
      'ac-rolex-rolex-datejust-31mm-factory-rose-d',
      'ac-rolex-rolex-cosmograph-daytona-bi-metal-',
      'ac-rolex-rolex-day-date-40mm-yellow-gold-bl'
    ],
    relatedCollectionSlug: 'rolex',
    relatedCollectionName: 'Rolex Collection'
  },
  {
    id: 'cartier-love-sizing',
    slug: 'cartier-love-bracelet-sizing-authentication-guide',
    category: 'PROVENANCE & HERITAGE',
    title: 'Cartier Love Bracelet Sizing & Authentication Guide: Choosing Between Sizes 15 to 21',
    seoTitle: 'Cartier Love Bracelet Sizing & Authentication Guide',
    seoDescription: 'Expert sizing guide for Cartier Love bracelets sizes 15 to 21. Learn to verify 18k gold hallmarks, screw mechanisms, weight tolerances, and serial engravings.',
    primaryKeyword: 'Cartier Love bracelet sizing guide',
    secondaryKeywords: ['how to authenticate pre-owned Cartier Love bracelet', 'Cartier Love bracelet classic vs small model', 'pre-owned Cartier 18k gold hallmarks'],
    h1: 'Cartier Love Bracelet Sizing & Authentication Guide: Choosing Between Sizes 15 to 21',
    subheadline: 'Everything you need to know about wrist measurement, gold weights, and microscopic hallmark verification for the iconic Cartier Love bangle.',
    author: 'Aurelia & Crown Editorial & Workshop Team',
    datePublished: '2026-03-03',
    dateModified: '2026-03-12',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Why sizing matters more on a rigid oval bangle than a chain bracelet, plus what separates genuine 18K Cartier goldsmithing from counterfeits.',
    sections: [
      {
        h2: 'Exact Wrist Measurement & Size Chart (Sizes 15–21)',
        paragraphs: [
          'Because the Cartier Love bracelet is designed as a rigid oval rather than a flexible chain, precision sizing is essential. Measure your wrist circumference tightly with a flexible tape measure directly against the wrist bone.',
          'For a snug, close-to-skin fit, add 1.0 cm to 1.5 cm to your wrist measurement. For a looser, more fluid drape, add 1.5 cm to 2.0 cm. Sizes range from 15 cm for slender wrists up to 21 cm for robust proportions.'
        ]
      },
      {
        h2: 'Classic Model vs. Small (SM) & Paved Editions',
        paragraphs: [
          'The classic Love bracelet features a sturdy 6.1mm width and the signature two-screw captive locking system requiring a bespoke screwdriver. In contrast, the Small Model (SM) measures 3.6mm in width and introduces a hinged locking mechanism for effortless daily wear.',
          'Diamond-paved iterations showcase meticulously grain-set stones flush against 18k yellow, rose, or white gold channels, demanding expert loupe inspection under 40x magnification.'
        ]
      },
      {
        h2: 'Microscopic Hallmark & Stamp Verification',
        paragraphs: [
          'Authentic pre-owned Cartier Love bracelets bear laser-engraved or stamped hallmarks inside the oval band. Look for the 750 purity mark (denoting 18k gold), the individual serial number matching the accompanying certificate, and French or Swiss master maker marks.',
          'Counterfeit pieces often display rounded font edges, incorrect screw thread depths, or improper gold weight tolerances. Our gemmologists inspect every piece for hallmark sharpness and alloy composition.'
        ]
      }
    ],
    featuredProductIds: [],
    relatedCollectionSlug: 'cartier',
    relatedCollectionName: 'Cartier Collection'
  },
  {
    id: 'best-rolex-under-15000',
    slug: 'best-collectible-rolex-watches-under-15000-eur',
    category: 'INVESTMENT & COLLECTING',
    title: 'Best Collectible Pre-Owned Rolex References Under €15,000 in 2026',
    seoTitle: 'Best Collectible Rolex References Under €15,000',
    seoDescription: 'Discover the top collectible pre-owned Rolex references under €15,000 in 2026. Compare Datejust 41, Explorer 36, and Submariner No-Date valuation and wearability.',
    primaryKeyword: 'best collectible Rolex references under 15000 EUR',
    secondaryKeywords: ['investment grade pre-owned Rolex Europe', 'best entry level pre-owned Rolex models', 'pre-owned Rolex Datejust vs Explorer'],
    h1: 'Best Collectible Pre-Owned Rolex References Under €15,000 in 2026',
    subheadline: 'Navigating stabilized 2026 secondary market pricing to acquire iconic steel and two-tone Rolex references with strong long-term value retention.',
    author: 'Aurelia & Crown Editorial & Workshop Team',
    datePublished: '2026-03-05',
    dateModified: '2026-03-12',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Navigating stabilized 2026 secondary market pricing to acquire iconic steel and two-tone Rolex references with strong long-term value retention.',
    sections: [
      {
        h2: 'Rolex Datejust 41 (Ref. 126300) — Blue & Slate Dials',
        paragraphs: [
          'The modern Oystersteel Datejust 41 equipped with the in-house Calibre 3235 remains the definitive daily luxury sports timepiece. Offering a 70-hour power reserve and exceptional shock resistance, references in mint condition trade comfortably within the €9,000–€12,000 bracket.',
          'Sunburst blue and slate grey dial variations continue to command the highest secondary liquidity across European collector circles.'
        ]
      },
      {
        h2: 'Rolex Explorer 36 (Ref. 124270) & Air-King',
        paragraphs: [
          'For purists appreciating traditional proportions, the 36mm Explorer Ref. 124270 returns to the classic dimensions of the historic reference 1016 while incorporating modern Chromalight luminescence and solid link bracelets.',
          'At price points between €7,500 and €9,500, these tool watches represent peerless everyday versatility.'
        ]
      },
      {
        h2: 'Rolex Submariner No-Date (Ref. 124060 / 14060M)',
        paragraphs: [
          'The symmetrical No-Date Submariner is hailed by horologists as the purest distillation of Hans Wilsdorf\'s dive watch philosophy. Clean dial geometry without a Cyclops lens creates timeless aesthetic balance.',
          'Browse our curated inventory or schedule a private salon viewing in Geneva, Paris, London, or Munich to inspect our live watch selections.'
        ]
      }
    ],
    featuredProductIds: [
      'ac-rolex-rolex-datejust-31mm-factory-rose-d',
      'ac-rolex-rolex-cosmograph-daytona-bi-metal-'
    ],
    relatedCollectionSlug: 'rolex',
    relatedCollectionName: 'Rolex Collection'
  },
  {
    id: 'unheated-gemstones-guide',
    slug: 'unheated-vs-heated-gemstones-ssef-gubelin-gia-guide',
    category: 'GEMMOLOGY & EXPERTISE',
    title: 'Unheated vs. Heated Sapphires & Emeralds: Reading SSEF, Gübelin & GIA Reports',
    seoTitle: 'Unheated vs Heated Gemstones: SSEF, Gübelin & GIA Guide',
    seoDescription: 'Learn how to read SSEF, Gübelin, and GIA gemstone reports. Understand the value difference between unheated sapphires, Colombian emeralds, and enhanced stones.',
    primaryKeyword: 'unheated vs heated sapphire value SSEF Gubelin',
    secondaryKeywords: ['GIA vs SSEF gemstone certificate', 'unheated Colombian emerald investment', 'high jewellery gemmological report guide'],
    h1: 'Unheated vs. Heated Sapphires & Emeralds: Reading SSEF, Gübelin & GIA Reports',
    subheadline: 'Why fewer than 1% of natural corundum and beryl escape thermal or clarity enhancement—and how top Swiss laboratories determine six-figure valuations.',
    author: 'Aurelia & Crown Editorial & Workshop Team',
    datePublished: '2026-03-07',
    dateModified: '2026-03-12',
    readTime: '9 min read',
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Why fewer than 1% of natural rubies, sapphires, and emeralds escape thermal or clarity enhancement—and how Swiss laboratory dossiers determine valuations.',
    sections: [
      {
        h2: 'What Thermal & Clarity Treatments Actually Do',
        paragraphs: [
          'Over 95% of mined sapphires and rubies undergo low- or high-temperature heating to dissolve silk inclusions and intensify color saturation. While treated stones are legitimate decorative gems, completely unheated specimens possessing natural crystallization command exponential price premiums.',
          'Similarly, emeralds from Muzo or Chivor (Colombia) frequently undergo traditional cedarwood oil impregnation to stabilize surface-reaching fissures. Minor or insignificant oil notations maintain collector value far superior to heavily resin-filled stones.'
        ]
      },
      {
        h2: 'Decoding Swiss & International Lab Dossiers',
        paragraphs: [
          'When acquiring high-jewellery masterpieces, demand origin reports issued by premier institutions such as the SSEF (Swiss Gemmological Institute), Gübelin Gem Lab, or GIA. Look for explicit phrasing such as "No indications of thermal enhancement" (NTE) or "Natural corundum, origin: Kashmir / Burma / Ceylon".',
          'Explore our signed and high fine jewellery vault for certified gemstones backed by rigorous laboratory provenance.'
        ]
      }
    ],
    featuredProductIds: [],
    relatedCollectionSlug: 'jewellery',
    relatedCollectionName: 'Fine Jewellery Collection'
  },
  {
    id: 'patek-ap-authentication',
    slug: 'pre-owned-patek-philippe-audemars-piguet-authentication-guide',
    category: 'HAUTE HORLOGERIE',
    title: 'Buying Pre-Owned Patek Philippe & Audemars Piguet in Europe: Certificate of Origin & Extract Guide',
    seoTitle: 'Pre-Owned Patek Philippe & Audemars Piguet Guide',
    seoDescription: 'Master pre-owned Patek Philippe and Audemars Piguet authentication in Europe. Learn to verify Certificates of Origin, Archive Extracts, and Tapisserie dials.',
    primaryKeyword: 'pre-owned Patek Philippe certificate of origin guide',
    secondaryKeywords: ['buy authenticated Audemars Piguet Europe', 'Patek Philippe Extract from the Archives', 'Audemars Piguet Royal Oak authentication'],
    h1: 'Buying Pre-Owned Patek Philippe & Audemars Piguet in Europe: Certificate of Origin & Extract Guide',
    subheadline: 'Essential provenance standards when acquiring Holy Trinity timepieces on the European secondary market.',
    author: 'Aurelia & Crown Editorial & Workshop Team',
    datePublished: '2026-03-10',
    dateModified: '2026-03-12',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85',
    excerpt: 'Key provenance standards when acquiring Holy Trinity timepieces (Patek Philippe Calatrava/Nautilus and Audemars Piguet Royal Oak) on the European secondary market.',
    sections: [
      {
        h2: 'Patek Philippe Certificate of Origin vs. Extract from the Archives',
        paragraphs: [
          'The original factory Certificate of Origin issued at the time of first retail sale is the holy grail of Patek Philippe provenance. If misplaced, an official Geneva Extract from the Archives confirms production year, movement caliber, and case material for vintage pieces over ten years old.',
          'Our horologists verify movement serial numbers against archives to ensure absolute mechanical authenticity.'
        ]
      },
      {
        h2: 'Insured European Delivery & Salon Handover',
        paragraphs: [
          'Aurelia & Crown provides fully insured, customs-cleared EUR delivery across the EU, UK, and Switzerland, alongside private courier handovers at our European salons.',
          'Browse our Patek Philippe collection and Audemars Piguet collection for exceptional Holy Trinity acquisitions.'
        ]
      }
    ],
    featuredProductIds: [],
    relatedCollectionSlug: 'watches',
    relatedCollectionName: 'Watches Collection'
  }
];
