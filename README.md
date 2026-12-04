# StudentHub — Student Management System

A web-based **Student Management System** built with **HTML, CSS, JavaScript, PHP, and MySQL** for managing student records, grades, and attendance through a clean dashboard interface.

## Key Features
- **Student Records Management:** Add new students (including photo upload, department, course, grade/result, and attendance status), view records in a structured table, and delete entries.
- **Grades / Results Tracking:** Dedicated grade field and column to store and sort student results.
- **Live Clock & Date Widget:** Real-time date and clock display in the top bar.
- **Dashboard Statistics:** Summary cards for **Total**, **Present**, and **Absent** students with Font Awesome icons.
- **Search, Filter & Sort:** Instant search by student name, filter by department, and sort records.
- **Export & Print:** Built-in **PDF**, **Excel (CSV)** export, and **Print** support, plus a **Dark Mode** toggle.
- **Built-in Calculator:** Quick calculator panel accessible directly from the dashboard.

## Project Structure
- `index.html` — Main dashboard layout, statistics cards, filters, table, calculator, and Add Student modal.
- `style.css` — Styling, responsive layout, shadows, icon colors, print rules, and dark mode theme.
- `script.js` — Frontend logic for CRUD operations via `api.php`, live clock/date, filtering/sorting, calculator, and exports.
- `db.php` — MySQL database connection configuration (`student_management`).
- `api.php` — Backend PHP endpoints handling `GET`, `POST`, and `DELETE` requests using prepared statements.
- `SQLQuery1.sql` — SQL script to create the database, table, and sample data.

## How to Run Locally (XAMPP / PHP Server)
1. Copy the project folder into your local server directory (e.g., `htdocs/StudentHub` in XAMPP).
2. Start **Apache** and **MySQL**.
3. Open **phpMyAdmin** (or your SQL client) and run `SQLQuery1.sql` to create the `student_management` database and `students` table.
4. Open the project in your browser via `http://localhost/StudentHub/` (avoid opening `index.html` directly via `file://` so PHP API requests work properly).
٥.
