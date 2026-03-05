import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

export interface User {
  id: number;
  username: string;
  password: string;
  fullName: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = 'http://localhost:3000';
  private readonly storageKey = 'car-parts-user';

  readonly currentUser = signal<User | null>(null);

  constructor(private http: HttpClient, private router: Router) {
    const storedUser = this.getStoredUser();
    if (storedUser) {
      this.currentUser.set(storedUser);
    }
  }

  restoreFromStorage() {
    const storedUser = this.getStoredUser();
    if (storedUser) {
      this.currentUser.set(storedUser);
    }
  }

  login(username: string, password: string) {
    return this.http
      .get<User[]>(`${this.apiUrl}/users`, {
        params: { username, password },
      })
      .pipe(
        tap((users) => {
          if (users.length === 1) {
            this.setUser(users[0]);
          } else {
            throw new Error('Invalid credentials');
          }
        }),
      );
  }

  logout() {
    this.currentUser.set(null);
    if (typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined') {
      window.sessionStorage.removeItem(this.storageKey);
    }
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }

  private setUser(user: User) {
    this.currentUser.set(user);
    if (typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined') {
      window.sessionStorage.setItem(this.storageKey, JSON.stringify(user));
    }
  }

  private getStoredUser(): User | null {
    if (typeof window === 'undefined' || typeof window.sessionStorage === 'undefined') {
      return null;
    }
    const raw = window.sessionStorage.getItem(this.storageKey);
    if (!raw) {
      return null;
    }
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }
}

