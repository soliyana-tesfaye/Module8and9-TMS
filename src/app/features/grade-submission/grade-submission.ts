import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

import { Subject, exhaustMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import {
  GradePayload,
  GradeService,
} from '../../services/grade';

@Component({
  selector: 'tms-grade-submission',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],

  templateUrl: './grade-submission.html',
  styleUrl: './grade-submission.scss',
})
export class GradeSubmission {

  private api = inject(GradeService);
  private fb = inject(FormBuilder);

  gradeForm = this.fb.group({
    studentId: [
      101,
      [
        Validators.required,
        Validators.min(1),
      ],
    ],

    courseId: [
      302,
      [
        Validators.required,
        Validators.min(1),
      ],
    ],

    score: [
      88,
      [
        Validators.required,
        Validators.min(0),
        Validators.max(100),
      ],
    ],
  });

  isSubmitting = false;
  submissionStatus = '';

  private submitClick$ = new Subject<GradePayload>();

  constructor() {

    this.submitClick$
      .pipe(

        // Ignore additional clicks while the
        // current HTTP request is still running.
        exhaustMap(payload => {

          this.isSubmitting = true;
          this.submissionStatus =
            'Submitting grade to server...';

          return this.api.postGrade(payload);
        }),

        // Automatically unsubscribe when
        // Angular destroys this component.
        takeUntilDestroyed()

      )
      .subscribe({

        next: result => {

          this.isSubmitting = false;

          this.submissionStatus =
            `Grade saved successfully! Record ID: ${result.id}`;
        },

        error: err => {

          this.isSubmitting = false;

          this.submissionStatus =
            `Submission failed: ${
              err?.message || 'Server error'
            }`;
        },

      });
  }

  onSubmit(): void {

    if (this.gradeForm.invalid) {
      this.gradeForm.markAllAsTouched();
      return;
    }

    const rawValue = this.gradeForm.getRawValue();

    this.submitClick$.next({

      studentId: Number(rawValue.studentId),

      courseId: Number(rawValue.courseId),

      score: Number(rawValue.score),

    });
  }
}