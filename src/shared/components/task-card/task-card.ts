import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { TaskInterface } from '../../interfaces/task-interface';
import { TaskService } from '../../services/TaskService';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [DatePipe, TitleCasePipe],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
})
export class TaskCard {
  @Input({ required: true }) task!: TaskInterface;
  @Output() onDelete = new EventEmitter<number>();
  taskService = inject(TaskService);
}
