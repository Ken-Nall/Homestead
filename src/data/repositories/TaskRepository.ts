import db from '../db';
import Task from '../../core/models/Task';

export default {
  async create(taskData: Omit<Task, 'createdAt' | 'updatedAt'>): Promise<Task> {
    const createdAt = new Date();
    const updatedAt = createdAt;
    const status = taskData.status || 'todo';
    
    const task: Task = {
      ...taskData,
      createdAt,
      updatedAt,
      status
    };

    try {
      // Use task.id directly without prefix since id already contains "task-"
      await db.setItem(task.id, task);
      return task;
    } catch (error) {
      console.error('Failed to create task:', error);
      throw new Error('Task creation failed');
    }
  },

  async update(updatedTask: Task): Promise<Task> {
    const existingTask = await this.get(updatedTask.id);
    if (!existingTask) {
      throw new Error('Task not found');
    }

    const taskToUpdate: Task = {
      ...updatedTask,
      updatedAt: new Date()
    };

    try {
      // Use task.id directly without prefix
      await db.setItem(taskToUpdate.id, taskToUpdate);
      return taskToUpdate;
    } catch (error) {
      console.error('Failed to update task:', error);
      throw new Error('Task update failed');
    }
  },

  async get(id: string): Promise<Task | null> {
    try {
      // Use id directly without prefix
      return await db.getItem<Task>(id);
    } catch (error) {
      console.error('Failed to get task:', error);
      return null;
    }
  },

  async list(projectId: string, includeArchived = false): Promise<Task[]> {
    const tasks: Task[] = [];
    
    try {
      const keys = await db.keys();
      for (const key of keys) {
        // Look for keys that start with "task-" since task IDs are "task-1", "task-2", etc.
        if (key.startsWith('task-')) {
          const task = await db.getItem<Task>(key);
          if (task && task.projectId === projectId && (includeArchived || !task.archived)) {
            tasks.push(task);
          }
        }
      }
    } catch (error) {
      console.error('Failed to list tasks:', error);
    }
    
    return tasks;
  },

  async archive(id: string): Promise<void> {
    const task = await this.get(id);
    if (task) {
      await this.update({ ...task, archived: true });
    }
  },

  async restore(id: string): Promise<void> {
    const task = await this.get(id);
    if (task) {
      await this.update({ ...task, archived: false });
    }
  },

  async delete(id: string): Promise<void> {
    try {
      // Use id directly without prefix
      await db.removeItem(id);
    } catch (error) {
      console.error('Failed to delete task:', error);
      throw new Error('Task deletion failed');
    }
  }
};
