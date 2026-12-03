// Real AiVass guide products — sourced from /api/guides on the live site (2026-08-10)
// DO NOT edit names, slugs, descriptions or prices without confirming against live Stripe products.
// Purchase CTAs request a fresh Stripe Checkout Session from /api/checkout-session.
// Product and price IDs stay server-side; this file is display content only.
// Hero images generated 2026-08-10 — stored in public/images/

export interface Guide {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  searchTitle: string;
  searchDescription: string;
  evidenceExample?: { question: string; answer: string };
  description: string;
  priceCents: number;
  pageCount: number;
  isBundle: boolean;
  category: string;
  sampleSlug?: string;            // /samples/${sampleSlug}-sample.pdf
  heroImage: string;              // filename from public/images/
  heroAlt: string;                // descriptive alt text
  heroTagline?: string;           // one-sentence purchase-driving line shown in the hero
  heroPosition?: string;          // CSS object-position for the hero crop (default "center 18%")
  audience: string;               // who this guide is for
  learningPoints: string[];       // what the reader will learn
  relatedGuides: string[];        // slugs of related guides (shown at bottom of detail page)
}

export const GUIDE_CATALOG = {
  title: "EB-1A Evidence Guides by Profession",
  description: "Compare the EB-1A Master Guide with five evidence guides for founders, artists, athletes, educators and scientists. Preview individual guides or explore the complete collection.",
  intro: "Start with the Master Guide to organize a petition across fields. Choose a profession-specific guide for examples drawn from your work, or get all six PDFs in the complete collection.",
};

