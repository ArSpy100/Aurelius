import { Folder, Task } from './types';

export const initialFolders: Folder[] = [
  {
    id: 'jee-prep',
    name: 'JEE Preparation',
    icon: 'Layers',
    color: '#5E5CE6', // Indigo
    taskCount: 5,
    completedCount: 2,
  },
  {
    id: 'fitness-phys',
    name: 'Fitness & Physiology',
    icon: 'Flame',
    color: '#FF453A', // Red
    taskCount: 3,
    completedCount: 2,
  },
  {
    id: 'soft-arch',
    name: 'Software Architecture',
    icon: 'Terminal',
    color: '#30D158', // Green
    taskCount: 4,
    completedCount: 1,
  },
  {
    id: 'mental-sanc',
    name: 'Mental Sanctuary',
    icon: 'Compass',
    color: '#BF5AF2', // Violet
    taskCount: 2,
    completedCount: 2,
  },
];

export const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Review Advanced Quantum Physics Notes',
    notes: 'Focus on wave-particle duality equations and specific numerical integrations needed for mock exams.',
    folderId: 'jee-prep',
    deadline: 'Today, 18:00',
    priority: 'Urgent',
    duration: 45,
    recurring: true,
    completed: false,
    createdAt: '2026-05-23T08:00:00Z',
  },
  {
    id: 'task-2',
    title: 'Evaluate Distributed Systems Concurrency Models',
    notes: 'Draft comparison between Raft consensus and Dynamo-style vector clocks in software architecture logs.',
    folderId: 'soft-arch',
    deadline: 'Today, 21:30',
    priority: 'High',
    duration: 60,
    recurring: false,
    completed: false,
    createdAt: '2026-05-23T09:00:00Z',
  },
  {
    id: 'task-3',
    title: 'High-Intensity Anaerobic Session',
    notes: '6x 400m sprints with 90s inactive intervals representing physiological response optimization.',
    folderId: 'fitness-phys',
    deadline: 'Tomorrow, 07:00',
    priority: 'Medium',
    duration: 30,
    recurring: true,
    completed: true,
    createdAt: '2026-05-23T07:15:00Z',
  },
  {
    id: 'task-4',
    title: 'Stoic Logic Transcription & Breathwork',
    notes: 'Transcribing 3 passages of Marcus Aurelius Meditations, Book IV + 10 mins box breathing control cycle.',
    folderId: 'mental-sanc',
    deadline: 'Post-Focus, Afternoon',
    priority: 'Low',
    duration: 20,
    recurring: false,
    completed: true,
    createdAt: '2026-05-23T06:30:00Z',
  },
  {
    id: 'task-5',
    title: 'Coordinate Mock Chemistry Test Rubric',
    notes: 'Verify stoichiometry definitions and carbon compounds classification matrices.',
    folderId: 'jee-prep',
    deadline: 'Today, 23:00',
    priority: 'Medium',
    duration: 45,
    recurring: false,
    completed: false,
    createdAt: '2026-05-23T10:00:00Z',
  },
];
