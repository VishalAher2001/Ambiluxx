export interface ProductSubcategory {
  id: string;
  name: string;
  image: string;
  isPhotoTile: boolean;
  description: string;
}

export interface ProductCategory {
  id: string;
  number: string;
  title: string;
  queryCategory: string;
  description: string;
  homeImage?: {
    image: string;
    alt: string;
    isPhotoTile: boolean;
  };
  mainImage?: {
    image: string;
    alt: string;
    isPhotoTile: boolean;
  };
  subcategories?: ProductSubcategory[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
  homeImage: string;
  homeImageAlt: string;
  tags: string[];
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  catalogueSection: string;
  seriesUsed: string[];
  summary: string;
  details: string[];
  heroImage: string;
  heroAlt: string;
  homeImage?: string;
  homeAlt?: string;
  aspect: 'landscape' | 'wide' | 'portrait';
  gallery: ProjectGalleryItem[];
}

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
  sector: string;
}

export interface HeroSlide {
  name: string;
  tag: string;
  place: string;
  type: string;
  img: string;
  pos: string;
}

export const companyInfo = {
  brandName: 'AMBILUX',
  legalName: 'Ambient Works',
  leader: 'Dharmesh Lad',
  tagline: 'Customised lighting to match your design vision',
  motto: 'Let us illuminate your world with a touch of magic',
  phone: '+91 9819 55 29 29',
  phoneHref: 'tel:+919819552929',
  email: 'sales@ambilux.in',
  emailHref: 'mailto:sales@ambilux.in',
  website: 'www.ambilux.in',
  address:
    'Ambient Works, Unit No.-28, Ground Floor, New Sonal Industrial Estate, New Link Rd, Malad (W), Mumbai-400064, Maharashtra, India.',
  shortAddress: 'Malad (W), Mumbai 400064, India',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=New+Sonal+Industrial+Estate+New+Link+Rd+Malad+West+Mumbai+400064',
  gstNo: '27ABAPL0454C1ZB',
  logoDark: '/assets/logo/ambilux-logo-dark.webp',
};

export const editorialCopy = {
  manifesto:
    "At Ambient Works, we're more than just an architectural lighting solutions provider; we're a passionate collective of lighting enthusiasts committed to illuminating your vision from concept to completion.",
  legacyParagraphs: [
    'Our rich legacy, honed alongside renowned brands, has gifted us a deep understanding of both local and international markets. This ensures we possess the right tools — and artistry — to transform your dreams into luminous reality.',
    'We source only top-tier OEMs, each item handpicked and subjected to stringent quality assessments, ensuring exceptional products deliver successful project execution.',
    'Led by Dharmesh Lad, we focus on a customer-centric approach, meticulously tailoring solutions that precisely align with your diverse needs. We delve into the heart of each project, understanding your architectural vision and translating it into stunning illumination. This commitment to excellence extends beyond design.',
  ],
  mission:
    'To illuminate possibilities by seamlessly merging innovation, quality, and customer-centric solutions, reinventing the lighting experience globally.',
  vision:
    'To be the beacon of trust and innovation, setting unparalleled standards in the lighting industry while fostering lasting relationships through unwavering commitment and ingenuity.',
  experientialHeading:
    'Beyond lighting fixtures, Ambient Works offers expertise in experiential design, crafting atmospheres that resonate with your vision.',
  experientialBody: [
    "Whether it's the functional elegance of COB spot lights and cylinder lights, acoustic lights, the dynamic artistry of geometric shapes and linear profiles, or the warm ambience of decorative pieces like table lamps, floor lamps, and chandeliers, we have the expertise to bring your vision to life.",
    'We believe in the successful execution of each project, and our collaboration with international brands ensures we have the ideal solution for any requirement.',
  ],
  casambiNote:
    'Fixtures powered by Casambi technology (Bluetooth) — tunable and dimming control for responsive architectural atmospheres.',
};

