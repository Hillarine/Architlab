export type ProjectPhase = "concept" | "design" | "review" | "execution" | "delivery";

export type ProjectStatus = "active" | "paused" | "completed" | "archived";

export type BTPPhase = "ESQ" | "APS" | "APD" | "PRO" | "EXE" | "DET" | "AOR";

export type ProjectVisibility = "private" | "internal" | "public";

export interface ProjectMember {
  id: string;
  name: string;
  avatar?: string;
  role: "owner" | "admin" | "editor" | "viewer";
}

export interface ProjectCardData {
  id: string;
  name: string;
  description: string;
  coverImage?: string;
  phase: BTPPhase;
  visibility: ProjectVisibility;
  status: ProjectStatus;
  members: ProjectMember[];
  totalMembers: number;
  filesCount: number;
  versionsCount: number;
  lastModified: string;
  owner: "personal" | "organization";
}

export interface Project {
  id: string;
  name: string;
  phase: ProjectPhase;
  status: ProjectStatus;
  lastModified: string;
  filesCount: number;
  color: string;
  // Extended fields
  company: string;
  description: string;
  fullDescription?: string;
  version: string;
  coverImage: string;
  images: string[];
  views: number;
  likes: number;
  rating: number;
  softwareTag: string;
  collaborators: Collaborator[];
  disciplines: string[];
  tags: string[];
  softwareStack: string[];
  comments: Comment[];
}

export interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface Comment {
  id: string;
  author: {
    name: string;
    avatar: string;
    initials?: string;
  };
  content: string;
  date: string;
  likes: number;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  website: string;
  email: string;
  memberSince: string;
  publicProjects: number;
  filesShared: number;
  badgeLevel: string;
  badgeDescription: string;
  projects: Project[];
}

