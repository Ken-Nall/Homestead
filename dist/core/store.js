import ProjectRepository from '../data/repositories/ProjectRepository';
import TaskRepository from '../data/repositories/TaskRepository';
class Store {
    state;
    subscribers = [];
    constructor(initialState = {}) {
        this.state = initialState;
    }
    getState() {
        return this.state;
    }
    updateState(newState) {
        this.state = { ...this.state, ...newState };
        this.notifySubscribers();
    }
    subscribe(listener) {
        this.subscribers.push(listener);
        return () => {
            this.subscribers = this.subscribers.filter(sub => sub !== listener);
        };
    }
    notifySubscribers() {
        this.subscribers.forEach(listener => listener(this.state));
    }
    // Project-specific state management
    async loadProjects(includeArchived = false) {
        try {
            const projects = await ProjectRepository.list(includeArchived);
            this.updateState({ projects });
        }
        catch (error) {
            console.error('Failed to load projects:', error);
        }
    }
    async loadTasks(projectId, includeArchived = false) {
        try {
            const tasks = await TaskRepository.list(projectId, includeArchived);
            this.updateState({ tasks });
        }
        catch (error) {
            console.error('Failed to load tasks:', error);
        }
    }
    async addProject(project) {
        try {
            await ProjectRepository.create(project);
            await this.loadProjects();
        }
        catch (error) {
            console.error('Failed to add project:', error);
        }
    }
    async addTask(task) {
        try {
            await TaskRepository.create(task);
            await this.loadTasks(task.projectId);
        }
        catch (error) {
            console.error('Failed to add task:', error);
        }
    }
    async updateProject(project) {
        try {
            await ProjectRepository.update(project);
            await this.loadProjects();
        }
        catch (error) {
            console.error('Failed to update project:', error);
        }
    }
    async updateTask(task) {
        try {
            await TaskRepository.update(task);
            await this.loadTasks(task.projectId);
        }
        catch (error) {
            console.error('Failed to update task:', error);
        }
    }
    async archiveProject(id) {
        try {
            await ProjectRepository.archive(id);
            await this.loadProjects();
        }
        catch (error) {
            console.error('Failed to archive project:', error);
        }
    }
    async restoreProject(id) {
        try {
            await ProjectRepository.restore(id);
            await this.loadProjects();
        }
        catch (error) {
            console.error('Failed to restore project:', error);
        }
    }
    async archiveTask(id) {
        try {
            await TaskRepository.archive(id);
            const task = await TaskRepository.get(id);
            if (task) {
                await this.loadTasks(task.projectId);
            }
        }
        catch (error) {
            console.error('Failed to archive task:', error);
        }
    }
    async restoreTask(id) {
        try {
            await TaskRepository.restore(id);
            const task = await TaskRepository.get(id);
            if (task) {
                await this.loadTasks(task.projectId);
            }
        }
        catch (error) {
            console.error('Failed to restore task:', error);
        }
    }
    async deleteTask(id) {
        try {
            const task = await TaskRepository.get(id);
            if (task) {
                await TaskRepository.delete(id);
                await this.loadTasks(task.projectId);
            }
        }
        catch (error) {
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
