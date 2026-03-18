import { Injectable, signal, effect } from '@angular/core'; // Dodaj effect
import { TaskInterface } from '../interfaces/task-interface';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly STORAGE_KEY = 'asana_tasks';

  private tasksSignal = signal<TaskInterface[]>(this.loadTasks());

  tasks = this.tasksSignal.asReadonly();
  selectedTask = signal<TaskInterface | null>(null);

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasksSignal()));
    });
  }

  private loadTasks(): TaskInterface[] {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((t: any) => ({ ...t, createdAt: new Date(t.createdAt) }));
    }
    return [];
  }

  addTask(data: {
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    status: 'todo' | 'inprogress' | 'done';
  }) {
    const newTask: TaskInterface = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      createdAt: new Date(),
    };
    this.tasksSignal.update((tasks) => [...tasks, newTask]);
  }

  deleteTask(id: number) {
    this.tasksSignal.update((tasks) => tasks.filter((t) => t.id !== id));
  }

  selectTask(task: TaskInterface | null) {
    this.selectedTask.set(task);
  }

  updateTask(id: number, changes: Partial<TaskInterface>) {
    this.tasksSignal.update((tasks) => tasks.map((t) => (t.id === id ? { ...t, ...changes } : t)));
    const current = this.selectedTask();
    if (current && current.id === id) {
      this.selectedTask.set({ ...current, ...changes });
    }
  }
}
