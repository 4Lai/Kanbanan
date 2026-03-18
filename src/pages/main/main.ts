import { Component, inject } from '@angular/core';
import { TaskService } from '../../shared/services/TaskService';
import { TaskCard } from '../../shared/components/task-card/task-card';
import { RouterLink } from '@angular/router';
import { TaskDetailComponent } from '../../shared/components/task-detail/task-detail';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [TaskCard, TaskDetailComponent, RouterLink],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  public taskService = inject(TaskService);

  handleDelete(id: number) {
    this.taskService.deleteTask(id);
  }
}
