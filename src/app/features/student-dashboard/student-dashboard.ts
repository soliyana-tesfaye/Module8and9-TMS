import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';

import { CourseCard } from '../../ui/course-card/course-card';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment';

import { Course } from '../../models/course.model';

@Component({
selector: 'app-student-dashboard',
standalone: true,
imports: [
CourseCard
],
templateUrl: './student-dashboard.html',
styleUrl: './student-dashboard.scss',
})
export class StudentDashboard {

private courseApi = inject(CourseService);

private enrollmentApi = inject(EnrollmentService);

coursesResource = rxResource({
stream: () => this.courseApi.getAll()
});

handleEnroll(course: Course) {

this.enrollmentApi.create({
  studentId: 1,

  // temporary mapping until backend exposes courseCode
  courseCode: course.code

}).subscribe({

  next: (result) => {

    console.log(
      'Enrollment successful',
      result
    );

    alert('Enrollment successful');

  },

  error: (err) => {

    console.error(
      'Enrollment failed',
      err
    );

    alert('Enrollment failed');

  }

});


}

}
