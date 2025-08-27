import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';
import { TaskStatus } from '../../models/task-status.enum';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})

export class TaskFormComponent implements OnChanges {
  @Input() taskToEdit?: Task;
  @Output() formSubmit = new EventEmitter<Task>();
  @Output() cancel = new EventEmitter<void>();

  taskForm!: FormGroup;  // Declare here without initializing

  statuses = Object.values(TaskStatus);

  constructor(private fb: FormBuilder) {
    // Initialize taskForm here
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      status: [TaskStatus.TODO, Validators.required],
      dueDate: ['', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['taskToEdit'] && this.taskToEdit) {
      const { title, description, status, dueDate } = this.taskToEdit;
      this.taskForm.patchValue({
        title,
        description,
        status,
        dueDate: dueDate
      });
    }
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const { title, description, status, dueDate } = this.taskForm.value;

      if (!title || !status || !dueDate) return; // safety check

      const task: Task = {
        id: this.taskToEdit?.id || 0,
        title,
        description: description || '',
        status,
        dueDate: new Date(dueDate)
      };

      this.formSubmit.emit(task);
      this.taskForm.reset({ status: TaskStatus.TODO });
    }
  }

  cancelEdit() {
    this.cancel.emit();
  }
}
