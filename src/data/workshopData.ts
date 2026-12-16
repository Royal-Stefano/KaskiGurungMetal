export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  materials: string[];
  leadTime: string;
  benefits: { title: string; detail: string }[];
  process: { step: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category:
    | 'Gates & Fencing'
    | 'Steel Trusses & Canopies'
    | 'Custom Metal Furniture'
    | 'Staircases, Grills & Welding';
  clientType: 'Hospitality' | 'Residential' | 'Commercial' | 'Industrial';
  location: string;
  material: string;
  finish: string;
  dimensions: string;
  duration: string;
  scope: string[];
  image: string;
  gallery: string[];
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  project: string;
  image: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  category: 'General' | 'Materials & Pricing' | 'Service Area' | 'Warranty & Repairs';
  question: string;
  answer: string;
}

export const COMPANY_INFO = {
  name: 'Kaski Gurung Metal Workshop',
  shortName: 'Kaski Gurung',
  tagline: 'Your Fabrication Partner',
  establishedBS: '2058 B.S.',
  establishedAD: '2001 A.D.',
  yearsExperience: '25+',
  address: '17 Pokhara, Pardi / Kaski / Gandaki / Nepal',
  plusCode: '5XVF+JFC, Pokhara 33700, Nepal',
  phoneDisplay: '+977-9846049394',
  phoneHref: 'tel:+9779846049394',
  whatsappHref: 'https://wa.me/9779846049394',
  email: 'info@kaskigurungmetal.com',
  hours: 'Sun – Fri: 7:00 AM – 6:30 PM | Sat: By Appointment',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Kaski+Gurung+Metal+Workshop,+5XVF%2BJFC,+Pokhara+33700,+Nepal&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=5XVF%2BJFC+Pokhara+33700+Nepal',
};

export const HERO_SLIDES = [
  {
    id: 'quality',
    badge: 'FOCUSED ON QUALITY',
    title: 'Crafting Strength and Style in Metal',
    subtitle:
      'We forge client trust into lasting structures, backed by over two decades of local expertise in Pokhara, superior metal quality, and guaranteed long-term satisfaction.',
    image: '/images/kaski-gurung-workshop-facility-pardi-pokhara.jpg',
    imageAlt: 'Kaski Gurung Metal Workshop facility in Pardi, Pokhara',
    ctaLabel: 'Explore Our Services',
    ctaTo: '/services',
  },
  {
    id: 'mastery',
    badge: 'DECADES OF MASTERY • EST. 2001',
    title: 'Rooted in Pokhara, Defined by Precision.',
    subtitle:
      'Equipped with a 3000W CNC Fiber Laser, 160T Hydraulic Press Brake, and 200°C Powder Coating Oven—delivering custom engineering built for Nepal’s terrain and climate.',
    image: '/images/raycus-3000w-cnc-fiber-laser-pokhara.jpg',
    imageAlt: 'Raycus 3000W CNC Fiber Laser cutting precision metal panels in Pokhara',
    ctaLabel: 'Get an Instant Estimate',
    ctaTo: '/contact#estimator',
  },
];

export const MACHINERY = [
  {
    name: 'Raycus 3000W CNC Fiber Laser',
    spec: 'High-Precision Sheet & Motif Cutting',
    type: 'Fiber Laser',
    envelope: '3000 × 1500 mm',
    tolerance: '±0.10 mm',
    image: '/images/raycus-3000w-cnc-fiber-laser-pokhara.jpg',
  },
  {
    name: '160T Hydraulic Press Brake',
    spec: 'Heavy-Gauge Bending & Forming',
    type: 'CNC Forming',
    envelope: '3200 mm bed',
    tolerance: '±0.25°',
    image: '/images/hydraulic-press-brake-160t-pokhara.jpg',
  },
  {
    name: '200°C Powder Coating Oven',
    spec: 'Weatherproof Baked Enamel Finish',
    type: 'Thermal Curing',
    envelope: '4500 × 2200 mm',
    tolerance: '200 °C ±2°',
    image: '/images/powder-coating-oven-200c-pokhara.jpg',
  },
  {
    name: 'Argon TIG & MIG Welding',
    spec: 'Stainless Steel, Aluminum & Brass',
    type: 'Multi-Alloy TIG',
    envelope: 'SS 304 / Brass / Al',
    tolerance: 'Zero porosity',
    image: '/images/argon-tig-mig-welding-pokhara.jpg',
  },
];

