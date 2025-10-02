import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ActivityListComponent } from './components/activity-list/activity-list.component';
import { ActivityDetailComponent } from './components/activity-detail/activity-detail.component';
import { authGuard } from '../auth/auth.guard';

export const ADMIN_ROUTES: Routes = [
  { 
    path: '', 
    component: AdminDashboardComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'activities', 
    component: ActivityListComponent,
    canActivate: [authGuard]
  },
  { 
    path: 'activities/:id', 
    component: ActivityDetailComponent,
    canActivate: [authGuard]
  }
]; 