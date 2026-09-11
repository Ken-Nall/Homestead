import { db } from '../db';
export class ProjectRepository {
    store = db;
    async create(project) {
        try {
            if (!project.id || typeof project.id !== 'string') {
                throw new Error('Invalid project ID');
            }
            await this.store.setItem(`project_${project.id}`, project);
            return project.id;
        }
        catch (error) {
            console.error('Failed to create project:', error);
            if (error instanceof Error) {
                throw new Error('Project creation failed: ' + error.message);
            }
            else {
                throw new Error('Project creation failed due to an unknown error');
            }
        }
    }
    async get(id) {
        try {
            return await this.store.getItem(`project_${id}`);
        }
        catch (error) {
            console.error('Failed to retrieve project:', error);
            if (error instanceof Error) {
                throw new Error('Project retrieval failed: ' + error.message);
            }
            else {
                throw new Error('Project retrieval failed due to an unknown error');
            }
        }
    }
    async update(project) {
        try {
            await this.store.setItem(`project_${project.id}`, project);
        }
        catch (error) {
            console.error('Failed to update project:', error);
            if (error instanceof Error) {
                throw new Error('Project update failed: ' + error.message);
            }
            else {
                throw new Error('Project update failed due to an unknown error');
            }
        }
    }
    async delete(id) {
        try {
            await this.store.removeItem(`project_${id}`);
        }
        catch (error) {
            console.error('Failed to delete project:', error);
            if (error instanceof Error) {
                throw new Error('Project deletion failed: ' + error.message);
            }
            else {
                throw new Error('Project deletion failed due to an unknown error');
            }
        }
    }
    async archive(id) {
        try {
            const project = await this.get(id);
            if (project) {
                project.archived = true;
                await this.update(project);
            }
        }
        catch (error) {
            console.error('Failed to archive project:', error);
            if (error instanceof Error) {
                throw new Error('Project archiving failed: ' + error.message);
            }
            else {
                throw new Error('Project archiving failed due to an unknown error');
            }
        }
    }
    async restore(id) {
        try {
            const project = await this.get(id);
            if (project) {
                project.archived = false;
                await this.update(project);
            }
        }
        catch (error) {
            console.error('Failed to restore project:', error);
            if (error instanceof Error) {
                throw new Error('Project restoration failed: ' + error.message);
            }
            else {
                throw new Error('Project restoration failed due to an unknown error');
            }
        }
    }
    async list(includeArchived = false) {
        try {
            const projects = [];
            await this.store.iterate((value, key) => {
                if (key.startsWith('project_')) {
                    const project = value;
                    if (includeArchived || !project.archived) {
                        projects.push(project);
                    }
                }
            });
            return projects;
        }
        catch (error) {
            console.error('Failed to list projects:', error);
            if (error instanceof Error) {
                throw new Error('Project listing failed: ' + error.message);
            }
            else {
                throw new Error('Project listing failed due to an unknown error');
            }
        }
    }
}
export default new ProjectRepository();