export const heroSlides: HeroSlide[] = [
  {
    name: 'Architectural Atrium',
    tag: 'CUSTOMISED LIGHTING',
    place: 'Mumbai · Concept to Completion',
    type: 'Commercial & Linear',
    img: '/assets/images/hero_architectural_lobby_1794914229704.webp',
    pos: '52% 48%',
  },
  {
    name: 'Geometrical Atrium',
    tag: 'GEOMETRICAL SERIES',
    place: 'Bespoke Circular & Linear Profiles',
    type: 'Custom Ceiling Geometry',
    img: '/assets/images/geometrical_lighting_atrium_1794914230864.webp',
    pos: '50% 45%',
  },
  {
    name: 'Acoustic Comfort',
    tag: 'ACOUSTIC SERIES',
    place: 'Over 100 Felt Colours · Customisable',
    type: 'Sound-Absorbing Luminaires',
    img: '/assets/images/acoustic_lighting_lounge_1794914231260.webp',
    pos: '50% 50%',
  },
  {
    name: 'Woven Orb Atrium',
    tag: 'DECORATIVE SERIES',
    place: 'Suspended Artisanal Luminaires',
    type: 'Hospitality & Lounges',
    img: '/assets/projects/exec-04.webp',
    pos: '50% 46%',
  },
  {
    name: 'Twilight Architecture',
    tag: 'OUTDOOR SERIES',
    place: 'IP-Rated Exterior Grazing & Bollards',
    type: 'Facade & Landscape',
    img: '/assets/images/outdoor_architectural_facade_1794914230903.webp',
    pos: '50% 58%',
  },
];

export const spotlightSpaces = [
  {
    id: 'executive-lounge-linear-geometry',
    img: '/assets/projects/exec-01.webp',
    pos: '50% 50%',
    place: 'Executive Lounge & Geometry',
    meta: 'Executed Projects · Catalogue Reference 01',
    text: 'Suspended geometric linear composition paired with warm architectural perimeter wash across an executive lounge interior.',
    facts: [
      { k: 'Discipline', v: 'Geometrical' },
      { k: 'Integration', v: 'Linear + COB' },
      { k: 'Control', v: 'Casambi BLE' },
    ],
  },
  {
    id: 'woven-orb-atrium',
    img: '/assets/projects/exec-04.webp',
    pos: '50% 45%',
    place: 'Woven Orb Atrium',
    meta: 'Executed Projects · Catalogue Reference 02',
    text: 'Rhythmic array of suspended woven orb pendants paired with recessed ceiling linear runs across a collaborative atrium.',
    facts: [
      { k: 'Discipline', v: 'Decorative' },
      { k: 'Atmosphere', v: 'Warm Diffused' },
      { k: 'Pairing', v: 'Linear Tasks' },
    ],
  },
  {
    id: 'acoustic-ceiling-linear-suite',
    img: '/assets/projects/exec-12.webp',
    pos: '50% 50%',
    place: 'Acoustic Ceiling Suite',
    meta: 'Executed Projects · Catalogue Reference 06',
    text: 'Recessed linear profiles integrated directly into sound-absorbing ceiling panels alongside perimeter spot illumination.',
    facts: [
      { k: 'Discipline', v: 'Acoustic' },
      { k: 'Palette', v: '100+ Felts' },
      { k: 'Optics', v: 'Low Glare' },
    ],
  },
  {
    id: 'srv-casambi',
    img: '/assets/unique/srv-casambi-dark.webp',
    pos: '50% 48%',
    place: 'Casambi Tunable Cluster',
    meta: 'Intelligent Control · Wireless Dimming',
    text: 'Fixtures powered by Casambi technology (Bluetooth) — tunable and dimming control for responsive architectural atmospheres.',
    facts: [
      { k: 'Protocol', v: 'Casambi BLE' },
      { k: 'Scene', v: 'Tunable White' },
      { k: 'Validation', v: 'OEM Tested' },
    ],
  },
];

export const marqueeItems = [
  'Spot Lights',
  'Wall Washers',
  'Panel Series',
  'Linear Series',
  'Magnetic Profile',
  'Table Lamps',
  'Wall Lights',
  'Suspended Lights',
  'Geometrical',
  'Acoustic Luminaires',
  'Facade Lights',
  'Bollard Lights',
  'Casambi Control',
];

