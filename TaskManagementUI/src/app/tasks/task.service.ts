// // import { Injectable } from '@angular/core';
// // import { HttpClient } from '@angular/common/http';
// // import { Task } from '../models/task.model';
// // import { Observable } from 'rxjs';

// // @Injectable({
// //   providedIn: 'root'
// // })
// // export class TaskService {
// //   private apiUrl = 'http://localhost:8080/tasks';

// //   constructor(private http: HttpClient) {}

// //   getTasks(): Observable<Task[]> {
// //     return this.http.get<Task[]>(this.apiUrl);
// //   }

// //   getTaskById(id: number): Observable<Task> {
// //     return this.http.get<Task>(`${this.apiUrl}/${id}`);
// //   }

// //   addTask(task: Task): Observable<Task> {
// //     return this.http.post<Task>(this.apiUrl, task);
// //   }

// //   updateTask(task: Task): Observable<Task> {
// //     return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task);
// //   }

// //   deleteTask(id: number): Observable<void> {
// //     return this.http.delete<void>(`${this.apiUrl}/${id}`);
// //   }
// // }

// import { Injectable } from '@angular/core';
// import { HttpClient, HttpErrorResponse } from '@angular/common/http';
// import { Task } from '../models/task.model';
// import { Observable, throwError } from 'rxjs';
// import { catchError } from 'rxjs/operators';

// @Injectable({
//   providedIn: 'root'
// })
// export class TaskService {
//   private apiUrl = 'http://localhost:8080/tasks';

//   constructor(private http: HttpClient) {}

//   // Get all tasks
//   getTasks(): Observable<Task[]> {
//     return this.http.get<Task[]>(this.apiUrl);
//   }

//   // Get a task by its ID
//   getTaskById(id: number): Observable<Task> {
//     return this.http.get<Task>(`${this.apiUrl}/${id}`).pipe(
//       catchError(this.handleError)
//     );
//   }

//   // Add a new task
//   addTask(task: Task): Observable<Task> {
//     return this.http.post<Task>(this.apiUrl, task).pipe(
//       catchError(this.handleError)
//     );
//   }

//   // Update an existing task
//   updateTask(task: Task): Observable<Task> {
//     return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task).pipe(
//       catchError(this.handleError)
//     );
//   }

//   // Delete a task
//   deleteTask(id: number): Observable<void> {
//     return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
//       catchError(this.handleError)
//     );
//   }

//   // Error handler method
//   private handleError(error: HttpErrorResponse) {
//     let errorMessage = 'An unknown error occurred!';

//     if (error.error instanceof ErrorEvent) {
//       // Client-side or network error
//       errorMessage = `Error: ${error.error.message}`;
//     } else {
//       // Backend error
//       errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
//     }

//     // Log the error (you can log it to an external service or console)
//     console.error(errorMessage);

//     // Return an observable with a user-facing error message
//     return throwError(() => new Error(errorMessage));
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Task } from '../models/task.model';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private apiUrl = 'http://localhost:8080/tasks';

  constructor(private http: HttpClient) {}
  
private getAuthHeaders() {
  const token = localStorage.getItem('auth_token');
  if (!token) {
    console.error('No authentication token found');
    // You could also redirect to login page or show an error message
    return new HttpHeaders(); // Return empty headers if no token
  }
  return new HttpHeaders().set('Authorization', `Bearer ${token}`);
}

  // Get all tasks
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl, { headers: this.getAuthHeaders(), withCredentials: true }).pipe(
      catchError(this.handleError)
    );
  }

  // Get a task by its ID
  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`, { withCredentials: true }).pipe(
      catchError(this.handleError)
    );
  }

  // Add a new task
  addTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task, { withCredentials: true }).pipe(
      catchError(this.handleError)
    );
  }

  // Update an existing task
  updateTask(task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task, { withCredentials: true }).pipe(
      catchError(this.handleError)
    );
  }

  // Delete a task
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { withCredentials: true }).pipe(
      catchError(this.handleError)
    );
  }

  // Error handler method
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Backend error
      if (error.status === 0) {
        errorMessage = 'CORS Error: The backend server may not be configured to handle requests from this origin.';
      } else {
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
    }

    // Log the error (you can log it to an external service or console)
    console.error(errorMessage);

    // Return an observable with a user-facing error message
    return throwError(() => new Error(errorMessage));
  }
}