export interface ActivityItem {
  id: string;
  type: "comment" | "upload" | "edit" | "create";
  title: string;
  fileName?: string;
  timestamp: string;
  projectName: string;
  iconBg: string;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Collaborator {
  id: string;
  name: string;
  avatar: string;
  role?: string;
}

export interface FilterState {
  disciplines: string[];
  phases: string[];
  tags: string[];
  sortBy: 'recent' | 'popular' | 'trending';
}


export const projects: Project[] = [
  {
    id: 'vertical-forest-pavillion',
    name: 'Vertical Forest Pavillion',
    phase: 'concept',
    status: 'active',
    lastModified: 'Oct 12, 2023',
    filesCount: 42,
    color: '#4CAF50',
    company: 'Studio Atelier Lyon',
    description: 'High-density residential complex featuring integrated bioclimatic ventilation and mass timber structural core for sustainable urban living.',
    fullDescription: `This project explores the intersection of brutalist aesthetics and coastal durability. Situated on a rugged shoreline, the Pavillion serves as both a research hub and a public observatory. The structural integrity is maintained through a series of interlocking pre-cast concrete modules, designed to withstand high saline environments and gale-force winds.

The design incorporates passive solar heating, natural ventilation corridors, and rainwater harvesting systems integrated directly into the structural framework. Each floor plate is offset by 15 degrees to maximize solar exposure while creating sheltered outdoor terraces for vegetation growth.

Structural calculations were performed using advanced FEA modeling, with particular attention to wind loading scenarios exceeding 150 km/h. The foundation system employs deep bored piles anchored into bedrock at -18m, with a reinforced concrete mat foundation distributing loads across the variable coastal geology.`,
    version: 'V1.4',
    coverImage: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=600&q=80',
      'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80',
      'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=600&q=80',
      'https://images.unsplash.com/photo-1448630360428-65456659c007?w=600&q=80',
    ],
    views: 8200,
    likes: 1200,
    rating: 4.9,
    softwareTag: 'REVIT',
    collaborators: [
      { id: '1', name: 'Jean Dupont', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80', role: 'Lead Architect' },
      { id: '2', name: 'Marie Claire', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', role: 'Structural Engineer' },
      { id: '3', name: 'Paul Martin', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80', role: 'BIM Manager' },
    ],
    disciplines: ['Architecture', 'Structural Engineering', 'Sustainable Design'],
    tags: ['Sustainable', 'Urban Design', 'BIM', 'Residential', 'Mass Timber'],
    softwareStack: ['Autodesk Revit', 'Rhino 7', 'Grasshopper', 'V-Ray'],
    comments: [
      {
        id: '1',
        author: { name: 'Marcus Thorne', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
        content: 'The way the cantilevered roof integrates with the drainage system is pure genius. Would love to see the Revit family for those custom trusses.',
        date: '2 days ago',
        likes: 24,
      },
      {
        id: '2',
        author: { name: 'Elena Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
        content: 'Exceptional use of thermal mass in the central atrium. The wind load analysis results are impressive - what safety factor did you apply for the coastal exposure?',
        date: '5 days ago',
        likes: 12,
      },
    ],
  },
  {
    id: 'port-marseille-retrofit',
    name: 'Port de Marseille Retrofit',
    phase: 'execution',
    status: 'active',
    lastModified: 'Nov 05, 2023',
    filesCount: 128,
    color: '#2196F3',
    company: 'Ingénierie Delta',
    description: 'Complete structural reinforcement and HVAC modernization of historic port warehouses into creative mixed-use spaces.',
    fullDescription: `A comprehensive retrofit project transforming century-old port warehouses into a vibrant mixed-use district. The project preserves the industrial heritage while introducing modern structural systems, energy-efficient HVAC, and seismic reinforcement.

Key engineering challenges include foundation underpinning in marine clay, steel moment frame insertion within existing masonry walls, and integration of district heating/cooling systems throughout the complex. The seismic retrofit follows Eurocode 8 provisions for existing structures, with targeted interventions to achieve a return period of 475 years.`,
    version: 'V4.2',
    coverImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80',
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80',
    ],
    views: 15600,
    likes: 2100,
    rating: 5.0,
    softwareTag: 'TEKLA',
    collaborators: [
      { id: '4', name: 'Sophie Laurent', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80', role: 'Project Director' },
      { id: '5', name: 'Ahmed Benali', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80', role: 'HVAC Engineer' },
    ],
    disciplines: ['Structural', 'HVAC', 'Heritage Conservation'],
    tags: ['Retrofit', 'Industrial', 'Heritage', 'Mixed-Use'],
    softwareStack: ['Autodesk Revit', 'Tekla Structures', 'ETABS'],
    comments: [],
  },
  {
    id: 'quantum-data-center',
    name: 'Quantum Data Center HVAC',
    phase: 'design',
    status: 'active',
    lastModified: 'Oct 29, 2023',
    filesCount: 85,
    color: '#FF9800',
    company: 'Climate Systems Corp',
    description: 'Precision cooling system blueprints for a Tier 4 data center including redundant liquid cooling loops and heat recovery systems.',
    version: 'V2.0',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      'https://images.unsplash.com/photo-1573164713712-03790a178651?w=600&q=80',
    ],
    views: 6400,
    likes: 890,
    rating: 4.8,
    softwareTag: 'REVIT MEP',
    collaborators: [
      { id: '6', name: 'Thomas Weber', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80', role: 'HVAC Lead' },
    ],
    disciplines: ['HVAC', 'Electrical Engineering', 'MEP'],
    tags: ['Data Center', 'HVAC', 'Precision Cooling', 'Energy Recovery'],
    softwareStack: ['AutoCAD MEP', 'Revit MEP', 'CFD Simulation'],
    comments: [],
  },
  {
    id: 'nordic-spine-bridge',
    name: 'Nordic Spine Pedestrian Bridge',
    phase: 'concept',
    status: 'active',
    lastModified: 'Nov 14, 2023',
    filesCount: 15,
    color: '#9C27B0',
    company: 'Helsinki Structural Lab',
    description: 'A tensioned cable-stayed pedestrian bridge exploring extreme thinness in structural concrete and composite materials.',
    version: 'V0.9',
    coverImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?w=600&q=80',
      'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80',
    ],
    views: 4200,
    likes: 560,
    rating: 4.7,
    softwareTag: 'RHINO',
    collaborators: [
      { id: '7', name: 'Elsa Virtanen', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80', role: 'Lead Designer' },
      { id: '8', name: 'Mikko Lahtinen', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&q=80', role: 'Structural Analyst' },
    ],
    disciplines: ['Structural Engineering', 'Bridge Design', 'Material Science'],
    tags: ['Bridge', 'UHPC', 'Cable-Stayed', 'Pedestrian', 'Steel'],
    softwareStack: ['LUSAS', 'Rhino 7', 'Grasshopper', 'SOFiSTiK'],
    comments: [],
  },
  {
    id: 'eco-campus-bordeaux',
    name: 'Eco-Campus Bordeaux',
    phase: 'design',
    status: 'active',
    lastModified: 'Dec 01, 2023',
    filesCount: 210,
    color: '#00BCD4',
    company: 'Atelier Vert',
    description: 'A net-zero energy university campus integrating passive house standards, photovoltaic canopies, and geothermal heating across 12 buildings.',
    version: 'V3.1',
    coverImage: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
    images: [],
    views: 11300,
    likes: 1800,
    rating: 4.9,
    softwareTag: 'REVIT',
    collaborators: [
      { id: '9', name: 'Claire Moreau', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80', role: 'Sustainability Lead' },
      { id: '10', name: 'Luc Garnier', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80', role: 'MEP Coordinator' },
      { id: '11', name: 'Nadia Petit', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80', role: 'Architect' },
    ],
    disciplines: ['Architecture', 'MEP', 'Sustainable Design'],
    tags: ['Net-Zero', 'Passive House', 'Geothermal', 'University'],
    softwareStack: ['Revit', 'DesignBuilder', 'PVsyst'],
    comments: [],
  },
  {
    id: 'lyon-metro-extension',
    name: 'Lyon Metro Line E Extension',
    phase: 'execution',
    status: 'active',
    lastModified: 'Nov 22, 2023',
    filesCount: 342,
    color: '#F44336',
    company: 'Bureau Souterrain',
    description: 'Deep tunnel boring and station design for a 14km metro extension through complex geological formations.',
    version: 'V5.7',
    coverImage: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80',
    images: [],
    views: 19800,
    likes: 3200,
    rating: 4.8,
    softwareTag: 'CIVIL 3D',
    collaborators: [
      { id: '12', name: 'Pierre Durand', avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&q=80', role: 'Tunnel Engineer' },
      { id: '13', name: 'Isabelle Roche', avatar: 'https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=100&q=80', role: 'Geotechnical Lead' },
    ],
    disciplines: ['Geotechnical', 'Structural', 'Transportation'],
    tags: ['Metro', 'Tunnel', 'Infrastructure', 'Urban Transit'],
    softwareStack: ['Plaxis', 'Civil 3D', 'Revit', 'Navisworks'],
    comments: [],
  },
];

export const userProfile: UserProfile = {
  id: 'julian-moreau',
  name: 'Julian Moreau',
  username: '@jmoreau_archit',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&q=80',
  bio: 'Senior Architect & Structural Engineer specializing in sustainable BTP workflows. I develop open-source parametric components for high-rise residential projects. Exploring the intersection of BIM and digital fabrication.',
  location: 'Lyon, France',
  website: 'atelier-moreau.xyz',
  email: 'j.moreau@architlab.pro',
  memberSince: 'January 14, 2023',
  publicProjects: 24,
  filesShared: 1200,
  badgeLevel: 'BTP Expert Level 4',
  badgeDescription: 'Consistently delivering high-quality blueprints and technical documentation.',
  projects: projects.slice(0, 3),
};

export const allDisciplines = [
  'Architecture', 'Structural', 'HVAC', 'MEP', 'Geotechnical',
  'Sustainable Design', 'Bridge Design', 'Transportation', 'Heritage Conservation',
];

export const allTags = [
  'Sustainable', 'Urban Design', 'BIM', 'Residential', 'Steel',
  'Retrofit', 'Infrastructure', 'Net-Zero', 'UHPC', 'Heritage',
];