export const servicesData: ServiceItem[] = [
  {
    id: 'customized-lighting',
    number: '01',
    title: 'Customized Lighting',
    description:
      'We translate architectural visualizations into reality by tailoring fixtures, utilizing expertise from the industry.',
    detail:
      'From bespoke geometric linear configurations and custom-sized acoustic pendants to tailored finishes, every fixture is engineered around the spatial intent of your architecture.',
    image: '/assets/unique/srv-customized.webp',
    imageAlt: 'Custom concentric circular ceiling luminaires crafted for an architectural hospitality lounge',
    homeImage: '/assets/images/service_lighting_craft_1794914230598.webp',
    homeImageAlt: 'Bespoke architectural spotlight illuminating sculpted stone and timber surfaces',
    tags: ['Bespoke Profiles', 'Custom Finishes'],
  },
  {
    id: 'testing-validation',
    number: '02',
    title: 'Testing & Validation',
    description:
      'All our products undergo thorough verification and testing according to industry standards before being dispatched.',
    detail:
      'Handpicked from top-tier OEM partners, each luminaire is subjected to stringent quality assessments to ensure reliable performance on site.',
    image: '/assets/unique/srv-testing.webp',
    imageAlt: 'Validated linear architectural ceiling array delivering uniform illumination across a boardroom',
    homeImage: '/assets/unique/home-srv-testing.webp',
    homeImageAlt: 'Quality-tested continuous architectural linear lighting integrated along a timber ceiling',
    tags: ['Top-Tier OEMs', 'Quality Verified'],
  },
  {
    id: 'light-planning',
    number: '03',
    title: 'Light Planning',
    description:
      'We provide support for Light Planning, allowing our clients to select the appropriate fixtures.',
    detail:
      'Collaborating closely with architects, interior designers, and project teams to balance functional task illumination, visual comfort, and atmospheric warmth.',
    image: '/assets/unique/srv-planning.webp',
    imageAlt: 'Executive meeting room planned with suspended linear illumination and perimeter downlights',
    homeImage: '/assets/images/acoustic_lighting_lounge_1794914231260.webp',
    homeImageAlt: 'Acoustic pendant luminaires planned over an oak collaboration table',
    tags: ['Lux Calculation', 'Fixture Selection'],
  },
  {
    id: 'installation-support',
    number: '04',
    title: 'Installation Support',
    description:
      'Our highly experienced technical team offers assistance with installation, ensuring comprehensive after-sales service.',
    detail:
      'From concept through site commissioning and wireless Casambi dimming setup, our technical team stays engaged beyond fixture delivery.',
    image: '/assets/unique/srv-install.webp',
    imageAlt: 'Installed acoustic dome pendant lights and wall accents across a bright commercial interior',
    homeImage: '/assets/unique/home-srv-install.webp',
    homeImageAlt: 'Commissioned recessed pendant cluster and linear fixtures inside a corporate conference suite',
    tags: ['Site Commissioning', 'Casambi Setup'],
  },
];

