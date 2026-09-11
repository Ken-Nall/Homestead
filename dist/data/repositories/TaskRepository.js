import db from '../db';
export default {
    async create(taskData) {
        const createdAt = new Date();
        const updatedAt = createdAt;
        const status = taskData.status || 'todo';
        const task = {
            ...taskData,
            createdAt,
            updatedAt,
            status
        };
        try {
            // Use task.id directly without prefix since id already contains "task-"
            await db.setItem(task.id, task);
            return task;
        }
        catch (error) {
            console.error('Failed to create task:', error);
            throw new Error('Task creation failed');
        }
    },
    async update(updatedTask) {
        const existingTask = await this.get(updatedTask.id);
        if (!existingTask) {
            throw new Error('Task not found');
        }
        const taskToUpdate = {
            ...updatedTask,
            updatedAt: new Date()
        };
        try {
            // Use task.id directly without prefix
            await db.setItem(taskToUpdate.id, taskToUpdate);
            return taskToUpdate;
        }
        catch (error) {
            console.error('Failed to update task:', error);
            throw new Error('Task update failed');
        }
    },
    async get(id) {
        try {
            // Use id directly without prefix
            return await db.getItem(id);
        }
        catch (error) {
            console.error('Failed to get task:', error);
            return null;
        }
    },
    async list(projectId, includeArchived = false) {
        const tasks = [];
        try {
            const keys = await db.keys();
            for (const key of keys) {
                // Look for keys that start with "task-" since task IDs are "task-1", "task-2", etc.
                if (key.startsWith('task-')) {
                    const task = await db.getItem(key);
                    if (task && task.projectId === projectId && (includeArchived || !task.archived)) {
                        tasks.push(task);
                    }
                }
            }
        }
        catch (error) {
            console.error('Failed to list tasks:', error);
        }
        return tasks;
    },
    async archive(id) {
        const task = await this.get(id);
        if (task) {
            await this.update({ ...task, archived: true });
        }
    },
    async restore(id) {
        const task = await this.get(id);
        if (task) {
            await this.update({ ...task, archived: false });
        }
    },
    async delete(id) {
        try {
            // Use id directly without prefix
            await db.removeItem(id);
        }
        catch (error) {
            console.error('Failed to delete task:', error);
            throw new Error('Task deletion failed');
        }
    }
};
