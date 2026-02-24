CREATE DATABASE IF NOT EXISTS xyzon_lms;
USE xyzon_lms;

DROP TABLE IF EXISTS students;
CREATE TABLE students (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS admins;
CREATE TABLE admins (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TABLE IF EXISTS courses;
CREATE TABLE courses (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(180) NOT NULL,
  instructor VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(100) NOT NULL,
  duration VARCHAR(40) NOT NULL,
  lessons INT NOT NULL,
  enrolled INT NOT NULL DEFAULT 0,
  rating DECIMAL(2,1) NOT NULL DEFAULT 4.5,
  progress INT DEFAULT 0,
  image VARCHAR(400) NOT NULL,
  level ENUM('Beginner','Intermediate','Advanced') NOT NULL,
  syllabus_json JSON NOT NULL
);

DROP TABLE IF EXISTS student_stats;
CREATE TABLE student_stats (
  id INT PRIMARY KEY AUTO_INCREMENT,
  student_id INT NOT NULL UNIQUE,
  enrolled_courses INT NOT NULL DEFAULT 0,
  hours_learned DECIMAL(5,1) NOT NULL DEFAULT 0.0,
  certificates INT NOT NULL DEFAULT 0,
  FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE
);

INSERT INTO students (name, email, password_hash) VALUES
('Student One', 'student1@example.com', 'password123');

INSERT INTO admins (name, email, password_hash) VALUES
('Admin User', 'admin@xyzonlms.com', 'admin123');

INSERT INTO student_stats (student_id, enrolled_courses, hours_learned, certificates) VALUES
(1, 4, 24.5, 2);

INSERT INTO courses (title, instructor, description, category, duration, lessons, enrolled, rating, progress, image, level, syllabus_json) VALUES
('Introduction to Web Development', 'Dr. Sarah Chen', 'Master the fundamentals of HTML, CSS, and JavaScript. Build responsive websites from scratch and understand how the web works.', 'Web Development', '8 weeks', 42, 1240, 4.8, 65, 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop', 'Beginner', JSON_ARRAY(JSON_OBJECT('title','HTML Fundamentals','duration','2h 30m'), JSON_OBJECT('title','CSS Styling & Layout','duration','3h 15m'), JSON_OBJECT('title','JavaScript Basics','duration','4h'), JSON_OBJECT('title','Responsive Design','duration','2h 45m'), JSON_OBJECT('title','Project: Portfolio Site','duration','5h'))),
('Data Science with Python', 'Prof. James Miller', 'Dive into data analysis, visualization, and machine learning using Python, Pandas, and Scikit-learn.', 'Data Science', '10 weeks', 56, 890, 4.7, 30, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop', 'Intermediate', JSON_ARRAY(JSON_OBJECT('title','Python for Data Science','duration','3h'), JSON_OBJECT('title','Data Wrangling with Pandas','duration','4h'), JSON_OBJECT('title','Data Visualization','duration','3h 30m'), JSON_OBJECT('title','Intro to Machine Learning','duration','5h'), JSON_OBJECT('title','Final Project','duration','6h'))),
('UI/UX Design Principles', 'Maria Rodriguez', 'Learn user-centered design, wireframing, prototyping, and usability testing to create delightful digital experiences.', 'Design', '6 weeks', 34, 670, 4.9, 0, 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop', 'Beginner', JSON_ARRAY(JSON_OBJECT('title','Design Thinking','duration','2h'), JSON_OBJECT('title','User Research','duration','3h'), JSON_OBJECT('title','Wireframing & Prototyping','duration','4h'), JSON_OBJECT('title','Visual Design','duration','3h'), JSON_OBJECT('title','Usability Testing','duration','2h 30m'))),
('Advanced React & TypeScript', 'Alex Thompson', 'Take your React skills to the next level with TypeScript, advanced patterns, state management, and performance optimization.', 'Web Development', '8 weeks', 48, 520, 4.6, 10, 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop', 'Advanced', JSON_ARRAY(JSON_OBJECT('title','TypeScript Deep Dive','duration','3h 30m'), JSON_OBJECT('title','Advanced Hooks','duration','4h'), JSON_OBJECT('title','State Management','duration','3h'), JSON_OBJECT('title','Performance Optimization','duration','3h 30m'), JSON_OBJECT('title','Testing & Deployment','duration','4h'))),
('Digital Marketing Essentials', 'Lisa Park', 'Learn SEO, social media marketing, content strategy, and analytics to grow any brand online.', 'Marketing', '5 weeks', 28, 1500, 4.5, 0, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop', 'Beginner', JSON_ARRAY(JSON_OBJECT('title','SEO Fundamentals','duration','2h 30m'), JSON_OBJECT('title','Social Media Strategy','duration','3h'), JSON_OBJECT('title','Content Marketing','duration','2h 45m'), JSON_OBJECT('title','Email Marketing','duration','2h'), JSON_OBJECT('title','Analytics & Reporting','duration','3h'))),
('Cloud Computing with AWS', 'Dr. Kevin Patel', 'Master cloud architecture, deployment, and services using Amazon Web Services. Prepare for AWS certification.', 'Cloud Computing', '12 weeks', 64, 430, 4.7, 45, 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop', 'Intermediate', JSON_ARRAY(JSON_OBJECT('title','Cloud Fundamentals','duration','3h'), JSON_OBJECT('title','EC2 & Networking','duration','4h'), JSON_OBJECT('title','Storage & Databases','duration','4h 30m'), JSON_OBJECT('title','Serverless Architecture','duration','3h'), JSON_OBJECT('title','Security & Best Practices','duration','5h')));
