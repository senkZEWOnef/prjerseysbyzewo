import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface AuthResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'pr-jerseys-token';
  private readonly USER_KEY = 'pr-jerseys-user';
  
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    // Check if user is already logged in on service initialization
    this.initializeAuthState();
  }

  private initializeAuthState(): void {
    // Only initialize auth state on the browser side
    if (isPlatformBrowser(this.platformId)) {
      const token = this.getStoredToken();
      const user = this.getStoredUser();
      
      if (token && user) {
        this.isLoggedInSubject.next(true);
        this.currentUserSubject.next(user);
      }
    }
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    // Simulate API call with mock data
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock validation - in real app, this would be API call
        if (email && password.length >= 6) {
          const mockUser: User = {
            id: '1',
            name: 'Usuario Demo',
            email: email,
            createdAt: new Date()
          };
          
          const mockToken = 'mock-jwt-token-' + Date.now();
          
          const authResponse: AuthResponse = {
            user: mockUser,
            token: mockToken
          };
          
          // Store auth data
          this.storeAuthData(authResponse);
          
          // Update observables
          this.isLoggedInSubject.next(true);
          this.currentUserSubject.next(mockUser);
          
          resolve(authResponse);
        } else {
          reject(new Error('Credenciales inválidas'));
        }
      }, 1000); // Simulate network delay
    });
  }

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    // Simulate API call with mock data
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock validation
        if (name && email && password.length >= 6) {
          const mockUser: User = {
            id: Date.now().toString(),
            name: name,
            email: email,
            createdAt: new Date()
          };
          
          const mockToken = 'mock-jwt-token-' + Date.now();
          
          const authResponse: AuthResponse = {
            user: mockUser,
            token: mockToken
          };
          
          // Store auth data
          this.storeAuthData(authResponse);
          
          // Update observables
          this.isLoggedInSubject.next(true);
          this.currentUserSubject.next(mockUser);
          
          resolve(authResponse);
        } else {
          reject(new Error('Datos de registro inválidos'));
        }
      }, 1000); // Simulate network delay
    });
  }

  logout(): void {
    // Clear stored data (only on browser)
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.TOKEN_KEY);
      localStorage.removeItem(this.USER_KEY);
    }
    
    // Update observables
    this.isLoggedInSubject.next(false);
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return this.getStoredToken();
  }

  isAuthenticated(): boolean {
    return this.isLoggedInSubject.value;
  }

  // Private helper methods
  private storeAuthData(authResponse: AuthResponse): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.TOKEN_KEY, authResponse.token);
      localStorage.setItem(this.USER_KEY, JSON.stringify(authResponse.user));
    }
  }

  private getStoredToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  private getStoredUser(): User | null {
    if (isPlatformBrowser(this.platformId)) {
      const userData = localStorage.getItem(this.USER_KEY);
      if (userData) {
        try {
          return JSON.parse(userData);
        } catch {
          return null;
        }
      }
    }
    return null;
  }

  // Mock methods for demo - in real app these would make HTTP calls
  async forgotPassword(email: string): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Password reset email sent to ${email}`);
        resolve();
      }, 1000);
    });
  }

  async updateProfile(userData: Partial<User>): Promise<User> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentUser = this.getCurrentUser();
        if (currentUser) {
          const updatedUser = { ...currentUser, ...userData };
          this.currentUserSubject.next(updatedUser);
          if (isPlatformBrowser(this.platformId)) {
            localStorage.setItem(this.USER_KEY, JSON.stringify(updatedUser));
          }
          resolve(updatedUser);
        }
      }, 1000);
    });
  }
}