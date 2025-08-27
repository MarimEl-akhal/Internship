import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../task.service';
import { Task } from '../../models/task.model';
import { TaskStatus } from '../../models/task-status.enum';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule , TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  filterStatus: TaskStatus | 'All' = 'All';
  searchTerm = '';
  currentPage = 1;
  pageSize = 5;
  totalPages = 1;

  taskStatuses = Object.values(TaskStatus);

  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.applyFilter();
    });
  }

  applyFilter() {
    let filtered = this.tasks;

    if(this.filterStatus !== 'All') {
      filtered = filtered.filter(t => t.status === this.filterStatus);
    }

    if(this.searchTerm) {
      filtered = filtered.filter(t => t.title.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }

    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.filteredTasks = filtered.slice(start, end);
  }

  onFilterChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.filterStatus = selectElement.value as TaskStatus | 'All';
    this.currentPage = 1;
    this.applyFilter();
  }

  onSearchChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.searchTerm = inputElement.value;
    this.currentPage = 1;
    this.applyFilter();
  }

  changePage(page: number) {
    if(page < 1 || page > this.totalPages) return;
    this.currentPage = page;
    this.applyFilter();
  }

  deleteTask(id: number) {
    if(confirm('Delete this task?')) {
      this.taskService.deleteTask(id);
      this.loadTasks(); // reload tasks after deletion
    }
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
      this.applyFilter();
    });
  }

  onStatusChange(event: Event, task: Task) {
    const selectElement = event.target as HTMLSelectElement;
    const newStatus = selectElement.value as TaskStatus;
    const updatedTask = { ...task, status: newStatus };
    this.taskService.updateTask(updatedTask);
    this.loadTasks(); // reload tasks after status change
  }

  onEdit(task: Task) {
    this.router.navigate(['/tasks', task.id, 'edit']);
  }
}
