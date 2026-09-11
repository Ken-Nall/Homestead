/**
 * Task model definition
 * Follows data model from docs/architecture/02_DATA_MODEL.md
 */
export default interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: 'todo' | 'in-progress' | 'completed' | 'archived';
  priority?: number;
  estimatedMinutes?: number;
  actualMinutes?: number;
  dueDate?: Date;
  completedDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  archived?: boolean;
}
