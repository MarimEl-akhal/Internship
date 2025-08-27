
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators ,ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task.service';
import { Task } from '../../models/task.model';


@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.css']
})
export class TaskDetailComponent implements OnInit {
  taskForm: FormGroup;
  taskId!: number;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      status: ['', Validators.required],
      dueDate: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(this.taskId)) {
      this.router.navigate(['/dashboard']);
      return;
    }

    this.taskService.getTaskById(this.taskId).subscribe({
      next: (task) => {
        if (!task) {
          this.router.navigate(['/dashboard']);
          return;
        }

        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          status: task.status,
          dueDate: task.dueDate instanceof Date ? task.dueDate.toISOString().substring(0, 10) : task.dueDate
        });
      },
      error: () => {
        // Handle error (e.g. task not found)
        this.router.navigate(['/dashboard']);
      }
    });
  }

  onUpdate() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const updatedTask: Task = {
      id: this.taskId,
      ...this.taskForm.value,
      dueDate: new Date(this.taskForm.value.dueDate)
    };

    this.taskService.updateTask(updatedTask);
    this.router.navigate(['/dashboard']);
  }

  onDelete() {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(this.taskId);
      this.router.navigate(['/dashboard']);
    }
  }
}
