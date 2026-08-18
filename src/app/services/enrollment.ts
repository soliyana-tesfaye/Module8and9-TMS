import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Enrollment } from '../models/enrollment.model';


@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {


  private http = inject(HttpClient);


  private baseUrl =
    'http://localhost:5000/api/v2/enrollments';



  getAll(): Observable<Enrollment[]> {

    return this.http.get<Enrollment[]>(
      this.baseUrl
    );

  }




  create(data:
    | {
        studentId: number;
        courseCode: string;
      }
    | {
        studentId: number;
        studentName: string;
        courseId: number;
      }

  ): Observable<any> {



    let payload;



    if ('courseCode' in data) {


      payload = {

        studentId: data.studentId,

        courseCode: data.courseCode

      };


    } else {


      payload = {

        studentId: data.studentId,

        courseCode: String(data.courseId)

      };


    }



    return this.http.post<any>(

      this.baseUrl,

      payload

    );


  }





  approve(id: string): Observable<void> {


    return this.http.post<void>(

      `${this.baseUrl}/${id}/approve`,

      {}

    );


  }


}
