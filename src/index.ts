import { initDB, db } from './data/db';
import AssetRepository from './data/repositories/AssetRepository';
import ProjectRepository from './data/repositories/ProjectRepository';
import TaskRepository from './data/repositories/TaskRepository';
import { Asset, createAsset } from './core/models/Asset';
import { Project } from './core/models/Project';
import Task from './core/models/Task';
import store from './core/store';
import { AssetViewer } from './ui/AssetViewer';
import { ProjectViewer } from './ui/ProjectViewer';
import TaskViewer from './ui/TaskViewer';

async function main() {
  try {
    console.log('Homestead v1.0 - Version 2026-09-10-01');
    
    // Initialize database
    await initDB();
    console.log('Database initialized');
    
    // Debug: List all keys in IndexedDB
    const keys = await db.keys();
    console.log('IndexedDB keys:', keys);

    // Create sample asset using updated model
    const sampleAsset = createAsset(
      'asset-1',
      'property-1',
      'Main House',
      'Building',
      100, // baseHealth
      15,  // damagePoints (100 - 85 = 15)
      0,   // deferredMaintenancePoints
      365, // inspectionInterval
      50   // expectedServiceLife (arbitrary value for example)
    );

    // Store asset
    await AssetRepository.create(sampleAsset);
    console.log('Asset created:', sampleAsset);

    // Create sample tasks
    const sampleTask1: Task = {
      id: 'task-1',
      projectId: 'project-1',
      title: 'Implement Project Management',
      description: 'Create project management module',
      status: 'in-progress',
      priority: 1, // High priority
      archived: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const sampleTask2: Task = {
      id: 'task-2',
      projectId: 'project-1',
      title: 'Implement Task Management',
      description: 'Create task management module',
      status: 'todo',
      priority: 2, // Medium priority
      archived: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Create sample project
    const sampleProject: Project = {
      id: 'project-1',
      name: 'Sample Project',
      status: 'planned',
      priority: 'medium',
      assetIds: ['asset-1'],
      taskIds: ['task-1', 'task-2'],
      archived: false,
    };

    // Store project first
    await ProjectRepository.create(sampleProject);
    console.log('Project created:', sampleProject);

    // Store tasks (now that project exists)
    const createdTask1 = await TaskRepository.create(sampleTask1);
    console.log('Created task 1:', createdTask1);
    const createdTask2 = await TaskRepository.create(sampleTask2);
    console.log('Created task 2:', createdTask2);

    // Verify tasks in DB
    const dbTask1 = await TaskRepository.get('task-1');
    console.log('Task 1 from DB:', dbTask1);
    const dbTask2 = await TaskRepository.get('task-2');
    console.log('Task 2 from DB:', dbTask2);

    // Retrieve asset
    const retrievedAsset = await AssetRepository.get('asset-1');
    console.log('Retrieved asset:', retrievedAsset);

    // Retrieve all tasks
    const tasks = await TaskRepository.list('project-1');
    console.log('Retrieved tasks:', tasks);
    
    // Verify task IDs
    console.log('Task IDs in project:', sampleProject.taskIds);
    console.log('Task IDs in repository:', tasks.map(t => t.id));
    
    // Update project with task IDs
    await ProjectRepository.update({
      ...sampleProject,
      taskIds: tasks.map(t => t.id)
    });
    console.log('Project updated with task IDs');
    
    // Update store
    store.updateState({ 
      assets: [sampleAsset],
      projects: [sampleProject],
      tasks
    });
    console.log('Store updated:', store.getState());
  } catch (error) {
    console.error('Application startup failed:', error);
  }
}

import { Dashboard } from './ui/Dashboard';

// Initialize UI
new Dashboard('dashboard-container');
new AssetViewer('assets-container');
new ProjectViewer('project-container');

// Start application
main().then(() => {
  const taskContainer = document.getElementById('task-container');
  if (taskContainer) {
    new TaskViewer(taskContainer, 'project-1');
  }
});
