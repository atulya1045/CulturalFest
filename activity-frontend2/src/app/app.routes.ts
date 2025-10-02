import { Routes } from '@angular/router';

export const routes: Routes = [
  // Auth Routes
  {
    path: 'login',
    loadComponent: () => import('./core/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'signup',
    loadComponent: () => import('./core/auth/signup/signup.component').then(m => m.SignupComponent)
  },
  
  // Admin Routes
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'admin/activities',
    loadComponent: () => import('./features/admin/activity-list/activity-list.component').then(m => m.ActivityListComponent)
  },
  
  // User Routes
  {
    path: 'user/dashboard',
    loadComponent: () => import('./components/user/user-dashboard/user-dashboard.component').then(m => m.UserDashboardComponent)
  },
  {
    path: 'user/profile',
    loadComponent: () => import('./components/user/user-profile/user-profile.component').then(m => m.UserProfileComponent)
  },
  
  // Debug Route
  {
    path: 'debug',
    loadComponent: () => import('./components/debug/debug.component').then(m => m.DebugComponent)
  },
  
  // Legacy redirects for backward compatibility
  {
    path: 'dashboard',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'activities',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'participants',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'venues',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'reports',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  
  // Default Routes
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  { 
    path: '**', 
    redirectTo: '/login' 
  }
];
