
export const USER_ROLES = {
  SCIENTIST: 'Scientist',
  MANAGER: 'Manager',
  MISSION_ARCHITECT: 'Mission Architect',
} as const;

export type UserRole = typeof USER_ROLES[keyof typeof USER_ROLES];

export interface GraphNode {
  id: string;
  name: string;
  type: string;
  description?: string;
  val?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  type: string;
  description?: string;
}

export const MOCK_GRAPH_DATA = {
  nodes: [
    { id: 'rad-1', name: 'Gamma Radiation', type: 'Radiation Type', val: 15 },
    { id: 'rad-2', name: 'Cosmic Rays', type: 'Radiation Type', val: 18 },
    { id: 'sample-1', name: 'Mus musculus', type: 'Biological Sample', val: 12 },
    { id: 'sample-2', name: 'Homo sapiens Cells', type: 'Biological Sample', val: 14 },
    { id: 'gene-1', name: 'TP53', type: 'Gene', val: 8 },
    { id: 'gene-2', name: 'BRCA1', type: 'Gene', val: 8 },
    { id: 'exp-1', name: 'ISS Microgravity Study', type: 'Experiment', val: 20 },
    { id: 'exp-2', name: 'Deep Space Exposure', type: 'Experiment', val: 18 },
    { id: 'res-1', name: 'DNA Fragmentation', type: 'Experiment Result', val: 10 },
    { id: 'res-2', name: 'Oxidative Stress', type: 'Experiment Result', val: 12 },
    { id: 'find-1', name: 'Increased Bone Loss', type: 'Finding', val: 15 },
    { id: 'cond-1', name: 'Microgravity', type: 'Condition', val: 16 },
    { id: 'pub-1', name: 'NASA Technical Paper 608', type: 'Publication', val: 22 },
  ],
  links: [
    { source: 'rad-1', target: 'sample-1', type: 'AFFECTS', description: 'Causes mutations in tissue' },
    { source: 'rad-2', target: 'sample-2', type: 'AFFECTS' },
    { source: 'sample-1', target: 'gene-1', type: 'ASSOCIATED_WITH' },
    { source: 'sample-1', target: 'res-1', type: 'OBSERVED_IN' },
    { source: 'cond-1', target: 'find-1', type: 'CAUSES' },
    { source: 'exp-1', target: 'sample-2', type: 'INVOLVES' },
    { source: 'exp-1', target: 'cond-1', type: 'EXPOSES_TO' },
    { source: 'exp-1', target: 'res-2', type: 'RESULTED_IN' },
    { source: 'pub-1', target: 'exp-1', type: 'DESCRIBES' },
    { source: 'gene-1', target: 'res-1', type: 'AFFECTS' },
    { source: 'rad-1', target: 'exp-2', type: 'STUDIED_IN' },
  ]
};

export const MOCK_PUBLICATIONS = [
  { id: 'pub-1', title: 'Effects of Solar Particle Events on Gene Expression', author: 'Dr. Sarah Mitchell', year: 2023, tags: ['Radiation', 'Genetics'] },
  { id: 'pub-2', title: 'Microgravity and Bone Density Loss in Rodent Models', author: 'Prof. James Chen', year: 2022, tags: ['Microgravity', 'Bone Health'] },
  { id: 'pub-3', title: 'Oxidative Stress in Human Retinal Cells during ISS Missions', author: 'Dr. Elena Rossi', year: 2024, tags: ['ISS', 'Eye Health'] },
  { id: 'pub-4', title: 'Genetic Response of E. coli to Cosmic Radiation', author: 'NASA Ames Research', year: 2021, tags: ['Microbiology', 'Radiation'] },
];
