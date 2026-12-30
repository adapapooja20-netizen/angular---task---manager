import { Injectable, inject } from '@angular/core';
import { Observable, map, filter, switchMap, catchError, throwError } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';

  getTasks(): Observable<Task[]> {
    return this.http.get<any[]>(`${this.apiUrl}?_limit=10`).pipe(
      map(todos => todos.map(t => ({
        id: t.id,
        title: t.title,
        done: t.completed
      }))),
      catchError(() => throwError(() => new Error('Tasks load avvaledu. Malli try cheyandi.')))
    );
  }

  addTask(task: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<any>(this.apiUrl, {
      title: task.title,
      completed: task.done
    }).pipe(
      map(res => ({ id: res.id, title: res.title, done: res.completed })),
      catchError(() => throwError(() => new Error('Task save avvaledu. Malli try cheyandi.')))
    );
  }
  getFilteredTasks(filter$: Observable<string>): Observable<Task[]> {
  return filter$.pipe(
    filter(f => f === 'all' || f === 'done' || f === 'pending'),
    switchMap(f => this.getTasks().pipe(
      map(tasks => f === 'all' ? tasks : tasks.filter(t => f === 'done' ? t.done : !t.done))
    ))
  );
}
}
