import type { Subject } from '@/types';

const createChapter = (id: string, name: string, difficulty: 'sure-shot' | 'effort-based' | 'manageable') => ({
  id,
  name,
  difficulty,
  completed: false,
  completedDate: null,
  revisions: [{ date: null }, { date: null }, { date: null }],
  notes: '',
});

export const defaultSubjects: Subject[] = [
  {
    id: 'physics',
    name: 'Physics',
    color: '#448cfc',
    chapters: [
      // Sure Shot
      createChapter('ph-1', 'Units and Measurements', 'sure-shot'),
      createChapter('ph-2', 'Heat and Thermodynamics', 'sure-shot'),
      createChapter('ph-3', 'Dual Nature of Radiation', 'sure-shot'),
      createChapter('ph-4', 'Atoms and Nuclei', 'sure-shot'),
      createChapter('ph-5', 'Kinematics (Motion in a Straight Line)', 'sure-shot'),
      createChapter('ph-6', 'Motion in a Plane and Circular Motion', 'sure-shot'),
      createChapter('ph-7', 'Semiconductors', 'sure-shot'),
      createChapter('ph-8', 'Electrostatics', 'sure-shot'),
      createChapter('ph-9', 'Current Electricity', 'sure-shot'),
      createChapter('ph-10', 'Magnetic Effects of Current', 'sure-shot'),
      createChapter('ph-11', 'Electromagnetic Induction', 'sure-shot'),
      // Effort Based
      createChapter('ph-12', 'Properties of Matter', 'effort-based'),
      createChapter('ph-13', 'Geometrical Optics', 'effort-based'),
      createChapter('ph-14', 'Rotational Motion', 'effort-based'),
      createChapter('ph-15', 'Simple Harmonic Motion', 'effort-based'),
      // Manageable
      createChapter('ph-16', 'Wave Optics', 'manageable'),
      createChapter('ph-17', 'Capacitors', 'manageable'),
      createChapter('ph-18', 'Alternating Current', 'manageable'),
      createChapter('ph-19', 'Magnetic Properties of Matter', 'manageable'),
      createChapter('ph-20', 'Waves', 'manageable'),
      createChapter('ph-21', 'Gravitation', 'manageable'),
      createChapter('ph-22', 'Work, Power and Energy', 'manageable'),
      createChapter('ph-23', 'Electromagnetic Waves', 'manageable'),
      createChapter('ph-24', 'Laws of Motion', 'manageable'),
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: '#22c55e',
    chapters: [
      // Sure Shot
      createChapter('ch-1', 'Coordination Compounds', 'sure-shot'),
      createChapter('ch-2', 'Basic Organic Chemistry', 'sure-shot'),
      createChapter('ch-3', 'Thermodynamics', 'sure-shot'),
      createChapter('ch-4', 'Some Basic Concepts of Chemistry', 'sure-shot'),
      createChapter('ch-5', 'Structure of Atom', 'sure-shot'),
      createChapter('ch-6', 'Periodic Table', 'sure-shot'),
      createChapter('ch-7', 'd and f Block Elements', 'sure-shot'),
      createChapter('ch-8', 'Aldehydes, Ketones and Carboxylic Acids', 'sure-shot'),
      createChapter('ch-9', 'Electrochemistry', 'sure-shot'),
      createChapter('ch-10', 'Compounds Containing Nitrogen', 'sure-shot'),
      createChapter('ch-11', 'Chemical Bonding and Molecular Structure', 'sure-shot'),
      // Effort Based
      createChapter('ch-12', 'Chemical Kinetics', 'effort-based'),
      createChapter('ch-13', 'Nuclear Chemistry', 'effort-based'),
      createChapter('ch-14', 'Alcohols, Phenols and Ethers', 'effort-based'),
      createChapter('ch-15', 'Haloalkanes and Haloarenes', 'effort-based'),
      createChapter('ch-16', 'p Block Elements', 'effort-based'),
      createChapter('ch-17', 'Redox Reactions', 'effort-based'),
      createChapter('ch-18', 'Practical Organic Chemistry', 'effort-based'),
      // Manageable
      createChapter('ch-19', 'Biomolecules', 'manageable'),
      createChapter('ch-20', 'Hydrocarbons', 'manageable'),
      createChapter('ch-21', 'Solutions', 'manageable'),
      createChapter('ch-22', 'Equilibrium', 'manageable'),
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    color: '#f59e0b',
    chapters: [
      // Sure Shot
      createChapter('ma-1', 'Straight Line', 'sure-shot'),
      createChapter('ma-2', 'Circle', 'sure-shot'),
      createChapter('ma-3', 'Parabola', 'sure-shot'),
      createChapter('ma-4', 'Ellipse', 'sure-shot'),
      createChapter('ma-5', 'Hyperbola', 'sure-shot'),
      createChapter('ma-6', 'Matrices and Determinants', 'sure-shot'),
      createChapter('ma-7', '3D Geometry', 'sure-shot'),
      createChapter('ma-8', 'Vector Algebra', 'sure-shot'),
      createChapter('ma-9', 'Sequence and Series', 'sure-shot'),
      createChapter('ma-10', 'Binomial Theorem', 'sure-shot'),
      createChapter('ma-11', 'Definite Integration', 'sure-shot'),
      createChapter('ma-12', 'Differential Equations', 'sure-shot'),
      createChapter('ma-13', 'Applications of Derivatives', 'sure-shot'),
      createChapter('ma-14', 'Permutations and Combinations', 'sure-shot'),
      createChapter('ma-15', 'Probability', 'sure-shot'),
      // Effort Based
      createChapter('ma-16', 'Limits, Continuity and Differentiability', 'effort-based'),
      createChapter('ma-17', 'Complex Numbers', 'effort-based'),
      createChapter('ma-18', 'Indefinite Integrals', 'effort-based'),
      createChapter('ma-19', 'Inverse Trigonometric Functions', 'effort-based'),
      createChapter('ma-20', 'Trigonometric Ratios and Identities', 'effort-based'),
      // Manageable
      createChapter('ma-21', 'Sets and Relations', 'manageable'),
      createChapter('ma-22', 'Statistics', 'manageable'),
      createChapter('ma-23', 'Quadratic Equations and Inequalities', 'manageable'),
      createChapter('ma-24', 'Differentiation', 'manageable'),
    ],
  },
];

export const defaultAchievements = [
  { id: 'streak-7', name: '7 Day Streak', description: 'Study for 7 consecutive days', icon: 'flame', unlocked: false, unlockedDate: null },
  { id: 'streak-30', name: '30 Day Streak', description: 'Study for 30 consecutive days', icon: 'fire', unlocked: false, unlockedDate: null },
  { id: 'syllabus-50', name: '50% Syllabus Complete', description: 'Complete half of the total syllabus', icon: 'medal', unlocked: false, unlockedDate: null },
  { id: 'syllabus-75', name: '75% Syllabus Complete', description: 'Complete 75% of the total syllabus', icon: 'trophy', unlocked: false, unlockedDate: null },
  { id: 'syllabus-100', name: '100% Syllabus Complete', description: 'Complete the entire syllabus', icon: 'crown', unlocked: false, unlockedDate: null },
];