export const productCategories: ProductCategory[] = [
  {
    id: 'commercial',
    number: '01',
    title: 'Commercial',
    queryCategory: 'Commercial Lights',
    description:
      'Architectural spot lights, wall washers, modular ceiling panels, linear profiles, and magnetic track systems engineered for visual comfort.',
    homeImage: {
      image: '/assets/unique/home-cat-commercial.webp',
      alt: 'Commercial open-plan office illuminated with architectural linear ceiling panels and baffles',
      isPhotoTile: true,
    },
    subcategories: [
      {
        id: 'com-spot-lights',
        name: 'Spot Lights',
        image: '/assets/products/hq/com-spot-lights.webp',
        isPhotoTile: true,
        description:
          'Front-opening and recessed COB architectural spot lights with adjustable aiming and dimmable optical control.',
      },
      {
        id: 'com-wall-washers',
        name: 'Wall Washers',
        image: '/assets/products/hq/com-wall-washers.webp',
        isPhotoTile: true,
        description:
          'Precision recessed and directional wall washers engineered for uniform vertical surface illumination.',
      },
      {
        id: 'com-panel-series',
        name: 'Panel Series',
        image: '/assets/products/hq/com-panel-series.webp',
        isPhotoTile: true,
        description:
          'Low-glare recessed and suspended LED ceiling panels designed for offices and conference spaces.',
      },
      {
        id: 'com-linear-series',
        name: 'Linear Series',
        image: '/assets/products/hq/com-linear-series.webp',
        isPhotoTile: true,
        description:
          'Suspended and recessed extruded aluminium linear profiles delivering continuous lines of light.',
      },
      {
        id: 'com-magnetic-profile',
        name: 'Magnetic Profile',
        image: '/assets/products/hq/com-magnetic-profile.webp',
        isPhotoTile: true,
        description:
          'Low-voltage suspended, recessed, and trimless magnetic tracks with modular clip-in light fixtures.',
      },
    ],
  },
  {
    id: 'decorative',
    number: '02',
    title: 'Decorative',
    queryCategory: 'Decorative Lights',
    description:
      'Table lamps, wall sconces, floor lamps, suspended pendants, fabric luminaires, glass pieces, and metal domes crafted for interior ambiance.',
    homeImage: {
      image: '/assets/unique/home-cat-decorative.webp',
      alt: 'Executive interior illuminated by a decorative suspended circular luminaire',
      isPhotoTile: true,
    },
    subcategories: [
      {
        id: 'dec-table-lamps',
        name: 'Table Lamps',
        image: '/assets/products/hq/dec-table-lamps.webp',
        isPhotoTile: true,
        description:
          'Warm architectural table lamps combining functional task illumination with refined surface presence.',
      },
      {
        id: 'dec-wall-lights',
        name: 'Wall Lights',
        image: '/assets/products/hq/dec-wall-lights.webp',
        isPhotoTile: true,
        description:
          'Sculptural wall sconces designed to add gentle indirect illumination and accent warmth.',
      },
      {
        id: 'dec-floor-lamps',
        name: 'Floor Lamps',
        image: '/assets/products/hq/dec-floor-lamps.webp',
        isPhotoTile: false,
        description:
          'Freestanding architectural floor lamps suited for lounges, executive cabins, and hospitality suites.',
      },
      {
        id: 'dec-suspended-lights',
        name: 'Suspended Lights',
        image: '/assets/products/hq/dec-suspended-lights.webp',
        isPhotoTile: true,
        description:
          'Minimalist suspended decorative luminaires framing dining, reception, and collaborative zones.',
      },
      {
        id: 'dec-fabric-lights',
        name: 'Fabric Lights',
        image: '/assets/products/hq/dec-fabric-lights.webp',
        isPhotoTile: true,
        description:
          'Soft-diffused fabric shade pendants bringing warm, comfortable illumination to architectural interiors.',
      },
      {
        id: 'dec-glass-lights',
        name: 'Glass Lights',
        image: '/assets/products/hq/dec-glass-lights.webp',
        isPhotoTile: true,
        description:
          'Opal glass suspended luminaires paired with precision architectural canopies.',
      },
      {
        id: 'dec-metal-dome-lights',
        name: 'Metal Dome Lights',
        image: '/assets/products/hq/dec-metal-dome-lights.webp',
        isPhotoTile: true,
        description:
          'Spun metal dome pendant lights offering warm, focused downward illumination.',
      },
    ],
  },
  {
    id: 'geometrical',
    number: '03',
    title: 'Geometrical',
    queryCategory: 'Geometrical Lights',
    description:
      'Geometrical shapes used in architectural lighting to accentuate structural features and create customisable spatial patterns across ceilings and atriums.',
    mainImage: {
      image: '/assets/products/hq/geo-main.webp',
      alt: 'AMBILUX Geometrical Lights architectural suspended geometric ceiling luminaire',
      isPhotoTile: true,
    },
  },
  {
    id: 'acoustic',
    number: '04',
    title: 'Acoustic',
    queryCategory: 'Acoustic Lights',
    description:
      'Sound-absorbing architectural luminaires available in over 100 felt colours with customisable shapes and dimensions for acoustic comfort and illumination.',
    mainImage: {
      image: '/assets/products/hq/ac-main.webp',
      alt: 'AMBILUX Acoustic Lights sound-absorbing dome pendant luminaires',
      isPhotoTile: true,
    },
  },
  {
    id: 'outdoor',
    number: '05',
    title: 'Outdoor',
    queryCategory: 'Outdoor Lights',
    description:
      'Weather-rated exterior facade projectors, wall fixtures, foot lights, inground uplights, garden luminaires, and pathway bollards.',
    homeImage: {
      image: '/assets/images/outdoor_architectural_facade_1794914230903.webp',
      alt: 'Architectural outdoor facade grazing lights, step foot lights, and pathway bollards at twilight',
      isPhotoTile: true,
    },
    subcategories: [
      {
        id: 'out-facade-lights',
        name: 'Facade Lights',
        image: '/assets/products/hq/out-facade-lights.webp',
        isPhotoTile: true,
        description:
          'High-performance exterior facade luminaires engineered to graze and highlight building elevations.',
      },
      {
        id: 'out-wall-lights',
        name: 'Wall Lights',
        image: '/assets/products/hq/out-wall-lights.webp',
        isPhotoTile: true,
        description:
          'Durable IP-rated architectural wall lights designed for exterior corridors, columns, and perimeters.',
      },
      {
        id: 'out-foot-lights',
        name: 'Foot Lights',
        image: '/assets/products/hq/out-foot-lights.webp',
        isPhotoTile: true,
        description:
          'Recessed COB step and foot lights providing safe, low-glare illumination along exterior staircases.',
      },
      {
        id: 'out-inground-lights',
        name: 'Inground Lights',
        image: '/assets/products/hq/out-inground-lights.webp',
        isPhotoTile: true,
        description:
          'Heavy-duty die-cast aluminium inground uplights built for structural and landscape accents.',
      },
      {
        id: 'out-garden-lights',
        name: 'Garden Lights',
        image: '/assets/products/hq/out-garden-lights.webp',
        isPhotoTile: true,
        description:
          'Multi-lens exterior garden fixtures crafted for planting beds, trees, and courtyard features.',
      },
      {
        id: 'out-bollard-lights',
        name: 'Bollard Lights',
        image: '/assets/products/hq/out-bollard-lights.webp',
        isPhotoTile: true,
        description:
          'Architectural pathway bollard lights offering clean, weather-resistant perimeter wayfinding.',
      },
    ],
  },
];

