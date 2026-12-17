Task Manager

About Project

This is a Task Manager application developed using PHP, MySQL and React. The main purpose of this application is to manage tasks and assign them to users.

The application has two types of users: Admin and User. Admin can manage all tasks, while regular users can manage only their assigned tasks.

Technologies Used

Frontend

React.js

JavaScript

Bootstrap

HTML and CSS

Backend

Core PHP

MySQL

PHP REST API

Session-based authentication

Features

User registration and login.

Password hashing for secure password storage.

Admin and User roles.

Create, view, update and delete tasks.

Assign tasks to users.

Update task status and priority.

Filter tasks by status.

Pagination for task listing.

Session-based authentication.

Role-based access to tasks.

Logout and session expiry.

Database

The project uses MySQL with two main tables:

users

Stores user details, email, password, role and account status.

tasks

Stores task title, description, status, priority, due date and assigned user ID.

The tasks table is connected to the users table through the user_id foreign key.

Project Setup

Requirements

XAMPP

PHP

MySQL

Node.js and npm

Backend Setup

Copy the project folder into the XAMPP htdocs directory.

Start Apache and MySQL from XAMPP.

Open phpMyAdmin.

Create a database named task_manager.

Import the database SQL file.

Check the database connection settings in backend/config/database.php.

Frontend Setup

Open the frontend folder in the terminal:

cd frontend
npm install
npm run dev

Open the local URL provided by Vite in your browser.

Tasks Completed

Task 1: Full-Stack CRUD App – Completed.

Task 2: Authentication and Authorization – Completed.

Task 3: Database Design and Query Optimization – Completed.
