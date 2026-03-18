import { Routes } from '@angular/router';
import { Main } from '../pages/main/main';
import { TaskFormComponent } from '../pages/task-form/task-form';

export const routes: Routes = [
  {
    path: '',
    component: Main,
  },
  { path: 'add', component: TaskFormComponent },
  {
    path: '**',
    redirectTo: '',
  },
];
