import { AssetRepository } from '../data/repositories/AssetRepository';
import { ProjectRepository } from '../data/repositories/ProjectRepository';
import TaskRepository from '../data/repositories/TaskRepository';
export class ImportService {
    static async importData(file) {
        return new Promise(async (resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (event) => {
                try {
                    const content = event.target?.result;
                    const data = JSON.parse(content);
                    // Validate and normalize data
                    const assets = this.normalizeAssets(data.assets || []);
                    const projects = this.normalizeProjects(data.projects || []);
                    const tasks = this.normalizeTasks(data.tasks || []);
                    // Save assets
                    const assetRepo = new AssetRepository();
                    for (const asset of assets) {
                        await assetRepo.create(asset);
                    }
                    // Save projects
                    const projectRepo = new ProjectRepository();
                    for (const project of projects) {
                        await projectRepo.create(project);
                    }
                    // Save tasks
                    for (const task of tasks) {
                        // Create task without createdAt/updatedAt as required by TaskRepository
                        const taskData = {
                            ...task,
                            createdAt: undefined,
                            updatedAt: undefined
                        };
                        await TaskRepository.create(taskData);
                    }
                    resolve();
                }
                catch (error) {
                    reject(new Error('Failed to parse import file'));
                }
            };
            reader.onerror = () => {
                reject(new Error('Failed to read file'));
            };
            reader.readAsText(file);
        });
    }
    static normalizeAssets(assets) {
        return assets.map(a => ({
            id: a.id || `asset-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            name: a.name || 'Unnamed Asset',
            type: a.type || 'Unknown',
            health: typeof a.health === 'number' ? a.health : 100,
            damagePoints: typeof a.damagePoints === 'number' ? a.damagePoints : 0,
            deferredMaintenancePoints: typeof a.deferredMaintenancePoints === 'number' ? a.deferredMaintenancePoints : 0,
            propertyId: a.propertyId || '',
            baseHealth: a.baseHealth || 100,
            expectedServiceLife: a.expectedServiceLife || 20,
            installationDate: a.installationDate || new Date().toISOString(),
            lastInspectionDate: a.lastInspectionDate || new Date().toISOString(),
            inspectionInterval: a.inspectionInterval || 12,
            createdAt: a.createdAt || new Date().toISOString(),
            updatedAt: a.updatedAt || new Date().toISOString()
        }));
    }
    static normalizeProjects(projects) {
        return projects.map(p => ({
            id: p.id || `project-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            name: p.name || 'Unnamed Project',
            description: p.description || '',
            status: ['planned', 'active', 'completed'].includes(p.status) ? p.status : 'planned',
            priority: typeof p.priority === 'number' ? p.priority : 2,
            assetIds: p.assetIds || [],
            taskIds: p.taskIds || [],
            archived: p.archived || false,
            createdAt: p.createdAt || new Date().toISOString(),
            updatedAt: p.updatedAt || new Date().toISOString()
        }));
    }
    static normalizeTasks(tasks) {
        return tasks.map(t => ({
            id: t.id || `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: t.title || 'Unnamed Task',
            description: t.description || '',
            projectId: t.projectId || '',
            status: ['todo', 'in-progress', 'completed'].includes(t.status) ? t.status : 'todo',
            priority: typeof t.priority === 'number' ? t.priority : 2
        }));
    }
}
