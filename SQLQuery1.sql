-- Create database and students table including grade and attendance fields
CREATE DATABASE IF NOT EXISTS student_management
CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE student_management;

CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    department VARCHAR(100) NOT NULL,
    course VARCHAR(150) NOT NULL,
    grade VARCHAR(20) NOT NULL DEFAULT 'N/A',
    attendance VARCHAR(20) NOT NULL DEFAULT 'Present',
    photo VARCHAR(255) DEFAULT '',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- If you already have the students table, run this to add the grade column:
-- ALTER TABLE students ADD COLUMN grade VARCHAR(20) NOT NULL DEFAULT 'N/A';

INSERT INTO students (name, department, course, grade, attendance)
VALUES ('Ahmed Ali', 'Computer Science', 'Data Structures', '95', 'Present');

SELECT * FROM students;