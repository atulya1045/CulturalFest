import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatBadgeModule } from '@angular/material/badge';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: Date;
  gender: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  bio: string;
  interests: string[];
  profilePicture?: string;
  notificationPreferences: {
    emailNotifications: boolean;
    smsNotifications: boolean;
    dayBeforeReminder: boolean;
    hourBeforeReminder: boolean;
    enrollmentConfirmation: boolean;
  };
}

interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'reminder' | 'enrollment' | 'cancellation' | 'update';
  activityId?: number;
  activityName?: string;
  date: Date;
  read: boolean;
  urgent: boolean;
}

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    MatSlideToggleModule,
    MatChipsModule,
    MatBadgeModule,
    MatListModule,
    MatDividerModule,
    MatTooltipModule,
    RouterLink
  ],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.scss'
})
export class UserProfileComponent implements OnInit {
  profileForm: FormGroup;
  notificationForm: FormGroup;
  isEditing = false;
  loading = false;
  
  userProfile: UserProfile = {
    id: 1,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: new Date(),
    gender: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    bio: '',
    interests: ['Technology', 'Fitness'],
    notificationPreferences: {
      emailNotifications: true,
      smsNotifications: true,
      dayBeforeReminder: true,
      hourBeforeReminder: false,
      enrollmentConfirmation: true
    }
  };

  notifications: Notification[] = [
    {
      id: 1,
      title: 'Event Reminder',
      message: 'Your "Tech Conference 2024" event is tomorrow at 09:00 AM',
      type: 'reminder',
      activityId: 1,
      activityName: 'Tech Conference 2024',
      date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      read: false,
      urgent: true
    },
    {
      id: 2,
      title: 'Enrollment Confirmed',
      message: 'You have successfully enrolled in "Yoga & Wellness Workshop"',
      type: 'enrollment',
      activityId: 2,
      activityName: 'Yoga & Wellness Workshop',
      date: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      read: true,
      urgent: false
    },
    {
      id: 3,
      title: 'Event Reminder',
      message: 'Your "Cooking Masterclass" event is tomorrow at 02:00 PM',
      type: 'reminder',
      activityId: 3,
      activityName: 'Cooking Masterclass',
      date: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      read: false,
      urgent: true
    },
    {
      id: 4,
      title: 'Activity Update',
      message: 'Location changed for "Photography Workshop" - now at City Park, Studio B',
      type: 'update',
      activityId: 4,
      activityName: 'Photography Workshop',
      date: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      read: true,
      urgent: false
    }
  ];

