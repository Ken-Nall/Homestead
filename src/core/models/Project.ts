export interface Project {
  id: string;
  name: string;
  description?: string;
  status: 'planned' | 'active' | 'paused' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  startDate?: Date;
  targetDate?: Date;
  assetIds: string[];
  taskIds: string[];
  notes?: string;
  archived: boolean;
}