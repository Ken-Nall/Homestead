import Task from '../core/models/Task';
import store from '../core/store';

type TaskStatus = 'todo' | 'in-progress' | 'completed' | 'archived';

class TaskViewer {
  private container: HTMLElement;
  private projectId: string;

  constructor(container: HTMLElement, projectId: string) {
    this.container = container;
    this.projectId = projectId;
    this.render();
    store.subscribe(() => this.render());
  }

    private render() {
        this.container.innerHTML = '';
        
        const header = document.createElement('h2');
        header.textContent = 'Tasks';
        this.container.appendChild(header);

        const taskForm = this.createTaskForm();
        this.container.appendChild(taskForm);

        const taskList = document.createElement('div');
        taskList.className = 'task-list';
        
        const state = store.getState();
        console.log('Current state:', state);
        
        const tasks = state.tasks || [];
        const projectTasks = tasks.filter((task: Task) => 
            task.projectId === this.projectId && !task.archived
        );
        
        console.log(`Tasks for project ${this.projectId}:`, projectTasks);
        
        projectTasks.forEach((task: Task) => {
            taskList.appendChild(this.createTaskCard(task));
        });

        this.container.appendChild(taskList);
    }

  private createTaskForm(): HTMLElement {
    const form = document.createElement('form');
    form.className = 'task-form';
    
    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.placeholder = 'Task title';
    titleInput.required = true;
    form.appendChild(titleInput);

    const descriptionInput = document.createElement('textarea');
    descriptionInput.placeholder = 'Task description';
    form.appendChild(descriptionInput);

    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Add Task';
    form.appendChild(submitButton);

    form.onsubmit = async (e) => {
      e.preventDefault();
      await store.addTask({
        title: titleInput.value,
        description: descriptionInput.value,
        projectId: this.projectId,
        status: 'todo'
      });
      titleInput.value = '';
      descriptionInput.value = '';
    };

    return form;
  }

  private createTaskCard(task: Task): HTMLElement {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.dataset.id = task.id;

    const title = document.createElement('h3');
    title.textContent = task.title;
    card.appendChild(title);

    const description = document.createElement('p');
    description.textContent = task.description || '';
    card.appendChild(description);

    const statusSelect = document.createElement('select');
    statusSelect.innerHTML = `
      <option value="todo" ${task.status === 'todo' ? 'selected' : ''}>To Do</option>
      <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
      <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
    `;
    statusSelect.onchange = async () => {
      await store.updateTask({
        ...task,
        status: statusSelect.value as TaskStatus
      });
    };
    card.appendChild(statusSelect);

    const archiveButton = document.createElement('button');
    archiveButton.textContent = 'Archive';
    archiveButton.onclick = async () => {
      await store.archiveTask(task.id);
    };
    card.appendChild(archiveButton);

    return card;
  }
}

export default TaskViewer;
