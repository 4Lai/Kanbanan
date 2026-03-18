import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../shared/services/TaskService';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router = inject(Router);

  // Inicjalizacja formularza z walidacją
  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required]],
    priority: ['medium', [Validators.required]],
    status: ['todo', [Validators.required]],
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const formValues = this.taskForm.value;

      // Przesyłamy jeden obiekt z danymi
      this.taskService.addTask({
        title: formValues.title!,
        description: formValues.description!,
        priority: formValues.priority as 'low' | 'medium' | 'high',
        status: formValues.status as 'todo' | 'inprogress' | 'done',
      });

      this.router.navigate(['/']);
    }
  }
}
