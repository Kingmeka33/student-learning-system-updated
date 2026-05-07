import { Assignment } from '../assignments/assignment.entity';
import { Student } from '../students/student.entity';
export declare class Course {
    id: string;
    title: string;
    code: string;
    assignments: Assignment[];
    students: Student[];
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date;
}
