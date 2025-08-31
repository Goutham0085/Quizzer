# Quizzer Application Setup Instructions

## Prerequisites

1. **Java 17+** - For the Spring Boot backend
2. **Maven 3.6+** - For building the backend
3. **Node.js 16+** - For the React frontend
4. **MySQL 8.0+** - Database for storing data

## Database Setup

1. Install MySQL and start the MySQL service
2. Create a database user:
   ```sql
   CREATE USER 'quizzer_user'@'localhost' IDENTIFIED BY 'quizzer_pass';
   GRANT ALL PRIVILEGES ON *.* TO 'quizzer_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
3. The database `quizzer` will be created automatically when you run the application

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend/quizzer-backend
   ```

2. Build the application:
   ```bash
   mvn clean compile
   ```

3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd quizzer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will start on `http://localhost:5173`

## Default Users

The application comes with pre-configured users:

### Admin
- **Email:** admin@quizzer.com
- **Password:** admin123
- **Role:** Admin

### Teacher
- **Email:** teacher1@quizzer.com
- **Password:** teach123
- **Role:** Teacher

### Student
- **Email:** student1@quizzer.com
- **Password:** stud123
- **Role:** Student

## Features Implemented

### 1. Authentication System
- Login with email/password and role selection
- User sessions stored in localStorage
- Role-based dashboard redirection

### 2. Admin Dashboard
- View statistics (total users, teachers, students)
- **User Management:**
  - Create new users (students, teachers, admins)
  - View all users with their details
  - Delete users
  - Role-based badges and styling

### 3. Teacher Features
- **Quiz Creation:**
  - Create quizzes with title, subject, duration, and total marks
  - Add multiple choice, true/false, and short answer questions
  - Set correct answers for automatic grading
  - Save quizzes to backend database

### 4. Student Features
- **Quiz Dashboard:**
  - View all assigned quizzes
  - See quiz details (subject, questions count, time limit, deadline)
  - Access quiz attempt page

- **Quiz Taking:**
  - Timed quiz interface with countdown
  - Navigate between questions
  - Question progress indicator
  - Answer selection for multiple choice and true/false
  - Auto-submit when time expires
  - Manual submit functionality

- **Auto-Grading:**
  - Automatic verification of answers
  - Real-time score calculation
  - Immediate results display
  - Score percentage and correct/total questions shown

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Create new user
- `GET /api/auth/users` - Get all users (Admin only)
- `GET /api/auth/users/role/{role}` - Get users by role
- `DELETE /api/auth/users/{id}` - Delete user

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `POST /api/quizzes` - Create new quiz
- `GET /api/quizzes/{id}` - Get specific quiz
- `POST /api/quizzes/{id}/attempts` - Submit quiz attempt
- `GET /api/quizzes/{id}/attempts` - Get quiz attempts

## How to Test the Complete Flow

### 1. Admin Workflow
1. Login with admin credentials
2. Go to "Manage Users" from the dashboard
3. Create a new teacher and student
4. View statistics update in real-time

### 2. Teacher Workflow
1. Login with teacher credentials
2. Go to "Create New Quiz"
3. Fill in quiz metadata (title, subject, duration, number of questions)
4. Add questions with correct answers
5. Save the quiz

### 3. Student Workflow
1. Login with student credentials
2. View the quiz created by teacher on dashboard
3. Click "Attempt Quiz"
4. Answer questions within time limit
5. Submit and see automatic results

## Troubleshooting

### Backend Issues
- **Port 8080 in use:** Change `server.port` in `application.properties`
- **Database connection failed:** Verify MySQL is running and credentials are correct
- **Compilation errors:** Ensure Java 17+ is installed and JAVA_HOME is set

### Frontend Issues
- **Port 5173 in use:** Vite will automatically suggest next available port
- **CORS errors:** Backend is configured to allow `http://localhost:5173`
- **API calls failing:** Ensure backend is running on port 8080

### Database Issues
- **Tables not created:** Check if `spring.jpa.hibernate.ddl-auto=update` is set
- **Permission denied:** Verify database user has proper privileges

## Technology Stack

### Backend
- **Spring Boot 3.x** - Main framework
- **Spring Security** - Authentication and authorization
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **Jackson** - JSON processing

### Frontend
- **React 18** - UI framework
- **React Router** - Client-side routing
- **CSS3** - Styling
- **Fetch API** - HTTP requests

This application demonstrates a complete quiz management system with user authentication, role-based access control, quiz creation, and automatic grading functionality.

## Recent Updates and Fixes

### ✅ User Management Enhancements
- **Edit User Functionality**: Admins can now edit existing users (name, email, role)
- **Real-time Count Updates**: User statistics update immediately when users are added/edited/deleted
- **Password Update**: Admins can change user passwords (leave empty to keep current)
- **Improved UI**: Better user cards with edit/delete buttons

### ✅ Quiz System Improvements
- **Fixed Quiz Attempt Issues**: Students can now successfully attempt quizzes
- **Auto-Grading**: Immediate score calculation and results display
- **Question Types**: Support for Multiple Choice, True/False, and Short Answer
- **Timer Functionality**: Real-time countdown with auto-submit when time expires
- **Progress Tracking**: Visual progress bar and question navigation

### ✅ Results and Analytics
- **Student Dashboard**: Shows completed quizzes with scores and attempt history
- **Teacher Results**: Comprehensive quiz analytics with statistics
- **Detailed Statistics**: Pass rates, average scores, individual attempts
- **Real-time Updates**: Results appear immediately after quiz submission

### ✅ Beautiful Landing Pages
- **Professional Homepage**: IIT-themed design with features, stats, and testimonials
- **Contact Page**: Comprehensive contact form with IIT campus selection
- **Responsive Design**: Mobile-friendly layouts for all pages
- **Modern UI**: Gradient backgrounds, animations, and professional styling

## New Features Added

### Admin Dashboard
1. **User Management**: Create, edit, and delete users with real-time statistics
2. **Role Assignment**: Assign Admin, Teacher, or Student roles
3. **Instant Updates**: User counts update immediately without page refresh

### Student Experience
1. **Quiz Dashboard**: Separate sections for available and completed quizzes
2. **Quiz Taking**: Professional quiz interface with timer and navigation
3. **Instant Results**: Immediate score display after submission
4. **History Tracking**: View all completed quizzes with scores and dates

### Teacher Tools
1. **Quiz Creation**: Enhanced form with validation and error handling
2. **Results Dashboard**: Detailed analytics for each quiz
3. **Student Performance**: Individual attempt tracking and statistics
4. **Quiz Management**: View all created quizzes with attempt counts

### Enhanced Security
1. **Authentication**: Proper login system with password hashing
2. **Role-based Access**: Different dashboards for different user types
3. **Data Validation**: Frontend and backend validation for all forms

This application demonstrates a complete quiz management system with user authentication, role-based access control, quiz creation, and automatic grading functionality.
