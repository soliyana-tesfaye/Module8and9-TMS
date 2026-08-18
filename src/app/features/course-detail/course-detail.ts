import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss',
})
export class CourseDetail {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private api = inject(CourseService);

  courseResource = rxResource({
    params: () => ({
      id: Number(this.route.snapshot.paramMap.get('id'))
    }),
    stream: ({ params }) =>
      this.api.getById(params.id),
  });


  enroll(courseId: number) {
    this.router.navigate(['/enroll'], {
      queryParams: {
        courseId
      }
    });
  }

}
