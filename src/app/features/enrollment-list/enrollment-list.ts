import { Component, effect, inject, viewChild } from '@angular/core';

import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';

import {
  MatPaginator,
  MatPaginatorModule
} from '@angular/material/paginator';

import {
  MatSort,
  MatSortModule
} from '@angular/material/sort';

import { MatButtonModule } from '@angular/material/button';

import { EnrollmentStore } from '../../store/enrollment.store';
import { Enrollment } from '../../models/enrollment.model';

@Component({
  selector: 'tms-enrollment-list',
  standalone: true,

  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule
  ],

  templateUrl: './enrollment-list.html',
  styleUrl: './enrollment-list.scss',
})
export class EnrollmentListComponent {

  store = inject(EnrollmentStore);

  displayedColumns = [
    'studentName',
    'courseName',
    'status',
    'actions'
  ];

  dataSource = new MatTableDataSource<Enrollment>([]);

  readonly paginator = viewChild.required(MatPaginator);
  readonly sort = viewChild.required(MatSort);

  constructor() {

    // Keep Material table synchronized with the store
    effect(() => {
      this.dataSource.data = this.store.entities();
    });

    // Connect paginator and sorting
    effect(() => {
      this.dataSource.paginator = this.paginator();
      this.dataSource.sort = this.sort();
    });

    // Load enrollments
    this.store.loadEnrollments();
  }

  onApprove(id: string): void {
    this.store.approveEnrollment(id);
  }
}