export const GUIDES: Guide[] = [
  {
    id: "53fa96ea-f9cd-4e6b-8d84-b53af5a92ce8",
    slug: "eb1a-master",
    name: "EB-1A Master Guide",
    subtitle: "The Strategic Evidence Framework",
    searchTitle: "EB-1A Criteria and Evidence Checklist: Master Guide",
    searchDescription: "Plan an EB-1A evidence portfolio across fields. Preview the 52-page Master Guide to organizing exhibits, reviewing the criteria and structuring a petition narrative.",
    evidenceExample: {
      question: "How do I start an EB-1A evidence checklist?",
      answer: "Choose one achievement. Record the date, your role, the document that verifies it and the fact a reader can check. For a judging invitation, for example, save the invitation and the organizer’s confirmation that you completed the review. Use a separate row for each claim.",
    },
    shortDescription: "The complete strategic playbook for your EB-1A petition — 52 pages",
    description:
      "The complete strategic playbook for building an EB-1A petition: how adjudicators evaluate the 10 criteria, how to structure your evidence portfolio, and how to frame a winning narrative — across every field of endeavor.",
    priceCents: 9900,
    pageCount: 52,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-master",
    heroImage: "guide-hero-eb1a-master.jpg",
    heroAlt: "Architectural blueprint spread across a refined desk — representing the strategic architecture of an EB-1A petition",
    audience: "Self-petitioners across all fields preparing an EB-1A extraordinary ability petition.",
    learningPoints: [
      "How USCIS adjudicators evaluate each of the 10 criteria",
      "How to build and structure your evidence portfolio",
      "How to frame a winning narrative across any field of endeavor",
      "The strategic architecture behind a complete, coherent petition",
    ],
    relatedGuides: ["eb1a-business", "eb1a-arts", "eb1a-athletics"],
  },
  {
    id: "9097abd9-96dc-4533-af0b-9cd006ce120a",
    slug: "eb1a-business",
    name: "EB-1A for Business Leaders",
    subtitle: "The Founder's Evidence Blueprint",
    searchTitle: "EB-1A Evidence Guide for Founders and Executives",
    searchDescription: "Explore how the 44-page business guide covers funding rounds, revenue impact, board roles and press coverage when organizing EB-1A evidence. Read a sample.",
    evidenceExample: {
      question: "How can a founder document their role in a funding round?",
      answer: "Start with the dated financing announcement and mark which facts it establishes about the company. Then identify a record that explains your own contribution, such as a named investor statement or a dated board record. Keep company results and your individual role in separate evidence notes.",
    },
    shortDescription: "EB-1A evidence blueprint for founders & executives — 44 pages",
    description:
      "A field-specific EB-1A guide for founders, executives, and operators: translating funding rounds, revenue impact, press, board roles, and industry influence into the evidence categories USCIS recognises.",
    priceCents: 7900,
    pageCount: 44,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-business",
    heroImage: "guide-hero-eb1a-business.jpg",
    heroAlt: "Executive leader in a refined strategic workspace — representing the authority and vision required for EB-1A Business Leader petitions",
    audience: "Founders, executives, and operators seeking an EB-1A extraordinary ability green card.",
    learningPoints: [
      "How to translate funding rounds and revenue impact into criterion evidence",
      "Mapping press coverage, board roles and speaking engagements to specific criteria",
      "Building the founder narrative USCIS recognises as extraordinary",
      "The evidence categories most commonly used by business leaders",
    ],
    relatedGuides: ["eb1a-master", "eb1a-science"],
  },
  {
    id: "1349a4d7-123b-4159-801e-36a2ca63e819",
    slug: "eb1a-arts",
    name: "EB-1A for Artists & Creators",
    subtitle: "Proof of Brilliance",
    searchTitle: "EB-1A Evidence Guide for Artists and Creators",
    searchDescription: "Preview a 43-page EB-1A guide for artists, performers and designers. Explore ways to document exhibitions, sales records, press coverage and creative recognition.",
    evidenceExample: {
      question: "How can an artist document a juried exhibition?",
      answer: "Save the catalog entry naming your work, the venue’s exhibition announcement and the selection details. If a review discusses a group show, mark the passage about your own contribution. A reader should be able to identify the work, the venue and the date from the records.",
    },
    shortDescription: "EB-1A evidence guide for artists & creators — 43 pages",
    description:
      "A field-specific EB-1A guide for artists, designers, performers, and creators: exhibitions, commercial success, press, distinguished reputation, and how creative careers map onto the 10 criteria.",
    priceCents: 7900,
    pageCount: 43,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-arts",
    heroImage: "guide-hero-eb1a-artists.jpg",
    heroAlt: "Artist working in a contemporary studio with natural light — representing creative work as extraordinary ability evidence",
    audience: "Artists, designers, performers, and creative practitioners of all disciplines.",
    learningPoints: [
      "How exhibitions, sales records and press coverage map to the 10 criteria",
      "Building a distinguished reputation case from gallery and commercial history",
      "How creative careers translate into evidence USCIS understands",
      "Documentation strategies for subjective creative achievement",
    ],
    relatedGuides: ["eb1a-master", "eb1a-education"],
  },
  {
    id: "6fb3a66a-944e-4109-aa0c-5bd93407683e",
    slug: "eb1a-athletics",
    name: "EB-1A for Athletes & Coaches",
    subtitle: "Podium to Permanence",
    searchTitle: "EB-1A Evidence Guide for Athletes and Coaches",
    searchDescription: "Explore how to organize rankings, championship records, team selections and coaching achievements. Preview the 45-page EB-1A guide for athletes and coaches.",
    evidenceExample: {
      question: "How can athletes and coaches document a competition result?",
      answer: "Pair the official result with the event date, competition level and category. For a coach, add a roster or federation record showing whom you coached during that season. This lets a reader trace the connection between the result and your role.",
    },
    shortDescription: "EB-1A evidence guide for athletes & coaches — 45 pages",
    description:
      "A field-specific EB-1A guide for athletes and coaches: rankings, championships, national team selection, media coverage, and turning athletic achievement into a green-card-ready evidence portfolio.",
    priceCents: 7900,
    pageCount: 45,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-athletics",
    heroImage: "guide-hero-eb1a-athletes.jpg",
    heroAlt: "Elite athlete in a moment of focused preparation on court — representing performance excellence and extraordinary ability",
    heroTagline: "Organize competition results, rankings and records of your coaching role.",
    audience: "Professional and elite athletes and coaches across all sports and disciplines.",
    learningPoints: [
      "How rankings, championships and national team selection translate to EB-1A criteria",
      "Building a media and recognition evidence portfolio from athletic achievement",
      "Coaching credentials, high-performance program leadership, and critical role evidence",
      "The most common mistakes athletes make on EB-1A petitions",
    ],
    relatedGuides: ["eb1a-master", "eb1a-education"],
  },
  {
    id: "f1c7a439-8a02-40f1-9466-a0981acf0bf3",
    slug: "eb1a-education",
    name: "EB-1A for Educators",
    subtitle: "The Academic Authority",
    searchTitle: "EB-1A Evidence Guide for Educators and Professors",
    searchDescription: "Preview a 47-page guide to documenting curriculum influence, teaching innovation, judging and publications for an EB-1A evidence portfolio in education.",
    evidenceExample: {
      question: "How can a professor document adoption of a curriculum?",
      answer: "Keep the original dated syllabus, a record of authorship and materials from the department or institution that adopted it. Describe what changed, where it was used and which record supports each statement. Separate adoption by others from delivery in your own classroom.",
    },
    shortDescription: "EB-1A evidence guide for educators — 47 pages",
    description:
      "A field-specific EB-1A guide for educators and academic leaders: teaching innovation, curriculum influence, awards, judging, publications, and building authority evidence beyond citation counts.",
    priceCents: 7900,
    pageCount: 47,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-education",
    heroImage: "guide-hero-eb1a-educators.jpg",
    heroPosition: "center 42%",
    heroAlt: "Professor in a university library surrounded by reference volumes — representing scholarly authority and educational impact",
    audience: "Educators, professors, curriculum leaders, and academic administrators.",
    learningPoints: [
      "How to document teaching innovation and curriculum influence as evidence",
      "Using awards, judging and publications beyond raw citation counts",
      "Building the authority narrative expected by adjudicators",
      "Evidence strategies for academics who publish less than research-focused peers",
    ],
    relatedGuides: ["eb1a-master", "eb1a-science"],
  },
  {
    id: "fb3ebf0f-0c2f-4d8b-b9fb-05abae0836e4",
    slug: "eb1a-science",
    name: "EB-1A for Scientists",
    subtitle: "The Researcher's Blueprint",
    searchTitle: "EB-1A Evidence Guide for Scientists and Researchers",
    searchDescription: "Explore peer review, citations, patents and original research contributions in this 44-page EB-1A evidence guide for scientists. Read a sample before buying.",
    evidenceExample: {
      question: "How can a researcher explain impact beyond a citation count?",
      answer: "Select one independent paper that uses your method. Mark the passage explaining how the authors applied it and link both publications. For peer review, keep a dated completion record and protect confidential manuscript content. These examples document different aspects of the work.",
    },
    shortDescription: "EB-1A evidence guide for scientists & researchers — 44 pages",
    description:
      "A field-specific EB-1A guide for scientists and researchers: publications, citations, peer review, original contributions, and framing research impact so adjudicators see extraordinary ability.",
    priceCents: 7900,
    pageCount: 44,
    isBundle: false,
    category: "Extraordinary Ability",
    sampleSlug: "eb1a-science",
    heroImage: "guide-hero-eb1a-scientists.jpg",
    heroAlt: "Scientist studying research data at a precise laboratory bench — representing discovery and intellectual authority",
    audience: "Scientists, researchers, and research engineers across all scientific fields.",
    learningPoints: [
      "How to frame research impact beyond raw citation numbers",
      "Peer review service, editorial roles, and original contribution evidence",
      "Documentation strategies for patent holders and applied researchers",
      "How lab leadership, funding and interdisciplinary impact build the case",
    ],
    relatedGuides: ["eb1a-master", "eb1a-education"],
  },
];

