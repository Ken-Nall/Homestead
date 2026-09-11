import store from '../core/store';
import { HealthEngine } from '../core/engines/HealthEngine';
export class Dashboard {
    container;
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            throw new Error(`Container element with id '${containerId}' not found`);
        }
        this.render();
        store.subscribe(this.render.bind(this));
    }
    render() {
        const state = store.getState();
        const assets = state.assets || [];
        const projects = state.projects || [];
        const tasks = state.tasks || [];
        this.container.innerHTML = `
      <div class="dashboard">
        <div class="dashboard-grid">
          <div class="dashboard-card asset-summary">
            <h2>Assets</h2>
            <div class="summary-content">
              <div class="summary-value">${assets.length}</div>
              <div class="summary-label">Total Assets</div>
            </div>
            <div class="health-distribution">
              ${this.renderHealthDistribution(assets)}
            </div>
          </div>
          
          <div class="dashboard-card project-summary">
            <h2>Projects</h2>
            <div class="summary-content">
              <div class="summary-value">${projects.length}</div>
              <div class="summary-label">Active Projects</div>
            </div>
            <div class="status-distribution">
              ${this.renderProjectStatusDistribution(projects)}
            </div>
          </div>
          
          <div class="dashboard-card task-summary">
            <h2>Tasks</h2>
            <div class="summary-content">
              <div class="summary-value">${tasks.length}</div>
              <div class="summary-label">Open Tasks</div>
            </div>
            <div class="priority-distribution">
              ${this.renderTaskPriorityDistribution(tasks)}
            </div>
          </div>
          
          <div class="dashboard-card health-overview">
            <h2>Property Health</h2>
            <div class="health-score">${HealthEngine.calculatePropertyHealth(assets)}%</div>
            <div class="health-trend">
              <div class="trend-label">Health Trend</div>
              <div class="trend-graph">📈</div>
            </div>
          </div>
          
          <div class="dashboard-card upcoming-deadlines">
            <h2>Upcoming Deadlines</h2>
            ${this.renderUpcomingDeadlines(tasks)}
          </div>
          
          <div class="dashboard-card quick-actions">
            <h2>Quick Actions</h2>
          <div class="action-buttons">
            <button class="action-button" id="create-project-btn">New Project</button>
            <button class="action-button" id="add-task-btn">Add Task</button>
            <button class="action-button" id="record-maintenance-btn">Record Maintenance</button>
            <button class="action-button" id="export-data-btn">Export Data</button>
            <button class="action-button" id="import-data-btn">Import Data</button>
          </div>
          </div>
        </div>
      </div>
    `;
        this.setupEventListeners();
    }
    renderHealthDistribution(assets) {
        const healthCounts = {
            critical: 0,
            warning: 0,
            healthy: 0
        };
        assets.forEach(asset => {
            if (asset.health < 40)
                healthCounts.critical++;
            else if (asset.health < 70)
                healthCounts.warning++;
            else
                healthCounts.healthy++;
        });
        return `
      <div class="health-bar">
        <div class="health-segment critical" style="flex: ${healthCounts.critical}"></div>
        <div class="health-segment warning" style="flex: ${healthCounts.warning}"></div>
        <div class="health-segment healthy" style="flex: ${healthCounts.healthy}"></div>
      </div>
      <div class="health-labels">
        <span>Critical: ${healthCounts.critical}</span>
        <span>Warning: ${healthCounts.warning}</span>
        <span>Healthy: ${healthCounts.healthy}</span>
      </div>
    `;
    }
    renderProjectStatusDistribution(projects) {
        const statusCounts = {
            planned: 0,
            active: 0,
            completed: 0
        };
        projects.forEach(project => {
            statusCounts[project.status] = (statusCounts[project.status] || 0) + 1;
        });
        return `
      <div class="status-bar">
        <div class="status-segment planned" style="flex: ${statusCounts.planned}"></div>
        <div class="status-segment active" style="flex: ${statusCounts.active}"></div>
        <div class="status-segment completed" style="flex: ${statusCounts.completed}"></div>
      </div>
      <div class="status-labels">
        <span>Planned: ${statusCounts.planned}</span>
        <span>Active: ${statusCounts.active}</span>
        <span>Completed: ${statusCounts.completed}</span>
      </div>
    `;
    }
    renderTaskPriorityDistribution(tasks) {
        const priorityCounts = {
            high: 0,
            medium: 0,
            low: 0
        };
        tasks.forEach(task => {
            if (task.priority === 1)
                priorityCounts.high++;
            else if (task.priority === 2)
                priorityCounts.medium++;
            else
                priorityCounts.low++;
        });
        return `
      <div class="priority-bar">
        <div class="priority-segment high" style="flex: ${priorityCounts.high}"></div>
        <div class="priority-segment medium" style="flex: ${priorityCounts.medium}"></div>
        <div class="priority-segment low" style="flex: ${priorityCounts.low}"></div>
      </div>
      <div class="priority-labels">
        <span>High: ${priorityCounts.high}</span>
        <span>Medium: ${priorityCounts.medium}</span>
        <span>Low: ${priorityCounts.low}</span>
      </div>
    `;
    }
    renderUpcomingDeadlines(tasks) {
        const upcomingTasks = tasks
            .filter(task => task.status !== 'completed')
            .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
            .slice(0, 5);
        if (upcomingTasks.length === 0) {
            return '<p>No upcoming deadlines</p>';
        }
        return `
      <ul class="deadlines-list">
        ${upcomingTasks.map(task => `
          <li class="deadline-item">
            <div class="deadline-title">${task.title}</div>
            <div class="deadline-date">${new Date(task.createdAt).toLocaleDateString()}</div>
          </li>
        `).join('')}
      </ul>
    `;
    }
    setupEventListeners() {
        document.getElementById('create-project-btn')?.addEventListener('click', () => {
            console.log('Create project button clicked');
            // Will implement project creation logic later
        });
        document.getElementById('add-task-btn')?.addEventListener('click', () => {
            console.log('Add task button clicked');
            // Will implement task creation logic later
        });
        document.getElementById('record-maintenance-btn')?.addEventListener('click', () => {
            console.log('Record maintenance button clicked');
            // Will implement maintenance recording logic later
        });
        document.getElementById('export-data-btn')?.addEventListener('click', () => {
            console.log('Export data button clicked');
            import('../utils/ExportService').then(module => {
                module.ExportService.exportData();
            });
        });
        document.getElementById('import-data-btn')?.addEventListener('click', () => {
            console.log('Import data button clicked');
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = '.json';
            fileInput.onchange = async (e) => {
                const file = e.target.files?.[0];
                if (file) {
                    try {
                        await import('../utils/ImportService').then(module => {
                            module.ImportService.importData(file);
                        });
                        alert('Data imported successfully!');
                        // Refresh the dashboard to show imported data
                        this.render();
                    }
                    catch (error) {
                        console.error('Import failed:', error);
                        alert('Import failed. See console for details.');
                    }
                }
            };
            fileInput.click();
        });
    }
}
