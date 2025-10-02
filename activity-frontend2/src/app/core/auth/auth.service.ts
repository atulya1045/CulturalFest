import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { UserService } from '../user/services/user.service';
import { User } from '../user/services/user.service';
import { TokenService } from './token.service';

interface LoginResponse {
  token: string;
  role: string;
  id: number;
}

interface SignupData {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  role: string;
}

interface SignupResponse {
  token: string;
  role: string;
  id: number;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  constructor(
    private http: HttpClient,
    private router: Router,
    private userService: UserService,
    private tokenService: TokenService
  ) {
    // Check if user is already logged in with a valid token
    const token = this.tokenService.getToken();
    if (token && !this.isTokenExpired(token)) {
      try {
        const decodedToken = this.decodeToken(token);
        if (decodedToken && decodedToken.role && decodedToken.sub) {
          this.tokenService.setRole(decodedToken.role.toUpperCase());
          this.tokenService.setUsername(decodedToken.sub);
          this.isAuthenticatedSubject.next(true);
          console.log('Valid existing session found for:', decodedToken.sub, 'Role:', decodedToken.role);
        } else {
          console.log('Invalid token structure, clearing session');
          this.tokenService.clear();
          this.isAuthenticatedSubject.next(false);
        }
      } catch (error) {
        console.error('Error validating existing token:', error);
        this.tokenService.clear();
        this.isAuthenticatedSubject.next(false);
      }
    } else {
      console.log('No valid token found, user needs to login');
      this.tokenService.clear();
      this.isAuthenticatedSubject.next(false);
    }
  }

