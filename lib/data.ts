import { Service, Project, ProcessStep, Stat, Value, TeamMember } from "@/types";

export const SERVICES: Service[] = [
  {
    id: "architecture-design",
    index: "01",
    icon: "Building2",
    title: "Architecture Design",
    description:
      "Buildings conceived from climate data outward — passive cooling, daylighting and material honesty replace applied ornament.",
    points: ["Bioclimatic design", "Net-zero strategy", "Material sourcing"],
  },
  {
    id: "interior-design",
    index: "02",
    icon: "Armchair",
    title: "Interior Design",
    description:
      "Interiors that extend the building's environmental logic — natural materials, low-VOC finishes, considered light.",
    points: ["Material palettes", "Lighting design", "Bespoke joinery"],
  },
  {
    id: "landscape-design",
    index: "03",
    icon: "TreePine",
    title: "Landscape Design",
    description:
      "Grading, planting and water strategy treated as one connected system, tuned to the site's existing ecology.",
    points: ["Native planting plans", "Water-sensitive design", "Site ecology surveys"],
  },
  {
    id: "urban-planning",
    index: "04",
    icon: "Map",
    title: "Urban Planning",
    description:
      "Masterplans that prioritise walkability, green corridors and density done well over density done fast.",
    points: ["Green infrastructure", "Mixed-use masterplans", "Community consultation"],
  },
  {
    id: "3d-visualization",
    index: "05",
    icon: "Box",
    title: "3D Visualization",
    description:
      "Photoreal walkthroughs and renders that let clients stand inside a decision before it's built.",
    points: ["Concept renders", "Walkthrough animation", "Material studies"],
  },
  {
    id: "construction-consultancy",
    index: "06",
    icon: "HardHat",
    title: "Construction Consultancy",
    description:
      "Regular site presence to hold quality, sequencing and craft to the standard the drawings promised.",
    points: ["Site supervision", "Contractor coordination", "Quality audits"],
  },
  {
    id: "project-management",
    index: "07",
    icon: "ClipboardList",
    title: "Project Management",
    description:
      "One point of accountability from permitting through handover, keeping budget and design intent aligned.",
    points: ["Procurement strategy", "Budget tracking", "Schedule management"],
  },
  {
    id: "sustainable-design",
    index: "08",
    icon: "Leaf",
    title: "Sustainable Design",
    description:
      "Certification strategy and lifecycle analysis woven into the design process from day one, not bolted on at the end.",
    points: ["LEED & GREENSL certification", "Carbon lifecycle analysis", "Energy modelling"],
  },
];


  export const PROJECTS: Project[] = [
  {
    id: "p1",
    slug: "meridian-eco-residence",
    title: "Meridian Eco Residence",
    location: "Colombo, Sri Lanka",
    category: "Residential",
    year: "2024",
    image: "/images/projects/meridian-eco-residence.png",
    size: "large",
  },
  {
    id: "p2",
    slug: "cinnamon-grove-pavilion",
    title: "Cinnamon Grove Pavilion",
    location: "Galle, Sri Lanka",
    category: "Hospitality",
    year: "2023",
    image: "/images/projects/cinnamon-grove-pavilion.png",
    size: "small",
  },
  {
    id: "p3",
    slug: "river-terrace-offices",
    title: "River Terrace Offices",
    location: "Kandy, Sri Lanka",
    category: "Commercial",
    year: "2023",
    image: "/images/projects/river-terrace-offices.png",
    size: "small",
  },
  {
    id: "p4",
    slug: "highland-research-campus",
    title: "Highland Research Campus",
    location: "Nuwara Eliya, Sri Lanka",
    category: "Institutional",
    year: "2022",
    image: "/images/projects/highland-research-campus.png",
    size: "large",
  },
  {
    id: "p5",
    slug: "salt-flat-visitor-centre",
    title: "Salt Flat Visitor Centre",
    location: "Hambantota, Sri Lanka",
    category: "Cultural",
    year: "2022",
    image: "/images/projects/salt-flat-visitor-centre.png",
    size: "small",
  },
  {
    id: "p6",
    slug: "willow-court-housing",
    title: "Willow Court Housing",
    location: "Negombo, Sri Lanka",
    category: "Residential",
    year: "2021",
    image: "/images/projects/willow-court-housing.png",
    size: "small",
  },

];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Site & Ecology Study",
    description:
      "We read the land first — sun paths, water flow, soil, existing vegetation — before a single line is drawn.",
  },
  {
    index: "02",
    title: "Concept & Strategy",
    description:
      "Massing, orientation and material strategy are tested together against energy and daylight performance.",
  },
  {
    index: "03",
    title: "Design Development",
    description:
      "Drawings mature alongside consultants — structural, mechanical and landscape — kept in the same conversation.",
  },
  {
    index: "04",
    title: "Documentation",
    description:
      "Construction-ready detailing that protects the design intent through procurement and tendering.",
  },
  {
    index: "05",
    title: "Construction Oversight",
    description:
      "Regular site presence to hold quality, sequencing and craft to the standard the drawings promised.",
  },
  {
    index: "06",
    title: "Handover & Review",
    description:
      "Post-occupancy review against the original performance targets, twelve months after move-in.",
  },
];

export const STATS: Stat[] = [
  { value: "15+", label: "Years of Experience" },
  { value: "120+", label: "Projects Completed" },
  { value: "35+", label: "Happy Clients" },
  { value: "8", label: "Awards Received" },
];

export const TEAM: TeamMember[] = [
  {
    name: "Ranjan Perera",
    role: "Founding Principal, Architect",
    image: "team-1",
    bio: "Ranjan founded the studio in 2007 after a decade designing low-energy housing in the UK. He leads concept design on every project the studio takes on.",
  },
  {
    name: "Nadeeka Wickramasinghe",
    role: "Director of Landscape Design",
    image: "team-2",
    bio: "Nadeeka trained as a landscape ecologist before moving into design, and leads the studio's site-ecology surveys and planting strategy.",
  },
  {
    name: "Ayesha Silva",
    role: "Head of Sustainability",
    image: "team-3",
    bio: "Ayesha runs energy modelling and certification strategy for the studio, and represents the practice on GREENSL's technical committee.",
  },
  {
    name: "Tharindu Kumara",
    role: "Senior Interior Designer",
    image: "team-4",
    bio: "Tharindu leads interiors and joinery detailing, translating the studio's material language into finished, livable spaces.",
  },
  {
    name: "Dilani Fernando",
    role: "Senior Architect",
    image: "team-5",
    bio: "Dilani leads design development and documentation on the studio's larger institutional and commercial commissions.",
  },
  {
    name: "Kavindu Jayasuriya",
    role: "Project Manager",
    image: "team-6",
    bio: "Kavindu coordinates procurement, budgets and site schedules, keeping every project's delivery aligned with its design intent.",
  },
];

export const VALUES: Value[] = [
  {
    title: "Climate first",
    description:
      "Every brief begins with the site's climate, not a floor-plan template. Orientation and airflow shape the form.",
  },
  {
    title: "Honest materials",
    description:
      "We specify what a material actually is — timber reads as timber, concrete as concrete — nothing pretending.",
  },
  {
    title: "Long-life design",
    description:
      "We design for the building's fiftieth year, not its opening photograph, favouring durability over trend.",
  },
  {
    title: "Measured, not marketed",
    description:
      "Sustainability claims are backed by energy modelling and lifecycle data, never used as decoration.",
  },
];
