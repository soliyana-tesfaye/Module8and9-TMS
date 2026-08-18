import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course } from '../../models/course.model';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {

  @Input()
  course!: Course;

  @Output()
  enroll = new EventEmitter<Course>();

  enrollCourse() {
    this.enroll.emit(this.course);
  }
}
