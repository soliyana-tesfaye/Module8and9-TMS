import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },

  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/instructor-dashboard/instructor-dashboard')
        .then(m => m.InstructorDashboard),
  },

  {
    path: 'student-dashboard',
    loadComponent: () =>
      import('./features/student-dashboard/student-dashboard')
        .then(m => m.StudentDashboard),
  },

  {
    path: 'courses/:id',
    loadComponent: () =>
      import('./features/course-detail/course-detail')
        .then(m => m.CourseDetail),
  },

  {
    path: 'enroll',
    loadComponent: () =>
      import('./features/enrollment-form/enrollment-form')
        .then(m => m.EnrollmentForm),
  },

  {
    path: 'enrollments',
    loadComponent: () =>
      import('./features/enrollment-list/enrollment-list')
        .then(m => m.EnrollmentListComponent),
  },

  {
    path: 'summary',
    loadComponent: () =>
      import('./features/dashboard-summary/dashboard-summary')
        .then(m => m.DashboardSummaryComponent),
  },

{
  path: 'grade-submission',
  loadComponent: () =>
    import('./features/grade-submission/grade-submission')
      .then(m => m.GradeSubmission),
},  

];