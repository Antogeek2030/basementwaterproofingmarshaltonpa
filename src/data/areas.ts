export interface Area {
  slug: string;
  name: string;
  intro: string;
  highlights: string[];
}

export const areas: Area[] = [
  {
    slug: 'marshallton',
    name: 'Marshallton',
    intro: 'We provide basement waterproofing throughout Marshallton. From interior drains and sump systems to crawl space moisture control, we help homeowners keep lower levels dry.',
    highlights: [
      'Local service across Marshallton neighborhoods',
      'Experience with local soil and foundation conditions',
      'Clear recommendations after every inspection',
    ],
  },
  {
    slug: 'west-chester',
    name: 'West Chester',
    intro: 'West Chester homeowners rely on us for waterproofing inspections, sump pump installation, and full basement systems. We communicate clearly and work carefully in finished and unfinished spaces.',
    highlights: [
      'Coverage throughout West Chester',
      'Support for both partial and full-perimeter solutions',
      'Attention to discharge routing and backup options',
    ],
  },
  {
    slug: 'downingtown',
    name: 'Downingtown',
    intro: 'Downingtown is part of our service area for basement waterproofing and crawl space work. Whether you have seepage or want a preventive system, we respond with a practical plan.',
    highlights: [
      'Service across Downingtown communities',
      'Capability with interior and exterior approaches',
      'Flexible scheduling for homeowners',
    ],
  },
  {
    slug: 'exton',
    name: 'Exton',
    intro: 'Exton properties are within our service territory for waterproofing and drainage solutions. We help homeowners address wet basements and foundation moisture.',
    highlights: [
      'Service for Exton residents',
      'Focus on lasting drainage and sump performance',
      'Honest assessments of repair options',
    ],
  },
  {
    slug: 'westtown',
    name: 'Westtown',
    intro: 'Westtown homeowners can request waterproofing inspections, crack repair, and full system installation. We bring careful evaluation to every property.',
    highlights: [
      'Coverage for Westtown-area homes',
      'Experience with older and newer foundations',
      'Clear communication from estimate through completion',
    ],
  },
  {
    slug: 'east-bradford',
    name: 'East Bradford',
    intro: 'East Bradford residents can count on us for basement waterproofing and moisture control. We provide practical solutions for seepage, humidity, and drainage issues.',
    highlights: [
      'Convenient service for East Bradford properties',
      'Interior systems and sump solutions',
      'Respectful work in occupied homes',
    ],
  },
  {
    slug: 'chadds-ford',
    name: 'Chadds Ford',
    intro: 'Chadds Ford is within our service area for residential waterproofing. We help homeowners with perimeter drains, wall sealing, and crawl space encapsulation.',
    highlights: [
      'Service for Chadds Ford and nearby communities',
      'Support for one-time repairs and full systems',
      'Practical scheduling and clear pricing',
    ],
  },
  {
    slug: 'kennett-square',
    name: 'Kennett Square',
    intro: 'Kennett Square homeowners can request basement waterproofing including inspections, sump upgrades, and moisture control. We extend reliable service across the Marshallton region.',
    highlights: [
      'Coverage for Kennett Square properties',
      'Range of waterproofing and drainage services',
      'Focus on durable, well-documented installations',
    ],
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return areas.find((a) => a.slug === slug);
}
