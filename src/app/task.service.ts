import { Injectable } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private key = 'tasks';

  getTasks(): Task[] {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  saveTasks(tasks: Task[]) {
    localStorage.setItem(this.key, JSON.stringify(tasks));
  }
}
