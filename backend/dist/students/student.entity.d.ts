import { Course } from '../courses/course.entity';
import { Profile } from '../profiles/profile.entity';
export declare class Student {
    id: string;
    name: string;
    email: string;
    profile: Profile;
    courses: Course[];
    createdAt: Date;
    updatedAt: Date;
}
