import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'reminder' | 'enrollment' | 'cancellation' | 'update' | 'system';
  activityId?: number;
  activityName?: string;
  date: Date;
  read: boolean;
  urgent: boolean;
  userId: number;
}

export interface Activity {
  id: number;
  name: string;
  date: Date;
  time: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications$ = new BehaviorSubject<Notification[]>([]);
  private notificationIdCounter = 1000;

  // Mock enrolled activities for demonstration
  private enrolledActivities: Activity[] = [
    {
      id: 1,
      name: 'Tech Conference 2024',
      date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      time: '09:00 AM',
      location: 'Convention Center, Hall A'
    },
    {
      id: 3,
      name: 'Cooking Masterclass',
      date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      time: '02:00 PM',
      location: 'Culinary Institute, Kitchen 3'
    },
    {
      id: 7,
      name: 'Fitness Bootcamp',
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Day after tomorrow
      time: '06:30 AM',
      location: 'Fitness Center, Outdoor Area'
    }
  ];

  constructor() {
    this.initializeNotifications();
    this.startNotificationChecker();
  }

  private initializeNotifications(): void {
    const initialNotifications: Notification[] = [
      {
        id: 1,
        title: 'Event Reminder',
        message: 'Your "Tech Conference 2024" event is tomorrow at 09:00 AM',
        type: 'reminder',
        activityId: 1,
        activityName: 'Tech Conference 2024',
        date: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        read: false,
        urgent: true,
        userId: 1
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
        urgent: false,
        userId: 1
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
        urgent: true,
        userId: 1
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
        urgent: false,
        userId: 1
      }
    ];

    this.notifications$.next(initialNotifications);
  }

  // Start checking for notifications every hour
  private startNotificationChecker(): void {
    // Check immediately
    this.checkForUpcomingEvents();
    
    // Then check every hour (3600000 ms)
    interval(3600000).subscribe(() => {
      this.checkForUpcomingEvents();
    });

    // For demo purposes, also check every 30 seconds to show real-time updates
    interval(30000).subscribe(() => {
      this.simulateRealTimeNotifications();
    });
  }

  private checkForUpcomingEvents(): void {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const oneHourFromNow = new Date(now.getTime() + 60 * 60 * 1000);

    this.enrolledActivities.forEach(activity => {
      // Check for day-before notifications
      if (this.isSameDay(activity.date, tomorrow)) {
        this.createDayBeforeNotification(activity);
      }

      // Check for hour-before notifications
      if (this.isWithinHour(activity.date, oneHourFromNow)) {
        this.createHourBeforeNotification(activity);
      }
    });
  }

  private createDayBeforeNotification(activity: Activity): void {
    const existingNotification = this.notifications$.value.find(
      n => n.activityId === activity.id && 
           n.type === 'reminder' && 
           n.message.includes('tomorrow')
    );

    if (!existingNotification) {
      const notification: Notification = {
        id: this.notificationIdCounter++,
        title: 'Event Reminder - Tomorrow',
        message: `Your "${activity.name}" event is tomorrow at ${activity.time}. Location: ${activity.location}`,
        type: 'reminder',
        activityId: activity.id,
        activityName: activity.name,
        date: new Date(),
        read: false,
        urgent: true,
        userId: 1
      };

      this.addNotification(notification);
    }
  }

  private createHourBeforeNotification(activity: Activity): void {
    const existingNotification = this.notifications$.value.find(
      n => n.activityId === activity.id && 
           n.type === 'reminder' && 
           n.message.includes('1 hour')
    );

    if (!existingNotification) {
      const notification: Notification = {
        id: this.notificationIdCounter++,
        title: 'Event Starting Soon',
        message: `Your "${activity.name}" event starts in 1 hour at ${activity.time}. Don't forget to bring any required materials!`,
        type: 'reminder',
        activityId: activity.id,
        activityName: activity.name,
        date: new Date(),
        read: false,
        urgent: true,
        userId: 1
      };

      this.addNotification(notification);
    }
  }

