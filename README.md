# CampusCare – Campus Maintenance Tracker

**A Web-Based Campus Maintenance Reporting and Tracking System**

## About the Project

CampusCare is a web-based application designed to make campus maintenance easier and more organized. It allows students and college staff to report maintenance problems and track their progress.

Instead of reporting issues manually, users can submit complaints through the website. The submitted requests are stored in a MySQL database, where staff can view them and update their status.

## Problem Statement

In many colleges, maintenance issues such as damaged fans, lighting problems, water leakage, and other facility-related complaints are reported manually. This can make it difficult to track requests, monitor progress, and ensure that problems are resolved on time.

CampusCare provides a centralized platform to manage these maintenance requests.

## Objectives

- Make campus issue reporting simple.
- Maintain all complaints in one place.
- Help staff track and manage maintenance requests.
- Improve communication between students and maintenance staff.
- Monitor the status of reported issues.

## Key Features

### 1. Report a New Issue
Users can submit a maintenance complaint by entering the location and issue description.

### 2. View Maintenance Requests
All submitted complaints are displayed in a table for easy access.

### 3. Track Issue Status
Users can check whether a complaint is Open, In Progress, or Resolved.

### 4. Update Request Status
Staff can update the status of maintenance requests as work progresses.

### 5. Dashboard
Displays the total number of requests and the count of Open, In Progress, and Resolved complaints.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Creating the webpage structure |
| CSS3 | Designing and styling the interface |
| JavaScript | Handling frontend interactions and API requests |
| Python | Backend programming |
| Flask | Building REST API endpoints |
| MySQL | Storing maintenance request details |

## Project Structure

```text
Campus-Maintenance-Tracker-API/
│
├── backend/
│   └── app.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── campus.webp
│
├── requirements.txt
├── README.md
└── .gitignore
```

## Database

**Database Name:** `campus_maintenance`

**Table:** `maintenance_requests`

| Column | Description |
|---|---|
| request_id | Unique complaint ID |
| location | Location of the issue |
| description | Details of the problem |
| status | Current complaint status |

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Opens the application |
| POST | `/requests` | Submits a new complaint |
| GET | `/requests` | Retrieves all complaints |
| PATCH | `/requests/<request_id>/status` | Updates complaint status |

## Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/Navya20-2005/Campus-Maintenance-Tracker-API.git
```

### Step 2: Open the Project

```bash
cd Campus-Maintenance-Tracker-API
```

### Step 3: Install Required Packages

```bash
pip install -r requirements.txt
```

### Step 4: Configure MySQL

Create the database:

```sql
CREATE DATABASE campus_maintenance;
```

Create the required `maintenance_requests` table and configure your database connection in `backend/app.py`.

### Step 5: Run the Application

```bash
cd backend
python app.py
```

Open the following URL in your browser:

```text
http://127.0.0.1:5000/
```

## Future Enhancements

- Student and staff login authentication.
- Image upload for maintenance complaints.
- Email notifications about complaint updates.
- Priority-based issue management.
- Detailed maintenance reports and analytics.

---

*CampusCare aims to make campus maintenance reporting and tracking simple, transparent, and organized.*