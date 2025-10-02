import { Routes } from '@angular/router';
import { AdminActivityDetailsComponent } from './activity-details.component';

export const ACTIVITY_DETAILS_ROUTES: Routes = [
  {
    path: ':id',
    component: AdminActivityDetailsComponent
  }
]; 