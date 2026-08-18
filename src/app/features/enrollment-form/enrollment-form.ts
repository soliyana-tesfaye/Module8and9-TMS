import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { EnrollmentService } from '../../services/enrollment';


@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.scss',
})
export class EnrollmentForm {


  private api = inject(EnrollmentService);

  private router = inject(Router);



  studentId = 1;

  courseCode = '';

  message = '';



  submit() {


    this.api.create({

      studentId: this.studentId,

      courseCode: this.courseCode

    })
    .subscribe({

      next: (response) => {


        console.log(response);


        this.message =
          'Enrollment submitted successfully';



        setTimeout(() => {

          this.router.navigate([
            '/dashboard'
          ]);

        },1500);


      },


     error: (err) => {

  console.error("Enrollment API error:", err);

  console.error("Backend message:", err.error);

  this.message =
    err.error?.detail ??
    err.error?.title ??
    "Enrollment failed";

}

    });


  }


}
