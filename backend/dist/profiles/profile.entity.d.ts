import { Student } from '../students/student.entity';
export declare class Profile {
    id: string;
    bio: string;
    avatarUrl?: string;
    student: Student;
    createdAt: Date;
    updatedAt: Date;
}