export const STATS = [
  { value: '25+', label: 'Years of Experience', sub: 'Serving Pokhara since 2001' },
  { value: '49+', label: 'Fabrication Methods', sub: 'Custom gates to heavy trusses' },
  { value: '99+', label: 'Happy Clients', sub: 'Homes, hotels & commercial' },
  { value: '99.9%', label: 'Client Satisfaction', sub: 'Built for multi-decade durability' },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'metal-fabrication',
    title: 'Custom Metal Fabrication',
    shortTitle: 'Metal Fabrication',
    tagline: 'Tailored architectural and functional metalwork built to exact site measurements.',
    summary:
      'Precision cutting, bending, forming, and assembly for residential, hospitality, and commercial projects across Kaski.',
    description:
      'Every property in Pokhara has unique dimensions, slope grades, and aesthetic goals. Our custom metal fabrication service transforms raw mild steel, galvanized iron, and architectural alloys into precision-fitted fixtures—ranging from custom compound gates and window security frames to bespoke commercial signage structures and heavy utility racks.',
    image: '/images/hydraulic-press-brake-160t-pokhara.jpg',
    materials: ['Mild Steel (MS)', 'Galvanized Iron (GI)', 'Wrought Iron', 'Aluminum Profiles'],
    leadTime: '5 – 14 days depending on complexity',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'Heavy-gauge steel stock and anti-rust primer treatments engineered for Pokhara’s monsoon humidity.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Sealed weld seams and weather-resistant epoxy or polyurethane coatings prevent premature corrosion.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Load-tested joints and reinforced corner gussets ensure zero sagging over years of daily use.',
      },
      {
        title: 'End-to-End Service',
        detail: 'From on-site laser/tape measurement in Pokhara to workshop fabrication and final installation.',
      },
      {
        title: 'Local Expertise',
        detail: '25+ years understanding local building codes, soil/compound conditions, and Nepali architectural tastes.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'Every piece is dry-fitted and inspected in our Pardi workshop before arriving at your site.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Site Consultation & Measurement',
        detail: 'We visit your site in Pokhara or review your architectural drawings to take exact millimeter measurements.',
      },
      {
        step: '02',
        title: 'Design, Material & Fabrication',
        detail: 'You approve the design, gauge thickness, and finish; our master fabricators cut, form, and weld in-house.',
      },
      {
        step: '03',
        title: 'Installation & Finishing',
        detail: 'We install on-site, verify alignment and hardware smoothness, and apply final protective coats.',
      },
    ],
    faqs: [
      {
        question: 'Can I bring my own gate or grill design photo?',
        answer:
          'Yes! You can share a photo, sketch, or architectural CAD drawing, and we will adapt the proportions and steel thickness to fit your exact opening.',
      },
      {
        question: 'What steel thickness do you recommend for residential gates?',
        answer:
          'For main compound gates we typically recommend 16-gauge to 14-gauge hollow sections with solid MS flat bars or laser-cut plates for rigidity.',
      },
      {
        question: 'Do you apply rust-proof primer before delivery?',
        answer:
          'Every mild steel and wrought iron piece receives thorough grinding, degreasing, and red-oxide or zinc-phosphate anti-rust priming before topcoat.',
      },
      {
        question: 'How long does a custom fabrication order take?',
        answer:
          'Standard grills and railings take 5–7 days; custom Maharaja gates or multi-floor commercial jobs take 10–21 days.',
      },
    ],
  },
  {
    slug: 'steel-fabrication',
    title: 'Steel Fabrication',
    shortTitle: 'Steel Fabrication',
    tagline: 'Heavy-duty structural trusses, sheds, Mezzanine floors, and commercial steelwork.',
    summary:
      'Engineered steel beams, roof trusses, warehouse frames, and rolling shutter housings built for maximum load capacity.',
    description:
      'Our steel fabrication division serves contractors, hotels, warehouses, and industrial facilities across Gandaki Province. We fabricate clear-span roof trusses, H-beam and I-beam columns, mezzanine decks, staircase stringers, and heavy-duty industrial platforms with strict adherence to alignment and weld penetration standards.',
    image: '/images/industrial-warehouse-peb-pokhara.jpg',
    materials: ['Structural MS I-Beams', 'Square & Rectangular Hollow Sections (SHS/RHS)', 'Angle & Channel Iron', 'Chequered Steel Plate'],
    leadTime: '1 – 4 weeks by tonnage',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'Engineered to withstand seismic loads, high wind speeds, and heavy roof spans.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Industrial zinc-rich priming protects trusses and exterior beams against oxidation.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Full-penetration structural welds and gusseted bracing at critical load nodes.',
      },
      {
        title: 'End-to-End Service',
        detail: 'Material sourcing, workshop pre-fabrication, crane/rigging coordination, and site erection.',
      },
      {
        title: 'Local Expertise',
        detail: 'Trusted by contractors in Pokhara Industrial Area, Lakeside, and surrounding highways.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'Jig-assembled truss modules ensure fast, accurate bolting and welding on site.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Load & Span Assessment',
        detail: 'We review structural drawings, span widths, and roofing material loads with your engineer or contractor.',
      },
      {
        step: '02',
        title: 'Workshop Truss Assembly',
        detail: 'Beams and trusses are precision-cut, jig-aligned, and welded under controlled workshop conditions.',
      },
      {
        step: '03',
        title: 'Erection & Alignment',
        detail: 'Our crew erects and anchors the steelwork on site, checking plumb, level, and weld integrity.',
      },
    ],
    faqs: [
      {
        question: 'Do you fabricate roof trusses for commercial halls and warehouses?',
        answer:
          'Yes, we build both pitched and flat-span trusses for warehouses, futsal arenas, banquet halls, and factory sheds.',
      },
      {
        question: 'Can you add a steel mezzanine floor inside an existing shop or warehouse?',
        answer:
          'Yes, steel mezzanine decks with chequered plate or cement-board flooring are one of our most popular commercial upgrades.',
      },
      {
        question: 'Do you work with civil contractors on multi-month builds?',
        answer:
          'Absolutely. We regularly partner with Pokhara contractors on phased schedules and transparent per-kg or lump-sum billing.',
      },
      {
        question: 'What grade of structural steel do you use?',
        answer:
          'We source certified Indian and Nepali standard IS 2062 structural steel sections from trusted suppliers.',
      },
    ],
  },
  {
    slug: 'structural-residential-fabrication',
    title: 'Structural & Residential Fabrication',
    shortTitle: 'Residential Fabrication',
    tagline: 'Security grills, balcony railings, spiral staircases, and rooftop canopies.',
    summary:
      'Safe, stylish, and precision-fitted metal elements for modern Nepali homes, apartments, and villas.',
    description:
      'Protect and elevate your home without compromising natural light or architectural elegance. We design and install window security grills, stainless steel and MS balcony railings, space-saving spiral staircases, parking shades, and rooftop pergolas tailored to modern Pokhara residences.',
    image: '/images/ss-glass-balustrade-pokhara.jpg',
    materials: ['SS 304 Stainless Steel', 'Mild Steel', 'Toughened Glass Clamps', 'Polycarbonate & UPVC Roofing'],
    leadTime: '4 – 12 days',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'Rust-free SS 304 for exterior balconies and heavy powder-coated or painted MS for grills.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Smooth ground welds and seamless joints make cleaning effortless.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Child-safe bar spacing and rock-solid anchor bolting into concrete slabs and pillars.',
      },
      {
        title: 'End-to-End Service',
        detail: 'Measurement, custom design preview, clean installation with minimal home disruption.',
      },
      {
        title: 'Local Expertise',
        detail: 'Designs suited to Pokhara’s lakeside breeze, heavy rainfall, and mountain-view balconies.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'Custom-measured for every window, stair tread, and terrace corner.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Home Walkthrough',
        detail: 'We measure all windows, balconies, and staircases and discuss child-safety and style preferences.',
      },
      {
        step: '02',
        title: 'Precision Fabrication',
        detail: 'Grills and railings are fabricated in our workshop with smooth, snag-free weld finishing.',
      },
      {
        step: '03',
        title: 'Clean Installation',
        detail: 'Fast, tidy anchor installation and final touch-up painting at your residence.',
      },
    ],
    faqs: [
      {
        question: 'Which is better for exterior balconies: Stainless Steel 304 or Mild Steel?',
        answer:
          'SS 304 requires almost zero repainting in Pokhara’s rain, while Mild Steel offers more ornamental freedom and lower upfront cost when properly primed.',
      },
      {
        question: 'Can you build space-saving spiral staircases for rooftops?',
        answer:
          'Yes, we custom-fabricate compact spiral and L-shaped steel staircases with anti-slip treads.',
      },
      {
        question: 'Do you install glass-and-steel railings?',
        answer:
          'Yes, we fabricate stainless steel balusters and handrails ready for toughened glass panels.',
      },
      {
        question: 'How securely are window grills anchored?',
        answer:
          'We use deep masonry holdfasts or heavy-duty expansion anchor bolts depending on whether your walls are brick or RCC.',
      },
    ],
  },
  {
    slug: 'specialized-metal-products',
    title: 'Specialized Metal Products',
    shortTitle: 'Specialized Products',
    tagline: 'Signature Maharaja Gates, CNC/ornate panels, and heritage-inspired metalwork.',
    summary:
      'Bespoke statement gates, decorative courtyard screens, and custom-forged architectural centerpieces.',
    description:
      'Kaski Gurung Metal Workshop is renowned across Pokhara for our signature Maharaja Gates—grand entrance statements combining heavy security with intricate scrollwork, geometric motifs, and bronze or gold-leaf accents. We also craft custom temple/monastery fixtures, decorative privacy screens, and heavy-duty sliding gate tracks.',
    image: '/images/royal-maharaja-gate-pokhara.jpg',
    materials: ['Heavy Wrought Iron', 'CNC-Cut MS Plate', 'Brass & Bronze Accents', 'Heavy-Duty Bearing Hinges'],
    leadTime: '12 – 25 days',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'Oversized pivot bearings and reinforced bottom rails prevent gate sag even on 14-foot spans.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Multi-stage automotive-grade primers and weatherproof metallic finishes.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Solid-core security backed by heavy lockboxes and tamper-resistant hinges.',
      },
      {
        title: 'End-to-End Service',
        detail: 'Custom motif selection, pillar hinge alignment, and optional motorized sliding track prep.',
      },
      {
        title: 'Local Expertise',
        detail: 'Over two decades crafting Pokhara’s most recognizable residential and hotel entrance gates.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'Balanced weight distribution so even massive gates swing smoothly with one hand.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Design & Motif Selection',
        detail: 'Choose from our Maharaja Gate portfolio or collaborate on a one-of-a-kind pattern.',
      },
      {
        step: '02',
        title: 'Artisanal Forging & Assembly',
        detail: 'Scrollwork, rosettes, and CNC panels are forged, fitted, and welded by senior craftsmen.',
      },
      {
        step: '03',
        title: 'Pillar Alignment & Handover',
        detail: 'We hang and balance the gate, test latch tolerances, and apply final accent detailing.',
      },
    ],
    faqs: [
      {
        question: 'What makes a Maharaja Gate different from a standard gate?',
        answer:
          'Maharaja Gates feature heavier frame gauges, bespoke ornate scrollwork or laser-cut panels, oversized bearing hinges, and premium metallic accent finishes.',
      },
      {
        question: 'Can a Maharaja Gate be fitted with an automatic motor later?',
        answer:
          'Yes! We can fabricate sliding Maharaja Gates with a pre-aligned gear rack channel so automation can be added anytime.',
      },
      {
        question: 'Do you match the gate color to my house exterior?',
        answer:
          'Yes, we finish gates in matte black, charcoal, antique bronze, copper-patina, or custom exterior shades.',
      },
      {
        question: 'Can you create matching pedestrian wicket doors inside the main gate?',
        answer:
          'Yes, integrated side doors with flush latches are a standard option on wide compound gates.',
      },
    ],
  },
  {
    slug: 'advanced-welding',
    title: 'Advanced Welding',
    shortTitle: 'Advanced Welding',
    tagline: 'Precision TIG, MIG, Arc, Stainless Steel, Copper, Brass & Aluminum welding.',
    summary:
      'Specialized multi-metal joining for hygienic, decorative, and high-strength applications.',
    description:
      'Not all metals can be joined with standard stick welding. Our workshop is equipped for TIG, MIG, and specialized brazing/welding on stainless steel (SS 304/316), aluminum, copper, brass, and cast iron. Whether it is a commercial kitchen counter in Lakeside, a polished handrail, or a cracked machinery housing, we deliver clean, distortion-free beads.',
    image: '/images/argon-tig-mig-welding-pokhara.jpg',
    materials: ['Stainless Steel (304 / 316)', 'Aluminum Alloys', 'Copper & Brass', 'Cast Iron & Tool Steel'],
    leadTime: 'Same-day to 5 days',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'Gas-shielded TIG/MIG welds prevent porosity and oxidation inside the weld seam.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Polished stainless welds resist rust, staining, and food-grade bacterial buildup.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Controlled heat input prevents warping on thin-gauge sheets and precision parts.',
      },
      {
        title: 'End-to-End Service',
        detail: 'In-shop precision welding plus portable on-site welding support across Pokhara.',
      },
      {
        title: 'Local Expertise',
        detail: 'Trusted by Lakeside hotels, bakeries, workshops, and vehicle/machinery owners.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'Mirror-buffed or brushed finishes that blend seamlessly with surrounding metal.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Alloy & Joint Inspection',
        detail: 'We identify the exact base metal and select the matching filler rod and shielding gas.',
      },
      {
        step: '02',
        title: 'Precision TIG / MIG Welding',
        detail: 'Controlled amperage welding ensures deep fusion with minimal spatter or distortion.',
      },
      {
        step: '03',
        title: 'Pickling, Buffing & QC',
        detail: 'Welds are cleaned, passivated or brushed to match the original metal surface.',
      },
    ],
    faqs: [
      {
        question: 'Do you weld stainless steel kitchen equipment and hotel railings?',
        answer:
          'Yes, we use argon-shielded TIG welding for hygienic, food-safe stainless steel joints and mirror-polished railings.',
      },
      {
        question: 'Can you repair copper or brass decorative items and fittings?',
        answer:
          'Yes, we perform specialized copper and brass brazing/welding for architectural, culinary, and cultural pieces.',
      },
      {
        question: 'Do you offer on-site mobile welding in Pokhara?',
        answer:
          'Yes, for heavy gates, trusses, or fixed structures that cannot be moved, our mobile welding team comes to your site.',
      },
      {
        question: 'How do you prevent thin stainless steel from warping?',
        answer:
          'We use low-heat pulse TIG techniques, copper backing bars, and tack-sequence clamping.',
      },
    ],
  },
  {
    slug: 'repair-renovate',
    title: 'Repair & Renovate',
    shortTitle: 'Repair & Renovate',
    tagline: 'Fast restoration for sagging gates, rusted grills, broken hinges, and old steelwork.',
    summary:
      'Extend the life of your existing metalwork with structural reinforcement, hinge replacement, and full rust restoration.',
    description:
      'You do not always need a brand-new gate or railing. If your compound gate is dragging on the ground, hinges have snapped, window grills have rusted at the base, or your shutter track is jammed, our Repair & Renovate team responds quickly across Pokhara to restore strength, smooth operation, and fresh appearance.',
    image: '/images/raw-welded-slat-gate-construction-pokhara.jpg',
    materials: ['Heavy-Duty Ball-Bearing Hinges', 'Replacement MS/SS Sections', 'Rust Converters & Epoxy Primers', 'New Lockboxes'],
    leadTime: 'Same-day emergency or 1 – 3 days',
    benefits: [
      {
        title: 'Long-Term Durability',
        detail: 'We cut out rusted sections and weld in fresh heavy-gauge steel rather than hiding rust under paint.',
      },
      {
        title: 'Reduced Maintenance',
        detail: 'Upgrading to sealed ball-bearing hinges eliminates squeaking and binding.',
      },
      {
        title: 'High Structural Integrity',
        detail: 'Re-anchoring loose posts and reinforcing bent frames restores full security.',
      },
      {
        title: 'End-to-End Service',
        detail: 'On-site inspection, mobile welding repair, grinding, and fresh primer/paint.',
      },
      {
        title: 'Local Expertise',
        detail: 'Rapid response across Pardi, Lakeside, New Road, Birauta, and Mahendrapul.',
      },
      {
        title: 'Perfect Fit Guarantee',
        detail: 'We test alignment, latch clearance, and wheel tracks before signing off.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Damage Assessment',
        detail: 'Send us a photo on WhatsApp or book a quick visit so we can inspect hinges, tracks, or rust.',
      },
      {
        step: '02',
        title: 'On-Site or Workshop Repair',
        detail: 'Minor hinge/weld fixes happen on-site; major gate straightening is done in our Pardi shop.',
      },
      {
        step: '03',
        title: 'Prime, Paint & Test',
        detail: 'Repaired areas are ground smooth, rust-primed, painted, and tested for effortless movement.',
      },
    ],
    faqs: [
      {
        question: 'My compound gate is scraping the driveway—can you fix it without replacing the whole gate?',
        answer:
          'Yes! Usually replacing worn hinges with heavy-duty bearing hinges and re-aligning the frame solves scraping completely.',
      },
      {
        question: 'How fast can you come for an urgent broken gate or lock repair?',
        answer:
          'Within Pokhara Valley we typically schedule urgent security repairs the same day or next morning.',
      },
      {
        question: 'Can you modify an old swing gate into a sliding gate?',
        answer:
          'In many cases, yes—we can reinforce the frame, install V-groove rollers, and lay a steel ground track.',
      },
      {
        question: 'Do you repaint old rusted grills as part of renovation?',
        answer:
          'Yes, we wire-brush/grind off loose scale, apply anti-rust primer, and finish with two coats of enamel.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    code: 'KG-01',
    title: 'Bespoke Automotive Lounge & SS Patio',
    category: 'Custom Metal Furniture',
    clientType: 'Hospitality',
    location: 'Lakeside, Pokhara',
    material: '16G Cold-Rolled MS Sheet & SS 304',
    finish: '2K Automotive Crimson & Brushed Stainless',
    dimensions: '1,850 × 920 × 840 mm',
    duration: '18 Days',
    scope: ['Hand Sheet Forming', 'TIG & MIG Welding', '2K Automotive Paint', 'SS Balustrade'],
    image: '/images/projects/vintage-car-sofa-red.jpg',
    gallery: [
      '/images/projects/vintage-car-sofa-red.jpg',
      '/images/projects/vintage-car-sofa-patio-railing.jpg',
      '/images/projects/vintage-car-sofa-frame.jpg',
    ],
    description:
      'Custom-sculpted steel vintage car-front lounge finished in automotive crimson, paired with a brushed SS 304 terrace balustrade.',
  },
  {
    id: 'proj-2',
    code: 'KG-02',
    title: 'Perimeter Security Fence & Spear Finials',
    category: 'Gates & Fencing',
    clientType: 'Residential',
    location: 'Pokhara Valley',
    material: 'IS 2062 Mild Steel Box & Flat Bar',
    finish: 'Zinc-Phosphate Primer & Gold-Tipped Enamel',
    dimensions: '42 m Perimeter · 2.1 m Height',
    duration: '10 Days',
    scope: ['Lattice Fabrication', 'Forged Finials', 'Entry Canopy', 'Site Anchoring'],
    image: '/images/projects/compound-fence-finished.jpg',
    gallery: [
      '/images/projects/compound-fence-finished.jpg',
      '/images/projects/compound-fence-gold-spears.jpg',
      '/images/projects/compound-fence-before.jpg',
    ],
    description:
      'Full residential boundary security system featuring diamond-lattice steel panels, gold-tipped spear finials, and an integrated entry canopy.',
  },
  {
    id: 'proj-3',
    code: 'KG-03',
    title: 'Clear-Span Rooftop Truss & Terrace Canopy',
    category: 'Steel Trusses & Canopies',
    clientType: 'Commercial',
    location: 'Pokhara, Kaski',
    material: 'Structural MS Truss & CGI Roofing',
    finish: 'Red Oxide Anti-Rust & Weatherproof Coat',
    dimensions: '14.5 m Clear Span · 110 m²',
    duration: '14 Days',
    scope: ['Load Calculation', 'Truss Assembly', 'Crane/Hoist Erection', 'Perimeter Guardrail'],
    image: '/images/projects/rooftop-terrace-canopy-finished.jpg',
    gallery: [
      '/images/projects/rooftop-terrace-canopy-finished.jpg',
      '/images/projects/rooftop-truss-sheeted.jpg',
      '/images/projects/rooftop-truss-erection-1.jpg',
      '/images/projects/rooftop-truss-erection-2.jpg',
    ],
    description:
      'Engineered rooftop steel truss built for Pokhara wind and monsoon loads, complete with colour-coated roofing and perimeter terrace guardrails.',
  },
  {
    id: 'proj-4',
    code: 'KG-04',
    title: 'Heritage Black Automotive Lounge Sofa',
    category: 'Custom Metal Furniture',
    clientType: 'Hospitality',
    location: 'Pokhara',
    material: 'Formed MS Shell & Chrome Trim',
    finish: 'Jet Black Gloss Coat & Tufted Leather',
    dimensions: '1,780 × 880 × 820 mm',
    duration: '16 Days',
    scope: ['Bodywork Forming', 'Electrical Headlights', 'Chrome Detailing', 'Custom Upholstery'],
    image: '/images/projects/vintage-car-sofa-black.jpg',
    gallery: [
      '/images/projects/vintage-car-sofa-black.jpg',
      '/images/projects/vintage-car-sofa-frame.jpg',
    ],
    description:
      'Hospitality statement seating crafted from formed mild-steel bodywork with integrated headlights, chrome trim, and bespoke leather cushioning.',
  },
  {
    id: 'proj-5',
    code: 'KG-05',
    title: 'Four-Story Residential Rooftop Frame',
    category: 'Steel Trusses & Canopies',
    clientType: 'Residential',
    location: 'Pokhara-17',
    material: 'Heavy SHS Columns & Pitched Truss',
    finish: 'Epoxy Zinc Primer & Slate Topcoat',
    dimensions: '12.0 × 9.5 m · 4th Floor Terrace',
    duration: '15 Days',
    scope: ['Baseplate Anchoring', 'SHS Column Welding', 'Pitched Roof Truss', 'Sheet Cladding'],
    image: '/images/projects/completed-house-rooftop-truss.jpg',
    gallery: [
      '/images/projects/completed-house-rooftop-truss.jpg',
      '/images/projects/multi-story-rooftop-frame.jpg',
      '/images/projects/corrugated-roof-sheet-truss.jpg',
    ],
    description:
      'Elevated structural terrace framing and pitched weatherproof roofing installed atop a four-story residential building.',
  },
  {
    id: 'proj-6',
    code: 'KG-06',
    title: 'Exterior Steel Spiral Staircase',
    category: 'Staircases, Grills & Welding',
    clientType: 'Residential',
    location: 'Pokhara',
    material: 'Rolled MS Stringer & Chequered Plate',
    finish: 'Anti-Corrosion Primer & Charcoal Enamel',
    dimensions: '1,400 mm Diameter · 3.4 m Rise',
    duration: '9 Days',
    scope: ['Helical Rolling', 'Anti-Slip Treads', 'Baluster Alignment', 'Slab Anchoring'],
    image: '/images/projects/outdoor-spiral-staircase.jpg',
    gallery: ['/images/projects/outdoor-spiral-staircase.jpg'],
    description:
      'Compact architectural spiral staircase with continuous rolled steel stringers and slip-resistant treads for exterior rooftop access.',
  },
  {
    id: 'proj-7',
    code: 'KG-07',
    title: 'Driveway Canopy & Custom Entry Gate',
    category: 'Gates & Fencing',
    clientType: 'Residential',
    location: 'Pokhara',
    material: 'MS Rectangular Hollow & Polycarbonate',
    finish: 'Weather-Shield Coat & Satin Blue',
    dimensions: '5.2 m Span · 2.4 m Clearance',
    duration: '7 Days',
    scope: ['Cantilever Framing', 'Polycarbonate Glazing', 'Swing Gate Hinges', 'Latch Hardware'],
    image: '/images/projects/porch-canopy-blue-gate.jpg',
    gallery: ['/images/projects/porch-canopy-blue-gate.jpg'],
    description:
      'Weather-shielded steel portico with polycarbonate glazing paired with a custom-fabricated residential entry gate and perimeter grill.',
  },
  {
    id: 'proj-8',
    code: 'KG-08',
    title: 'Architectural Steel & Timber Table Frames',
    category: 'Custom Metal Furniture',
    clientType: 'Hospitality',
    location: 'Pokhara',
    material: 'Heavy MS Box Section (75×50 mm)',
    finish: 'Sandblasted Matte Black Powder Coat',
    dimensions: '2,400 × 1,000 × 760 mm',
    duration: '5 Days',
    scope: ['Mitred Joint Welding', 'Grind-Flush Seams', 'Leveling Feet', 'Matte Coat'],
    image: '/images/projects/live-edge-table-steel-legs.jpg',
    gallery: [
      '/images/projects/live-edge-table-steel-legs.jpg',
      '/images/projects/steel-stone-cafe-table.jpg',
    ],
    description:
      'Precision-welded geometric steel bases and cafe table frames engineered to support heavy solid-wood and stone tabletops.',
  },
  {
    id: 'proj-9',
    code: 'KG-09',
    title: 'Heavy-Gauge Steel Seating Frames',
    category: 'Custom Metal Furniture',
    clientType: 'Commercial',
    location: 'Pardi-17, Pokhara',
    material: '2.0 mm MS Square Tube',
    finish: 'Red Oxide Primer & Gloss Black Enamel',
    dimensions: 'Modular 1800 mm & 750 mm Units',
    duration: '6 Days',
    scope: ['Jigged Frame Welding', 'Surface Grinding', 'Primer Sealing', 'Gloss Enamel'],
    image: '/images/projects/steel-bench-gloss-black.jpg',
    gallery: [
      '/images/projects/steel-bench-gloss-black.jpg',
      '/images/projects/steel-bench-primer.jpg',
      '/images/projects/steel-chair-welding-shop.jpg',
    ],
    description:
      'Commercial-grade welded steel bench and lounge frames treated with anti-corrosion primer and high-gloss protective enamel.',
  },
  {
    id: 'proj-10',
    code: 'KG-10',
    title: 'Commercial Collapsible Security Gate',
    category: 'Gates & Fencing',
    clientType: 'Commercial',
    location: 'Pokhara',
    material: 'MS Channel Tracks & Riveted Lattice',
    finish: 'Industrial Metallic Grey Enamel',
    dimensions: '4.6 × 2.8 m Clear Opening',
    duration: '6 Days',
    scope: ['Top/Bottom Tracks', 'Riveted Scissor Mesh', 'Dual Padlock Hasps', 'Site Fitting'],
    image: '/images/projects/collapsible-accordion-gate.jpg',
    gallery: [
      '/images/projects/collapsible-accordion-gate.jpg',
      '/images/projects/shop-counter-security-grill.jpg',
    ],
    description:
      'Heavy-duty folding accordion steel shutter and storefront security grill engineered for smooth operation and high perimeter security.',
  },
  {
    id: 'proj-11',
    code: 'KG-11',
    title: 'Structural I-Beam & Baseplate Fabrication',
    category: 'Staircases, Grills & Welding',
    clientType: 'Industrial',
    location: 'Pardi-17, Pokhara',
    material: 'IS 2062 ISMB I-Beams & 16 mm Plates',
    finish: 'Structural Mill Scale & Shop Primer',
    dimensions: 'ISMB 250 · 16 mm Gusset Plates',
    duration: '5 Days',
    scope: ['Full-Penetration Welds', 'Gusset Stiffeners', 'Bolt-Hole Drilling', 'Squareness Check'],
    image: '/images/projects/structural-ibeam-weld.jpg',
    gallery: [
      '/images/projects/structural-ibeam-weld.jpg',
      '/images/projects/workshop-steel-truss-beams.jpg',
      '/images/projects/workshop-steel-stock.jpg',
    ],
    description:
      'Full-penetration structural steel I-beam and anchor baseplate welding for commercial columns and long-span roof trusses.',
  },
  {
    id: 'proj-12',
    code: 'KG-12',
    title: 'Industrial Mesh Enclosures & Exhaust Flues',
    category: 'Staircases, Grills & Welding',
    clientType: 'Commercial',
    location: 'Pokhara',
    material: 'Expanded Steel Mesh & 18G Duct Sheet',
    finish: 'Heat-Resistant Aluminum & Satin Enamel',
    dimensions: 'Custom Modular Bays & 9 m Flue',
    duration: '4 Days',
    scope: ['Mesh Frame Welding', 'Lockable Doors', 'Flue Seam Fabrication', 'Roof Guy-Wiring'],
    image: '/images/projects/expanded-mesh-storage-rack.jpg',
    gallery: [
      '/images/projects/expanded-mesh-storage-rack.jpg',
      '/images/projects/rooftop-exhaust-chimneys.jpg',
    ],
    description:
      'Custom lockable expanded-metal utility cages and high-rise commercial kitchen exhaust chimneys fabricated to site specs.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Ramesh Thapa',
    role: 'Homeowner, Lakeside',
    project: 'Custom Maharaja Gate',
    image: '/images/royal-maharaja-gate-pokhara.jpg',
    quote:
      'We needed a custom Maharaja Gate for our new home in Lakeside. Kaski Gurung Metal Works delivered a masterpiece—the detailing is incredible, and the structure feels rock solid. Truly the best metal workshop in Pokhara.',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Bimal Gurung',
    role: 'Local Resident, Pardi',
    project: 'Compound Gate Repair',
    image: '/images/projects/porch-canopy-blue-gate.jpg',
    quote:
      'Our old compound gate hinge broke suddenly. Their team came quickly and fixed it using advanced welding on the same day. The repair is practically invisible and stronger than before.',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'Sanjay Poudel',
    role: 'Contractor, Pokhara Industrial Area',
    project: 'Commercial Steel Trusses & Railings',
    image: '/images/projects/rooftop-terrace-canopy-finished.jpg',
    quote:
      'As a contractor, I rely on timely and reliable steel fabrication. Kaski Gurung always meets deadlines with clean structural trusses and railings. Their local expertise is unmatched.',
    rating: 5,
  },
  {
    id: 't-4',
    name: 'Mrs. Shrestha',
    role: 'Business Owner, New Road',
    project: 'Custom Aluminum & Steel Partitions',
    image: '/images/projects/shop-counter-security-grill.jpg',
    quote:
      'They built custom aluminum and steel partitions and door frames for our New Road showroom. The installation was super clean, fast, and priced fairly.',
    rating: 5,
  },
];

export interface SectorItem {
  id: string;
  name: string;
  share: string;
  parts: string;
}

export interface InsightItem {
  id: string;
  category: 'Guide' | 'Insight' | 'Report';
  date: string;
  readTime: string;
  title: string;
  summary: string;
  image: string;
  body: string[];
}

export const SECTORS: SectorItem[] = [
  {
    id: 'residential',
    name: 'Residential Homes & Villas',
    share: '38%',
    parts: 'Maharaja gates, CNC mandala panels, security grills, SS 304 balconies',
  },
  {
    id: 'hospitality',
    name: 'Hotels & Lakeside Resorts',
    share: '24%',
    parts: 'Rooftop dining trusses, glass balustrades, custom facade screens',
  },
  {
    id: 'commercial',
    name: 'Commercial & Showrooms',
    share: '16%',
    parts: 'Mezzanine decks, spiral staircases, aluminum & steel partitions',
  },
  {
    id: 'industrial',
    name: 'Industrial & Warehouses',
    share: '12%',
    parts: 'Clear-span PEB trusses, I-beam columns, heavy sliding gates',
  },
  {
    id: 'institutional',
    name: 'Schools & Public Buildings',
    share: '6%',
    parts: 'Perimeter fencing, safety handrails, covered walkway canopies',
  },
  {
    id: 'repairs',
    name: 'Restoration & Field Welding',
    share: '4%',
    parts: 'Bearing hinge upgrades, rust cutouts, motorized track retrofits',
  },
];

export const INSIGHTS: InsightItem[] = [
  {
    id: 'ins-1',
    category: 'Guide',
    date: 'Nov 2026',
    readTime: '4 min read',
    title: 'Mild Steel vs. GI vs. SS 304: Choosing Metal for Pokhara’s Monsoon',
    summary:
      'How humidity, zinc coating, and Argon TIG welding affect 15-year maintenance costs on gates and railings.',
    image: '/images/ss-glass-balustrade-pokhara.jpg',
    body: [
      'Pokhara receives some of the heaviest seasonal rainfall in Nepal, which puts exterior gates, balcony railings, and rooftop trusses under constant moisture stress.',
      'For heavy compound gates and structural trusses, IS 2062 Mild Steel or factory-galvanized GI hollow sections provide high rigidity at a practical cost—provided every weld seam is ground smooth, zinc-primed, and baked at 200°C.',
      'For exposed balcony balustrades and exterior handrails where zero repainting is desired, Stainless Steel 304 joined with Argon-shielded TIG welding eliminates surface rust permanently.',
    ],
  },
  {
    id: 'ins-2',
    category: 'Insight',
    date: 'Oct 2026',
    readTime: '3 min read',
    title: 'Why 200°C Powder Coating Outlasts Hand-Brushed Enamel Paint',
    summary:
      'Inside our Pardi curing oven: how electrostatic powder bonding seals weld seams against oxidation.',
    image: '/images/powder-coating-oven-200c-pokhara.jpg',
    body: [
      'Traditional hand-brushed enamel paint leaves microscopic pinholes at corners and weld beads where monsoon moisture creeps underneath.',
      'In our Pardi workshop, electrostatic powder coating wraps around every edge evenly before entering our 200°C curing oven for 20 minutes, forming a cross-linked polymer shell that resists chipping, UV fading, and rust.',
    ],
  },
  {
    id: 'ins-3',
    category: 'Guide',
    date: 'Sep 2026',
    readTime: '5 min read',
    title: 'Preparing Gate Pillars & Tracks Before Ordering a Maharaja Gate',
    summary:
      'Anchor plate sizing, conduit routing for sliding motors, and clearance tolerances for 14-foot spans.',
    image: '/images/royal-maharaja-gate-pokhara.jpg',
    body: [
      'A 14-foot Maharaja Gate can weigh over 350 kg. Proper RCC pillar reinforcement and embedded steel anchor plates prevent gate sag for decades.',
      'If you plan to add an automatic sliding motor now or in the future, routing a 25mm electrical conduit to the pillar base before driveway concreting saves costly cutting later.',
    ],
  },
  {
    id: 'ins-4',
    category: 'Report',
    date: 'Aug 2026',
    readTime: '4 min read',
    title: 'Inside Our 3000W Raycus CNC Fiber Laser & 160T Press Brake Workflow',
    summary:
      'How digital nesting and hydraulic bending deliver ±0.1 mm repeatability on custom architectural panels.',
    image: '/images/raycus-3000w-cnc-fiber-laser-pokhara.jpg',
    body: [
      'Every CNC Mandala gate and architectural privacy screen starts as a vector CAD drawing nested to minimize steel scrap.',
      'Our 3000W Raycus fiber laser cuts intricate patterns with ±0.10 mm accuracy, while our 160-ton hydraulic press brake forms crisp 90° structural channels without weakening the metal grain.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'Do you handle custom and complex architectural designs?',
    answer:
      'Yes, absolutely. Custom metal fabrication is our core strength. Whether you have a detailed architectural drawing, a reference photo of a Maharaja Gate, or just a rough sketch, our team will engineer and craft it to your exact dimensions and style.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'What are your main areas of metal specialization?',
    answer:
      'We specialize in Custom Metal Fabrication, Structural Steel Trusses & Sheds, Residential Gates, Grills & Railings, Signature Maharaja Gates, Advanced TIG/MIG Welding (Stainless Steel, Copper, Brass, Aluminum), and On-Site Gate/Grill Repair & Renovation.',
  },
  {
    id: 'faq-3',
    category: 'Service Area',
    question: 'Do you serve areas outside of the Pokhara Valley?',
    answer:
      'Yes! While our workshop is located in Pardi, Pokhara-17, we regularly take on fabrication and installation projects across Kaski and neighboring districts in Gandaki Province including Lekhnath, Tanahun, Syangja, and Parbat.',
  },
  {
    id: 'faq-4',
    category: 'Materials & Pricing',
    question: 'How do you calculate pricing for gates, grills, and steelwork?',
    answer:
      'Pricing depends on the metal type (Mild Steel, Galvanized Iron, or SS 304), gauge thickness, design intricacy, and total weight or square footage. You can use our Instant Estimate Calculator on the site or book a free on-site measurement for an exact written quote.',
  },
  {
    id: 'faq-5',
    category: 'Warranty & Repairs',
    question: 'Do you provide rust protection and post-installation support?',
    answer:
      'Yes. All mild steel work is ground smooth and coated with anti-rust primer before painting, and we back our structural welds and hinge alignments with dedicated local maintenance support.',
  },
  {
    id: 'faq-6',
    category: 'Service Area',
    question: 'Can your team visit my construction site for free measurements?',
    answer:
      'Yes, within Pokhara Metropolitan City we provide complimentary on-site measurement and consultation before finalizing your fabrication quote.',
  },
];
