import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { map } from "rxjs/operators";
import { Course, CourseDetail } from "../models/course.model";

interface PagedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

@Injectable({
  providedIn: "root",
})
export class CourseService {

  private http = inject(HttpClient);

  private baseUrl = "http://localhost:5000/api/v1/courses";

  getAll(page = 1, pageSize = 50) {

    return this.http
      .get<PagedResponse<Course>>(this.baseUrl, {
        params: {
          page: page.toString(),
          pageSize: pageSize.toString(),
        },
      })
      .pipe(
        map(response => response.items)
      );
  }

  getById(id: number) {
    return this.http.get<CourseDetail>(
      `${this.baseUrl}/${id}`
    );
  }
}
