export type PriorityIntensity = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface Task {
  id: string;
  title: string;
  notes?: string;
  folderId: string;
  deadline: string; // e.g., 'Today, 18:00'
  priority: PriorityIntensity;
  duration: number; // in mins (e.g., 45)
  recurring: boolean;
  completed: boolean;
  createdAt: string;
}

export interface Folder {
  id: string;
  name: string;
  icon: string; // lucide icon name
  color: string; // hex or Tailwind color
  taskCount: number;
  completedCount: number;
}

export type ScreenType = 
  | 'Today' 
  | 'Calendar' 
  | 'Folders' 
  | 'FolderDetail' 
  | 'Profile' 
  | 'Login'
  | 'AddFolder'
  | 'EditFolder';
