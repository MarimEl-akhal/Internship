import { Routes } from '@angular/router';


import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TaskFormComponent } from './tasks/task-form/task-form.component';
import { TaskDetailComponent } from './tasks/task-details/task-details.component';


export const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'task/new', component: TaskFormComponent },
  { path: 'task/edit/:id', component: TaskFormComponent },
  { path: 'task/:id', component: TaskDetailComponent },
  { path: '**', redirectTo: 'login' }


];