  availableInterests = [
    'Technology', 'Fitness', 'Cooking', 'Photography', 'Business', 
    'Art', 'Music', 'Sports', 'Travel', 'Reading', 'Gaming', 'Dancing'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.profileForm = this.fb.group({
      firstName: [this.userProfile.firstName, Validators.required],
      lastName: [this.userProfile.lastName, Validators.required],
      email: [this.userProfile.email, [Validators.required, Validators.email]],
      phone: [this.userProfile.phone, Validators.required],
      dateOfBirth: [this.userProfile.dateOfBirth, Validators.required],
      gender: [this.userProfile.gender],
      emergencyContactName: [this.userProfile.emergencyContactName, Validators.required],
      emergencyContactPhone: [this.userProfile.emergencyContactPhone, Validators.required],
      bio: [this.userProfile.bio]
    });

    this.notificationForm = this.fb.group({
      emailNotifications: [this.userProfile.notificationPreferences.emailNotifications],
      smsNotifications: [this.userProfile.notificationPreferences.smsNotifications],
      dayBeforeReminder: [this.userProfile.notificationPreferences.dayBeforeReminder],
      hourBeforeReminder: [this.userProfile.notificationPreferences.hourBeforeReminder],
      enrollmentConfirmation: [this.userProfile.notificationPreferences.enrollmentConfirmation]
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
    this.checkForUpcomingEvents();
  }

  private loadUserProfile(): void {
    // Get user data from localStorage (from signup/login)
    const storedUserData = localStorage.getItem('userData');
    const username = localStorage.getItem('username') || 'User';
    
    if (storedUserData) {
      try {
        const userData = JSON.parse(storedUserData);
        this.userProfile = {
          ...this.userProfile,
          firstName: userData.firstName || username.split(' ')[0] || 'User',
          lastName: userData.lastName || username.split(' ')[1] || '',
          email: userData.email || `${username.toLowerCase().replace(' ', '.')}@example.com`,
          phone: userData.phone || '+1 (555) 123-4567',
          dateOfBirth: userData.dateOfBirth ? new Date(userData.dateOfBirth) : new Date('1990-01-01'),
          gender: userData.gender || 'prefer-not-to-say',
          emergencyContactName: userData.emergencyContactName || 'Emergency Contact',
          emergencyContactPhone: userData.emergencyContactPhone || '+1 (555) 987-6543',
          bio: userData.bio || `Hello! I'm ${userData.firstName || username} and I love participating in activities and events.`
        };
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        this.setDefaultUserProfile(username);
      }
    } else {
      this.setDefaultUserProfile(username);
    }

    // Update form with loaded data
    this.profileForm.patchValue(this.userProfile);
  }

  private setDefaultUserProfile(username: string): void {
    const firstName = username.split(' ')[0] || 'User';
    const lastName = username.split(' ')[1] || '';
    
    this.userProfile = {
      ...this.userProfile,
      firstName: firstName,
      lastName: lastName,
      email: `${username.toLowerCase().replace(' ', '.')}@example.com`,
      phone: '+1 (555) 123-4567',
      dateOfBirth: new Date('1990-01-01'),
      gender: 'prefer-not-to-say',
      emergencyContactName: 'Emergency Contact',
      emergencyContactPhone: '+1 (555) 987-6543',
      bio: `Hello! I'm ${firstName} and I love participating in activities and events.`
    };
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      // Reset form to original values
      this.profileForm.patchValue(this.userProfile);
    }
  }

  saveProfile(): void {
    if (this.profileForm.valid) {
      this.loading = true;
      
      // Simulate API call
      setTimeout(() => {
        this.userProfile = { ...this.userProfile, ...this.profileForm.value };
        this.isEditing = false;
        this.loading = false;
        
        // Add success notification
        this.addNotification({
          title: 'Profile Updated',
          message: 'Your profile has been successfully updated',
          type: 'update',
          urgent: false
        });
      }, 1000);
    }
  }

  saveNotificationPreferences(): void {
    this.loading = true;
    
    // Simulate API call
    setTimeout(() => {
      this.userProfile.notificationPreferences = { ...this.notificationForm.value };
      this.loading = false;
      
      // Add success notification
      this.addNotification({
        title: 'Preferences Updated',
        message: 'Your notification preferences have been saved',
        type: 'update',
        urgent: false
      });
    }, 500);
  }

  addInterest(interest: string): void {
    if (!this.userProfile.interests.includes(interest)) {
      this.userProfile.interests.push(interest);
    }
  }

  removeInterest(interest: string): void {
    this.userProfile.interests = this.userProfile.interests.filter(i => i !== interest);
  }

  markNotificationAsRead(notificationId: number): void {
    const notification = this.notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
    }
  }

  deleteNotification(notificationId: number): void {
    this.notifications = this.notifications.filter(n => n.id !== notificationId);
  }

  getUnreadNotificationCount(): number {
    return this.notifications.filter(n => !n.read).length;
  }

  getUrgentNotificationCount(): number {
    return this.notifications.filter(n => !n.read && n.urgent).length;
  }

  private addNotification(notification: Partial<Notification>): void {
    const newNotification: Notification = {
      id: Date.now(),
      date: new Date(),
      read: false,
      urgent: false,
      ...notification
    } as Notification;
    
    this.notifications.unshift(newNotification);
  }

  private checkForUpcomingEvents(): void {
    // Simulate checking for events happening tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // This would normally check enrolled activities from a service
    // For demo, we'll simulate finding upcoming events
    if (this.userProfile.notificationPreferences.dayBeforeReminder) {
      this.simulateDayBeforeNotifications();
    }
  }

  private simulateDayBeforeNotifications(): void {
    // Simulate finding events happening tomorrow and creating notifications
    const upcomingEvents = [
      { id: 1, name: 'Tech Conference 2024', time: '09:00 AM' },
      { id: 3, name: 'Cooking Masterclass', time: '02:00 PM' }
    ];

    upcomingEvents.forEach(event => {
      // Check if notification already exists
      const existingNotification = this.notifications.find(
        n => n.activityId === event.id && n.type === 'reminder'
      );

      if (!existingNotification) {
        this.addNotification({
          title: 'Event Reminder',
          message: `Your "${event.name}" event is tomorrow at ${event.time}`,
          type: 'reminder',
          activityId: event.id,
          activityName: event.name,
          urgent: true
        });
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
