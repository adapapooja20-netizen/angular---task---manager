import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'angular-task-manager';
  newTask = '';
  filter = 'all';
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {
    this.tasks = this.taskService.getTasks();
  }

  get filteredTasks() {
    if (this.filter === 'done') return this.tasks.filter(t => t.done);
    if (this.filter === 'pending') return this.tasks.filter(t => !t.done);
    return this.tasks;
  }

  addTask() {
    if (!this.newTask.trim()) return;
    this.tasks.push({ id: Date.now(), title: this.newTask.trim(), done: false });
    this.newTask = '';
    this.save();
  }

  toggleTask(task: Task) {
    task.done = !task.done;
    this.save();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  save() {
    this.taskService.saveTasks(this.tasks);
  }
}