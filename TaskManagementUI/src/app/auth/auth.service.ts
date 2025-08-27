import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8080'; // ✅ api URL

  constructor(private http: HttpClient) {}


login(username: string, password: string): Observable<any> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  const body = { username, password };

  return this.http.post(`${this.apiUrl}/user/login`, body, { headers }).pipe(
    tap((response: any) => {
      if (response && response.token) {
        localStorage.setItem('token', response.token);
      } else {
        localStorage.removeItem('token');
      }
    })
  );
}

  logout(): void {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
