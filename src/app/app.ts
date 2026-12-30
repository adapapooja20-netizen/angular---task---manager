import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { BehaviorSubject } from 'rxjs';
import { TaskService, Task } from './task.service';
import { RouterOutlet, RouterLink } from '@angular/router';

export function noOnlySpacesValidator(control: AbstractControl): ValidationErrors | null {
  const value = (control.value || '').trim();
  return value.length >= 3 ? null : { noOnlySpaces: true };
}

@Component({
  selector: 'app-root',
  standalone: true,
 imports: [CommonModule, ReactiveFormsModule, RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private taskService = inject(TaskService);
  private fb = inject(FormBuilder);

  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  errorMessage = '';
  currentFilter = 'all';
  filter$ = new BehaviorSubject<string>('all');

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3), noOnlySpacesValidator]]
  });

  ngOnInit() {
    this.taskService.getFilteredTasks(this.filter$).subscribe({
      next: (data) => {
        this.filteredTasks = data;
        if (this.currentFilter === 'all') this.tasks = data;
      },
      error: () => this.errorMessage = 'Failed to load tasks'
    });
  }

  setFilter(f: string) {
    this.currentFilter = f;
    this.filter$.next(f);
  }

  syncFiltered() {
    if (this.currentFilter === 'all') this.filteredTasks = this.tasks;
    else if (this.currentFilter === 'done') this.filteredTasks = this.tasks.filter(t => t.done);
    else this.filteredTasks = this.tasks.filter(t => !t.done);
  }

  addTask() {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
   const title = (this.taskForm.value.title || '').trim();
   this.taskService.addTask({ title, done: false }).subscribe({
      next: (newTask) => {
        this.tasks.push(newTask);
        this.syncFiltered();
        this.taskForm.reset();
      },
      error: () => this.errorMessage = 'Failed to add task'
    });
  }

  toggleTask(task: Task) {
    task.done = !task.done;
    this.syncFiltered();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.syncFiltered();
  }
}
