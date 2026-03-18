import { Component, inject, effect, ElementRef, ViewChild } from '@angular/core';
import { TaskService } from '../../services/TaskService';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [DatePipe, TitleCasePipe, FormsModule],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetailComponent {
  public taskService = inject(TaskService);
  isEditing = false;

  @ViewChild('detailsDialog') dialog!: ElementRef<HTMLDialogElement>;

  constructor() {
    effect(() => {
      const task = this.taskService.selectedTask();
      if (task && this.dialog) {
        this.dialog.nativeElement.showModal();
      } else if (this.dialog) {
        this.dialog.nativeElement.close();
      }
    });
  }

  close() {
    this.isEditing = false;
    this.taskService.selectTask(null);
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveChanges(task: any) {
    this.taskService.updateTask(task.id, {
      title: task.title,
      description: task.description,
    });
    this.isEditing = false;
  }
}
