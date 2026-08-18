import {
  Injectable,
  PLATFORM_ID,
  inject,
  isDevMode,
  signal,
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import {
  HubConnection,
  HubConnectionBuilder,
} from '@microsoft/signalr';

import { Subject } from 'rxjs';

export interface EnrollmentStatusEvent {
  id: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Injectable({
  providedIn: 'root',
})
export class LiveSyncService {

  private platformId = inject(PLATFORM_ID);

  private connection: HubConnection | null = null;

  private eventsSubject =
    new Subject<EnrollmentStatusEvent>();

  readonly events$ =
    this.eventsSubject.asObservable();

  readonly connectionState =
    signal<'connected' | 'reconnecting' | 'disconnected'>(
      'disconnected'
    );

  connect(): void {

    // SignalR only runs in the browser.
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Prevent duplicate connections.
    if (this.connection) {
      return;
    }

    this.connection =
      new HubConnectionBuilder()
        .withUrl('/hubs/tms')
        .withAutomaticReconnect([
          0,
          2000,
          10000,
          30000,
        ])
        .build();

    this.connection.on(
      'ReceiveEnrollmentStatusUpdated',
      (
        enrollmentId: string,
        status: 'Pending' | 'Approved' | 'Rejected'
      ) => {

        this.eventsSubject.next({
          id: enrollmentId,
          status,
        });

      }
    );

    this.connection.onreconnecting(() => {
      this.connectionState.set('reconnecting');
    });

    this.connection.onreconnected(() => {
      this.connectionState.set('connected');
    });

    this.connection.onclose(() => {
      this.connectionState.set('disconnected');
    });

    this.connection
      .start()
      .then(() => {

        this.connectionState.set('connected');

        if (isDevMode()) {
          console.log('SignalR connected');
        }

      })
      .catch((err) => {

        this.connectionState.set('disconnected');

        console.error(
          'SignalR connection error:',
          err
        );

      });
  }
}