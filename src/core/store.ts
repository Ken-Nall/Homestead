// Central application state store
type Listener = (state: any) => void;

import ProjectRepository from '../data/repositories/ProjectRepository';
import TaskRepository from '../data/repositories/TaskRepository';

class Store {
  private state: any;
  private subscribers: Listener[] = [];

  constructor(initialState = {}) {
    this.state = initialState;
  }

  getState() {
    return this.state;
  }

  updateState(newState: any) {
    this.state = {...this.state, ...newState};
    this.notifySubscribers();
  }

  subscribe(listener: Listener) {
    this.subscribers.push(listener);
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== listener);
    };
  }

  private notifySubscribers() {
    this.subscribers.forEach(listener => listener(this.state));
  }

  // Project-specific state management
  async loadProjects(includeArchived = false) {
    try {
      const projects = await ProjectRepository.list(includeArchived);
      this.updateState({ projects });
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  }

  async loadTasks(projectId: string, includeArchived = false) {
    try {
      const tasks = await TaskRepository.list(projectId, includeArchived);
      this.updateState({ tasks });
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  }

  async addProject(project: any) {
    try {
      await ProjectRepository.create(project);
      await this.loadProjects();
    } catch (error) {
      console.error('Failed to add project:', error);
    }
  }

  async addTask(task: any) {
    try {
      await TaskRepository.create(task);
      await this.loadTasks(task.projectId);
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  }

  async updateProject(project: any) {
    try {
      await ProjectRepository.update(project);
      await this.loadProjects();
    } catch (error) {
      console.error('Failed to update project:', error);
    }
  }

  async updateTask(task: any) {
    try {
      await TaskRepository.update(task);
      await this.loadTasks(task.projectId);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  }

  async archiveProject(id: string) {
    try {
      await ProjectRepository.archive(id);
      await this.loadProjects();
    } catch (error) {
      console.error('Failed to archive project:', error);
    }
  }

  async restoreProject(id: string) {
    try {
      await ProjectRepository.restore(id);
      await this.loadProjects();
    } catch (error) {
      console.error('Failed to restore project:', error);
    }
  }

  async archiveTask(id: string) {
    try {
      await TaskRepository.archive(id);
      const task = await TaskRepository.get(id);
      if (task) {
        await this.loadTasks(task.projectId);
      }
    } catch (error) {
      console.error('Failed to archive task:', error);
    }
  }

  async restoreTask(id: string) {
    try {
      await TaskRepository.restore(id);
      const task = await TaskRepository.get(id);
      if (task) {
        await this.loadTasks(task.projectId);
      }
    } catch (error) {
      console.error('Failed to restore task:', error);
    }
  }

  async deleteTask(id: string) {
    try {
      const task = await TaskRepository.get(id);
      if (task) {
        await TaskRepository.delete(id);
        await this.loadTasks(task.projectId);
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  }
}

// Initialize with empty state
const store = new Store({
  assets: [],
  projects: [],
  tasks: []
});

// Load initial projects
store.loadProjects();

export default store;
