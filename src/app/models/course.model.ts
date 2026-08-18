export interface Course {

  id: number;

  code: string;

  title: string;

  instructor: string;

  credits: number;

  description: string;

}



export interface CourseDetail {

  id: number;

  code: string;

  title: string;

  description: string;

  instructor: string;

  credits: number;

  maxCapacity?: number;

  enrollmentCount?: number;

}
