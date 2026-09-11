import { Project } from '../core/models/Project';
import store from '../core/store';
import TaskViewer from './TaskViewer';

export class ProjectViewer {
  private container: HTMLElement;

  constructor(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`Container element with id ${containerId} not found`);
    }
    this.container = container;
    this.render();
    store.subscribe(() => this.render());
  }

  private render() {
    const state = store.getState();
    const projects: Project[] = state.projects || [];

    this.container.innerHTML = `
      <div class="project-viewer">
        <h2>Projects</h2>
        <div class="project-list">
          ${projects.map((project: Project) => this.renderProject(project)).join('')}
        </div>
      </div>
    `;

    // Add event listeners and initialize TaskViewers
    projects.forEach((project: Project) => {
      const archiveBtn = document.getElementById(`archive-btn-${project.id}`);
      if (archiveBtn) {
        archiveBtn.addEventListener('click', () => store.archiveProject(project.id));
      }
      
      const restoreBtn = document.getElementById(`restore-btn-${project.id}`);
      if (restoreBtn) {
        restoreBtn.addEventListener('click', () => store.restoreProject(project.id));
      }
      
      // Initialize TaskViewer for each project
      const taskContainer = document.getElementById(`task-container-${project.id}`);
      if (taskContainer) {
        new TaskViewer(taskContainer, project.id);
      }
    });
  }

  private renderProject(project: Project): string {
    return `
      <div class="project-card ${project.archived ? 'archived' : ''}">
        <h3>${project.name}</h3>
        <p>Status: ${project.status}</p>
        <p>Priority: ${project.priority}</p>
        ${project.description ? `<p>${project.description}</p>` : ''}
        
        <!-- Tasks section -->
        <div class="tasks-section">
          <h4>Tasks</h4>
          <div id="task-container-${project.id}"></div>
        </div>
        
        ${project.archived 
          ? `<button id="restore-btn-${project.id}">Restore</button>` 
          : `<button id="archive-btn-${project.id}">Archive</button>`}
      </div>
    `;
  }
}
