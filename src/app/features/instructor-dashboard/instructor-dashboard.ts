import { Component, inject, OnInit } from '@angular/core';
import { EnrollmentStore } from '../../store/enrollment.store';
import { AnalyticsChart } from '../analytics-chart/analytics-chart';

@Component({
selector: 'app-instructor-dashboard',
standalone: true,
imports: [AnalyticsChart],
templateUrl: './instructor-dashboard.html',
styleUrl: './instructor-dashboard.scss',
})
export class InstructorDashboard implements OnInit {

store = inject(EnrollmentStore);

ngOnInit(): void {
this.store.loadEnrollments();
}
}