export const BUNDLE: Guide = {
  id: "02e1ddea-7179-4ef8-87fc-d66345048d8a",
  slug: "eb1a-complete",
  name: "The Complete EB-1A Collection",
  subtitle: "All 6 guides — every field, one framework",
  searchTitle: "Complete EB-1A Evidence Guide Collection",
  searchDescription: "Compare the complete 275-page PDF collection, including the EB-1A Master Guide and five guides covering business, arts, athletics, education and science.",
  shortDescription: "All 6 EB-1A guides at a bundle discount — 275 pages total",
  description:
    "The full library: the Master Guide plus all five field-specific guides (Business, Arts, Athletics, Education, Science). Every download is personalised to you and delivered instantly after purchase.",
  priceCents: 24900,
  pageCount: 275,
  isBundle: true,
  category: "Extraordinary Ability",
  heroImage: "guide-hero-eb1a-master.jpg",
  heroAlt: "Complete EB-1A collection — six guides, one strategic architecture",
  audience: "Anyone who wants comprehensive coverage of every EB-1A field and criterion.",
  learningPoints: [
    "The Master Guide: all 10 criteria and the full evidentiary framework",
    "Five field-specific guides for Business, Arts, Athletics, Education, and Science",
    "275 pages of strategic guidance, delivered instantly as PDF downloads",
  ],
  relatedGuides: [],
};

export function guideSampleUrl(slug: string): string {
  return `${import.meta.env.BASE_URL}samples/${slug}-sample.pdf`;
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}