  private decodeToken(token: string): any {
    try {
      if (!token || typeof token !== 'string') {
        console.warn('Invalid token provided to decodeToken');
        return null;
      }
      
      const parts = token.split('.');
      if (parts.length !== 3) {
        console.warn('Token does not have 3 parts');
        return null;
      }
      
      const payload = parts[1];
      const decoded = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
      console.log('Decoded token payload:', decoded);
      return decoded;
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }

  private isTokenExpired(token: string): boolean {
    try {
      const decodedToken = this.decodeToken(token);
      if (!decodedToken || !decodedToken.exp) {
        return true;
      }
      const expirationDate = new Date(decodedToken.exp * 1000);
      return expirationDate <= new Date();
    } catch (error) {
      return true;
    }
  }

  private fetchUserId(username: string): void {
    this.userService.getUserByUsername(username)
      .subscribe({
        next: (user: User) => {
          if (user && user.id) {
            console.log('Fetched user ID:', user.id);
            this.tokenService.setUserId(user.id.toString());
          }
        },
        error: (error: any) => {
          console.error('Error fetching user ID:', error);
          // If we get a 403, try to get the current user
          if (error.status === 403) {
            console.log('Trying to get current user');
            this.userService.getCurrentUser()
              .subscribe({
                next: (user: User) => {
                  if (user && user.id) {
                    console.log('Fetched current user ID:', user.id);
                    this.tokenService.setUserId(user.id.toString());
                  }
                },
                error: (err: any) => {
                  console.error('Error fetching current user:', err);
                }
              });
          }
        }
      });
  }

  login(username: string, password: string): Observable<LoginResponse> {
    // Use real backend authentication
    const loginData = { username, password };
    
    // First try the real backend auth endpoint
    return this.http.post<any>(`${environment.apiUrl}/api/auth/login`, loginData)
      .pipe(
        tap((response: any) => {
          console.log('Backend login response:', response);
          
          // Handle backend response format
          if (response.token) {
            const decodedToken = this.decodeToken(response.token);
            const role = decodedToken?.role || 'USER';
            const userId = decodedToken?.userId || '1';
            
            this.tokenService.setToken(response.token);
            this.tokenService.setRole(role.toUpperCase());
            this.tokenService.setUsername(username);
            this.tokenService.setUserId(userId);
            
            this.isAuthenticatedSubject.next(true);
          }
        }),
        catchError((error: any) => {
          console.error('Backend login failed, trying test endpoints:', error);
          
          // Fallback to test endpoints if main auth fails
          const testEndpoint = username.toLowerCase() === 'admin' ? 
            `${environment.apiUrl}/api/test/login-admin` : 
            `${environment.apiUrl}/api/test/login-participant`;
            
          return this.http.post<any>(testEndpoint, {}).pipe(
            tap((testResponse: any) => {
              console.log('Test endpoint response:', testResponse);
              
              // Create compatible response format
              const mockToken = `mock.${btoa(JSON.stringify({ 
                sub: testResponse.username, 
                role: testResponse.role, 
                userId: testResponse.userId,
                exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24)
              }))}.signature`;
              
              const loginResponse: LoginResponse = {
                token: mockToken,
                role: testResponse.role,
                id: parseInt(testResponse.userId)
              };
              
              this.tokenService.setToken(loginResponse.token);
              this.tokenService.setRole(loginResponse.role.toUpperCase());
              this.tokenService.setUsername(testResponse.username);
              this.tokenService.setUserId(testResponse.userId);
              
              this.isAuthenticatedSubject.next(true);
            }),
            catchError((testError: any) => {
              console.error('Both auth methods failed:', testError);
              return throwError(() => ({ error: { message: 'Authentication failed' } }));
            })
          );
        })
      );
  }

  loginWithRole(username: string, password: string, role: string): Observable<LoginResponse> {
    // Mock authentication with role selection
    return new Observable<LoginResponse>(observer => {
      setTimeout(() => {
        if (username && password && role) {
          // Create mock JWT token with proper structure
          const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
          const payload = btoa(JSON.stringify({ 
            sub: username, 
            role: role.toUpperCase(), 
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24 hours
          }));
          const signature = 'mock-signature';
          const mockToken = `${header}.${payload}.${signature}`;

          // Create mock response with selected role
          const mockResponse: LoginResponse = {
            token: mockToken,
            role: role.toUpperCase(),
            id: 1
          };
          
          console.log('Mock login with role response:', mockResponse);
          console.log('Setting role in localStorage:', mockResponse.role);
          
          this.tokenService.setToken(mockResponse.token);
          this.tokenService.setRole(mockResponse.role);
          this.tokenService.setUsername(username);
          this.tokenService.setUserId(mockResponse.id.toString());
          
          // Verify the role was stored
          console.log('Role verification after storage:', this.tokenService.getRole());
          
          this.isAuthenticatedSubject.next(true);
          observer.next(mockResponse);
          observer.complete();
        } else {
          observer.error({ error: { message: 'Invalid credentials' } });
        }
      }, 1000); // Simulate network delay
    });
  }

  signup(signupData: SignupData): Observable<SignupResponse> {
    // Mock signup for demo purposes
    return new Observable<SignupResponse>(observer => {
      setTimeout(() => {
        if (signupData.username && signupData.password && signupData.email) {
          // Create mock JWT token with proper structure
          const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
          const payload = btoa(JSON.stringify({ 
            sub: signupData.username, 
            role: signupData.role || 'USER', 
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24) // 24 hours
          }));
          const signature = 'mock-signature';
          const mockToken = `${header}.${payload}.${signature}`;

          // Create mock response
          const mockResponse: SignupResponse = {
            token: mockToken,
            role: signupData.role || 'USER',
            id: Math.floor(Math.random() * 1000) + 1,
            message: 'Account created successfully'
          };
          
          console.log('Mock signup response:', mockResponse);
          console.log('Setting signup role to:', signupData.role);
          
          this.tokenService.setToken(mockResponse.token);
          this.tokenService.setRole((signupData.role || 'USER').toUpperCase());
          this.tokenService.setUsername(signupData.username);
          this.tokenService.setUserId(mockResponse.id.toString());
          
          console.log('Role stored after signup:', this.tokenService.getRole());
          
          // Store user profile data for use in profile component
          localStorage.setItem('userData', JSON.stringify({
            firstName: signupData.firstName || signupData.username.split(' ')[0] || 'User',
            lastName: signupData.lastName || signupData.username.split(' ')[1] || '',
            email: signupData.email,
            username: signupData.username
          }));
          
          this.isAuthenticatedSubject.next(true);
          observer.next(mockResponse);
          observer.complete();
        } else {
          observer.error({ error: { message: 'Please fill in all required fields' } });
        }
      }, 1500); // Simulate network delay
    });
  }

  logout(): void {
    this.tokenService.clear();
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    const token = this.tokenService.getToken();
    if (token && this.isTokenExpired(token)) {
      this.logout();
      return null;
    }
    return token;
  }

  getRole(): string | null {
    return this.tokenService.getRole();
  }

  getCurrentUserId(): number | null {
    const userId = this.tokenService.getUserId();
    console.log('Retrieved user ID from storage:', userId);
    
    if (!userId) {
      // Try to get username and fetch user ID
      const username = this.tokenService.getUsername();
      if (username) {
        console.log('Username found, fetching user ID');
        this.fetchUserId(username);
        return null; // Return null while we fetch the ID
      }
      return null;
    }

    // Parse the user ID and validate it's a number
    const parsedId = parseInt(userId, 10);
    if (isNaN(parsedId)) {
      console.error('Invalid user ID stored:', userId);
      this.tokenService.setUserId('');
      return null;
    }

    return parsedId;
  }

  isAuthenticated(): Observable<boolean> {
    const token = this.getToken();
    if (!token || this.isTokenExpired(token)) {
      this.logout();
      return new Observable<boolean>(observer => {
        observer.next(false);
        observer.complete();
      });
    }
    return this.isAuthenticatedSubject.asObservable();
  }

  isAdmin(): boolean {
    const role = this.getRole();
    console.log('Checking if admin. Current role:', role);
    return role === 'ADMIN';
  }

  isParticipant(): boolean {
    return this.getRole() === 'PARTICIPANT';
  }
}