export const executedProjects: ProjectItem[] = [
  {
    slug: 'executive-lounge-linear-geometry',
    title: 'Executive Lounge & Linear Geometry',
    catalogueSection: 'Executed Projects · Catalogue Reference 01',
    seriesUsed: ['Geometrical Lights', 'Commercial Lights'],
    summary:
      'Suspended geometric linear composition paired with warm architectural perimeter wash across an executive lounge interior.',
    details: [
      'Customisable geometric linear configuration suspended over the seating zone.',
      'Integrated recessed perimeter illumination balanced for low-glare ambient warmth.',
    ],
    heroImage: '/assets/projects/exec-01.webp',
    heroAlt: 'Executive lounge illuminated by a custom suspended geometric linear light sculpture',
    homeImage: '/assets/unique/home-proj-1.webp',
    homeAlt: 'Interlocking geometric square ceiling profile suspended above an architectural lobby',
    aspect: 'landscape',
    gallery: [
      {
        src: '/assets/unique/proj-01-gal.webp',
        alt: 'Minimalist suspended square linear profile above curved lounge seating',
        caption: 'Continuous geometric square linear luminaire framing a collaborative seating bay.',
      },
    ],
  },
  {
    slug: 'woven-orb-atrium',
    title: 'Woven Orb Atrium Installation',
    catalogueSection: 'Executed Projects · Catalogue Reference 02',
    seriesUsed: ['Decorative Lights', 'Commercial Lights'],
    summary:
      'Rhythmic array of suspended woven orb pendants paired with recessed ceiling linear runs across a collaborative atrium.',
    details: [
      'Layered decorative suspended pendants providing warm visual rhythm across an open-grid ceiling.',
      'Supplemented by architectural linear fixtures to maintain even task illumination below.',
    ],
    heroImage: '/assets/projects/exec-04.webp',
    heroAlt:
      'Collaborative interior illuminated by suspended woven spherical pendant lights and recessed linear fixtures',
    homeImage: '/assets/unique/home-proj-2.webp',
    homeAlt: 'Suspended cluster of glowing woven mesh orb pendant lights',
    aspect: 'wide',
    gallery: [
      {
        src: '/assets/projects/exec-03.webp',
        alt: 'Conical black metal dome pendants suspended above a collaborative timber table',
        caption: 'Matte black metal dome pendants over timber worktables.',
      },
    ],
  },
  {
    slug: 'circular-ring-biophilic-lounge',
    title: 'Circular Ring & Biophilic Reception',
    catalogueSection: 'Executed Projects · Catalogue Reference 03',
    seriesUsed: ['Geometrical Lights', 'Commercial Lights'],
    summary:
      'Large-diameter suspended ring profile uniting warm hospitality seating, glazed partitions, and vertical planting.',
    details: [
      'Customisable circular architectural profile creating a unifying focal halo.',
      'Coordinated with recessed downlights for balanced illumination across timber and stone surfaces.',
    ],
    heroImage: '/assets/projects/exec-10.webp',
    heroAlt: 'Open reception lounge anchored by a large suspended circular LED ring luminaire',
    homeImage: '/assets/unique/home-proj-3.webp',
    homeAlt: 'Circular suspended architectural halo luminaire centered above a meeting room table',
    aspect: 'landscape',
    gallery: [
      {
        src: '/assets/unique/proj-03-gal.webp',
        alt: 'Hexagonal architectural ceiling luminaires illuminating a glass-enclosed reception lounge',
        caption: 'Geometric ceiling clusters coordinated across open reception seating and glass partitions.',
      },
    ],
  },
  {
    slug: 'exposed-soffit-linear-workspace',
    title: 'Exposed Soffit Linear Workspace',
    catalogueSection: 'Executed Projects · Catalogue Reference 04',
    seriesUsed: ['Commercial Lights'],
    summary:
      'Continuous suspended and recessed linear profiles integrated across exposed industrial soffits, boardrooms, and workstations.',
    details: [
      'Uniform elongated illumination aligned cleanly alongside exposed MEP services.',
      'Designed for visual consistency across corridors, open desks, and meeting rooms.',
    ],
    heroImage: '/assets/projects/exec-09.webp',
    heroAlt: 'Modern workspace with parallel suspended linear lighting fixtures under an exposed ceiling',
    homeImage: '/assets/unique/home-proj-4.webp',
    homeAlt: 'Continuous parallel linear profiles recessed along an executive conference ceiling',
    aspect: 'landscape',
    gallery: [
      {
        src: '/assets/projects/exec-06.webp',
        alt: 'Long linear luminaire suspended along a collaborative table',
        caption: 'Suspended linear run aligned to long-table workspace layout.',
      },
      {
        src: '/assets/projects/exec-07.webp',
        alt: 'Open-plan workstations illuminated by continuous linear profiles',
        caption: 'Continuous linear lines delivering uniform desk illumination.',
      },
      {
        src: '/assets/projects/exec-08.webp',
        alt: 'Executive conference room with parallel recessed linear light strips',
        caption: 'Recessed parallel linear strips inside an enclosed conference room.',
      },
    ],
  },
  {
    slug: 'hospitality-mirror-decorative-suite',
    title: 'Hospitality Mirror & Brass Globe Suite',
    catalogueSection: 'Executed Projects · Catalogue Reference 05',
    seriesUsed: ['Decorative Lights'],
    summary:
      'Warm decorative globe sconces and suspended brass pendants delivering soft, flattering architectural accents.',
    details: [
      'Backlit oval mirror compositions paired with textured glass wall sconces.',
      'Suspended opal glass globe pendants on slender brass stems framing feature wall paneling.',
    ],
    heroImage: '/assets/projects/exec-05.webp',
    heroAlt: 'Twin suspended opal glass globe pendants on slender brass rods against fluted wall paneling',
    aspect: 'portrait',
    gallery: [
      {
        src: '/assets/projects/exec-02.webp',
        alt: 'Illuminated oval mirrors flanked by textured decorative glass wall sconces',
        caption: 'Backlit mirrors paired with textured glass wall sconces.',
      },
    ],
  },
  {
    slug: 'acoustic-ceiling-linear-suite',
    title: 'Acoustic Ceiling & Linear Integration',
    catalogueSection: 'Executed Projects · Catalogue Reference 06',
    seriesUsed: ['Acoustic Lights', 'Commercial Lights'],
    summary:
      'Recessed linear profiles integrated directly into sound-absorbing ceiling panels alongside perimeter spot illumination.',
    details: [
      'Clean linear light lines embedded inside acoustic felt ceiling planes.',
      'Combines reverberation control with crisp architectural lighting geometry.',
    ],
    heroImage: '/assets/projects/exec-12.webp',
    heroAlt: 'Acoustic ceiling panel integrated with parallel recessed linear LED fixtures',
    aspect: 'landscape',
    gallery: [
      {
        src: '/assets/projects/exec-11.webp',
        alt: 'Linear pendant lights suspended over collaborative office workstations',
        caption: 'Direct-indirect linear pendants over workstation bays.',
      },
    ],
  },
  {
    slug: 'twilight-terrace-architectural-outdoor',
    title: 'Twilight Terrace & Exterior Pathway',
    catalogueSection: 'Outdoor Series · Catalogue Reference 07',
    seriesUsed: ['Outdoor Lights'],
    summary:
      'Coordinated exterior illumination pairing linear frame bollards, recessed step foot lights, and architectural wall fixtures.',
    details: [
      'Low-glare step foot lights guiding elevation changes across stone terraces.',
      'Architectural bollard luminaires and wall sconces framing outdoor living volumes.',
    ],
    heroImage: '/assets/projects/terrace-outdoor.webp',
    heroAlt:
      'Modern architectural terrace at dusk illuminated by bollard lights, recessed step lights, and exterior wall fixtures',
    aspect: 'wide',
    gallery: [],
  },
];

