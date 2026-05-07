"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialProductionSchema1714380000000 = void 0;
class InitialProductionSchema1714380000000 {
    constructor() {
        this.name = 'InitialProductionSchema1714380000000';
    }
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE app_user (id varchar(36) NOT NULL, name varchar(255) NOT NULL, email varchar(255) NOT NULL, passwordHash varchar(255) NOT NULL, role varchar(20) NOT NULL DEFAULT 'student', createdAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updatedAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX IDX_app_user_email (email), PRIMARY KEY (id)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE student (id varchar(36) NOT NULL, name varchar(255) NOT NULL, email varchar(255) NOT NULL, createdAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updatedAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX IDX_student_email (email), PRIMARY KEY (id)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE course (id varchar(36) NOT NULL, title varchar(255) NOT NULL, code varchar(255) NOT NULL, createdAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updatedAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), deletedAt datetime(6) NULL, UNIQUE INDEX IDX_course_code (code), PRIMARY KEY (id)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE profile (id varchar(36) NOT NULL, bio varchar(255) NOT NULL, avatarUrl varchar(255) NULL, createdAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updatedAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), studentId varchar(36) NULL, UNIQUE INDEX REL_profile_student (studentId), PRIMARY KEY (id)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE assignment (id varchar(36) NOT NULL, title varchar(255) NOT NULL, dueDate date NOT NULL, createdAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updatedAt datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), courseId varchar(36) NULL, PRIMARY KEY (id)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE student_courses_course (studentId varchar(36) NOT NULL, courseId varchar(36) NOT NULL, INDEX IDX_join_student (studentId), INDEX IDX_join_course (courseId), PRIMARY KEY (studentId, courseId)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE profile ADD CONSTRAINT FK_profile_student FOREIGN KEY (studentId) REFERENCES student(id) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE assignment ADD CONSTRAINT FK_assignment_course FOREIGN KEY (courseId) REFERENCES course(id) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE student_courses_course ADD CONSTRAINT FK_join_student FOREIGN KEY (studentId) REFERENCES student(id) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE student_courses_course ADD CONSTRAINT FK_join_course FOREIGN KEY (courseId) REFERENCES course(id) ON DELETE CASCADE ON UPDATE CASCADE`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE student_courses_course DROP FOREIGN KEY FK_join_course`);
        await queryRunner.query(`ALTER TABLE student_courses_course DROP FOREIGN KEY FK_join_student`);
        await queryRunner.query(`ALTER TABLE assignment DROP FOREIGN KEY FK_assignment_course`);
        await queryRunner.query(`ALTER TABLE profile DROP FOREIGN KEY FK_profile_student`);
        await queryRunner.query(`DROP TABLE student_courses_course`);
        await queryRunner.query(`DROP TABLE assignment`);
        await queryRunner.query(`DROP TABLE profile`);
        await queryRunner.query(`DROP TABLE course`);
        await queryRunner.query(`DROP TABLE student`);
        await queryRunner.query(`DROP TABLE app_user`);
    }
}
exports.InitialProductionSchema1714380000000 = InitialProductionSchema1714380000000;
//# sourceMappingURL=1714380000000-InitialProductionSchema.js.map