import { Course } from '../courses/course.entity';
export declare class Assignment {
    id: string;
    title: string;
    dueDate: string;
    course: Course;
    createdAt: Date;
    updatedAt: Date;
}