  private simulateRealTimeNotifications(): void {
    // Simulate random system notifications for demo
    const randomEvents = [
      'New activity "Digital Marketing Workshop" has been added',
      'Activity "Art Exhibition" has been updated with new details',
      'Reminder: Profile completion helps us recommend better activities'
    ];

    // 5% chance to create a new notification every 30 seconds
    if (Math.random() < 0.05) {
      const randomMessage = randomEvents[Math.floor(Math.random() * randomEvents.length)];
      
      const notification: Notification = {
        id: this.notificationIdCounter++,
        title: 'System Update',
        message: randomMessage,
        type: 'system',
        date: new Date(),
        read: false,
        urgent: false,
        userId: 1
      };

      this.addNotification(notification);
    }
  }

  private isSameDay(date1: Date, date2: Date): boolean {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
  }

  private isWithinHour(eventDate: Date, checkDate: Date): boolean {
    const timeDiff = Math.abs(eventDate.getTime() - checkDate.getTime());
    return timeDiff <= 60 * 60 * 1000; // 1 hour in milliseconds
  }

  // Public methods
  getNotifications(): Observable<Notification[]> {
    return this.notifications$.asObservable();
  }

  getUnreadCount(): Observable<number> {
    return this.notifications$.pipe(
      map(notifications => notifications.filter(n => !n.read).length)
    );
  }

  getUrgentCount(): Observable<number> {
    return this.notifications$.pipe(
      map(notifications => notifications.filter(n => !n.read && n.urgent).length)
    );
  }

  addNotification(notification: Notification): void {
    const currentNotifications = this.notifications$.value;
    this.notifications$.next([notification, ...currentNotifications]);
  }

  markAsRead(notificationId: number): void {
    const notifications = this.notifications$.value.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    this.notifications$.next(notifications);
  }

  deleteNotification(notificationId: number): void {
    const notifications = this.notifications$.value.filter(n => n.id !== notificationId);
    this.notifications$.next(notifications);
  }

  markAllAsRead(): void {
    const notifications = this.notifications$.value.map(n => ({ ...n, read: true }));
    this.notifications$.next(notifications);
  }

  clearAllNotifications(): void {
    this.notifications$.next([]);
  }

  // Activity enrollment notifications
  createEnrollmentNotification(activityName: string, activityId: number): void {
    const notification: Notification = {
      id: this.notificationIdCounter++,
      title: 'Enrollment Confirmed',
      message: `You have successfully enrolled in "${activityName}". Check your email for confirmation details.`,
      type: 'enrollment',
      activityId,
      activityName,
      date: new Date(),
      read: false,
      urgent: false,
      userId: 1
    };

    this.addNotification(notification);
  }

  createUnenrollmentNotification(activityName: string, activityId: number): void {
    const notification: Notification = {
      id: this.notificationIdCounter++,
      title: 'Unenrollment Confirmed',
      message: `You have been unenrolled from "${activityName}". Your spot is now available for others.`,
      type: 'cancellation',
      activityId,
      activityName,
      date: new Date(),
      read: false,
      urgent: false,
      userId: 1
    };

    this.addNotification(notification);
  }

  createActivityUpdateNotification(activityName: string, activityId: number, updateMessage: string): void {
    const notification: Notification = {
      id: this.notificationIdCounter++,
      title: 'Activity Update',
      message: `Update for "${activityName}": ${updateMessage}`,
      type: 'update',
      activityId,
      activityName,
      date: new Date(),
      read: false,
      urgent: true,
      userId: 1
    };

    this.addNotification(notification);
  }

  // Simulate adding a new enrolled activity (for testing)
  addEnrolledActivity(activity: Activity): void {
    this.enrolledActivities.push(activity);
    this.createEnrollmentNotification(activity.name, activity.id);
  }

  // Simulate removing an enrolled activity (for testing)
  removeEnrolledActivity(activityId: number): void {
    const activity = this.enrolledActivities.find(a => a.id === activityId);
    if (activity) {
      this.enrolledActivities = this.enrolledActivities.filter(a => a.id !== activityId);
      this.createUnenrollmentNotification(activity.name, activity.id);
    }
  }
}
