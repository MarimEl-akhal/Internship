import { TaskStatus } from './../models/task-status.enum';
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { TaskService } from '../tasks/task.service';
// import { TaskFormComponent } from '../tasks/task-form/task-form.component';
// import { TaskListComponent } from '../tasks/task-list/task-list.component';
// import { Task } from '../models/task.model';
// import { Router } from '@angular/router';


// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     TaskFormComponent,
//     TaskListComponent
//   ],
//   templateUrl: './dashboard.component.html',
//   styleUrls: ['./dashboard.component.css']
// })
// export class DashboardComponent implements OnInit {
//   tasks: Task[] = [];
//   filteredTasks: Task[] = [];
//   searchTerm: string = '';

//   constructor(private taskService: TaskService, private router: Router) {}

//   ngOnInit() {
//     this.loadTasks();
//   }

//   loadTasks() {
//     this.taskService.getTasks().subscribe((tasks: Task[]) => {
//       this.tasks = tasks.map(task => ({
//         ...task,
//         dueDate: new Date(task.dueDate)
//       }));
//       this.filteredTasks = [...this.tasks];
//     });
//   }

//   filterTasks() {
//     const term = this.searchTerm.toLowerCase();
//     this.filteredTasks = this.tasks
//       .filter(task => task.title.toLowerCase().includes(term))
//       .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
//   }

//   onSearch(event: Event) {
//     const inputElement = event.target as HTMLInputElement;
//     this.searchTerm = inputElement.value;
//     this.filterTasks();
//   }

//   viewTask(task: Task): void {
//     this.router.navigate(['/tasks', task.id]);
//   }

//     getStatusClass(status: string): string {
//       switch (status) {
//         case 'To-Do':
//           return 'badge-todo';
//         case 'In Progress':
//           return 'badge-in-progress';
//         case 'Completed':
//           return 'badge-completed';
//         default:
//           return '';
//     }
//   }


//     trackById(index: number, task: Task): number {
//      return task.id; // Assuming each task has a unique id
//     }
//   }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../tasks/task.service';
import { TaskFormComponent } from '../tasks/task-form/task-form.component';
import { TaskListComponent } from '../tasks/task-list/task-list.component';
import { Task } from '../models/task.model';
import { Router } from '@angular/router';
import { TaskDetailComponent } from '../tasks/task-details/task-details.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TaskFormComponent,
    TaskListComponent,
    TaskDetailComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  TaskStatus=TaskStatus
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  error: string | null = null;

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading = true;
    this.error = null;

    this.taskService.getTasks().subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks.map(task => ({
          ...task,
          dueDate: new Date(task.dueDate)
        }));
        this.filterTasks();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load tasks. Please try again later.';
        this.loading = false;
      }
    });
  }

  filterTasks() {
    const term = this.searchTerm.toLowerCase();
    this.filteredTasks = this.tasks
      .filter(task => task.title.toLowerCase().includes(term))
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }

  onSearch(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement.value;
    this.filterTasks();
  }

  viewTask(task: Task): void {
    this.router.navigate(['/tasks', task.id]);
  }

  getStatusClass(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.TODO:
        return 'badge-todo';
      case TaskStatus.IN_PROGRESS:
        return 'badge-in-progress';
      case TaskStatus.COMPLETED:
        return 'badge-completed';
      default:
        return '';
    }
  }

  trackById(index: number, task: Task): number {
    return task.id; // Assuming each task has a unique id
  }
}