export const clientsList: ClientItem[] = [
  { id: 'asm', name: 'ASM', logo: '/assets/clients/asm.webp', sector: 'Enterprise Technology' },
  { id: 'elara-capital', name: 'Elara Capital', logo: '/assets/clients/elara-capital.webp', sector: 'Financial Advisory' },
  { id: 'mondelez', name: 'Mondelēz International', logo: '/assets/clients/mondelez.webp', sector: 'Global Workplace' },
  { id: 'ntt', name: 'NTT', logo: '/assets/clients/ntt.webp', sector: 'Digital Infrastructure' },
  { id: 'pharmax', name: 'Pharmax Maximum Health', logo: '/assets/clients/pharmax.webp', sector: 'Healthcare' },
  { id: 'amazon', name: 'Amazon', logo: '/assets/clients/amazon.webp', sector: 'Corporate Campus' },
  { id: 'haworth', name: 'Haworth', logo: '/assets/clients/haworth.webp', sector: 'Workspace Design' },
  { id: 'sony', name: 'Sony', logo: '/assets/clients/sony.webp', sector: 'Media & Studio' },
  { id: 'worldquant', name: 'WorldQuant', logo: '/assets/clients/worldquant.webp', sector: 'Quantitative Finance' },
  { id: 'kotak', name: 'Kotak Mahindra Bank', logo: '/assets/clients/kotak.webp', sector: 'Banking Headquarters' },
  { id: 'abbott', name: 'Abbott', logo: '/assets/clients/abbott.webp', sector: 'Life Sciences' },
  { id: 'mirae-asset', name: 'Mirae Asset Global Investments', logo: '/assets/clients/mirae-asset.webp', sector: 'Asset Management' },
  { id: 'lumina', name: 'Lumina CloudInfra', logo: '/assets/clients/lumina.webp', sector: 'Data & Cloud' },
  { id: 'spotify', name: 'Spotify', logo: '/assets/clients/spotify.webp', sector: 'Creative Studio' },
  { id: 'ekta-world', name: 'Ekta World', logo: '/assets/clients/ekta-world.webp', sector: 'Real Estate & Hospitality' },
  { id: 'zendesk', name: 'Zendesk', logo: '/assets/clients/zendesk.webp', sector: 'Enterprise SaaS' },
];
