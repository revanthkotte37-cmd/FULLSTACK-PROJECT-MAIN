-- Database Schema for School Dashboard

-- Create database
CREATE DATABASE IF NOT EXISTS school_dashboard;
USE school_dashboard;

-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL
);

-- Students table
CREATE TABLE students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    school_class VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    attendance INT DEFAULT 0,
    overall_percentage DOUBLE DEFAULT 0.0,
    status VARCHAR(50) DEFAULT 'Fail'
);

-- Subjects table
CREATE TABLE subjects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    subject VARCHAR(100) NOT NULL,
    marks INT DEFAULT 0,
    percentage INT DEFAULT 0,
    student_id BIGINT,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

-- Sample data
-- Insert sample users
INSERT INTO users (name, email, password, role) VALUES
('Admin Teacher', 'admin@school.com', 'admin123', 'teacher'),
('John Student', 'john@student.com', 'student123', 'student'),
('Jane Student', 'jane@student.com', 'student123', 'student');

-- Insert sample students
INSERT INTO students (name, school_class, email, attendance, overall_percentage, status) VALUES
('John Doe', '10A', 'john@student.com', 85, 78, 'Pass'),
('Jane Smith', '10B', 'jane@student.com', 92, 88, 'Pass'),
('Bob Johnson', '9A', 'bob@student.com', 75, 65, 'Pass');

-- Insert sample subjects
INSERT INTO subjects (subject, marks, percentage, student_id) VALUES
('Mathematics', 85, 85, 1),
('Science', 78, 78, 1),
('English', 75, 75, 1),
('Mathematics', 90, 90, 2),
('Science', 88, 88, 2),
('English', 86, 86, 2),
('Mathematics', 70, 70, 3),
('Science', 65, 65, 3),
('English', 60, 60, 3);