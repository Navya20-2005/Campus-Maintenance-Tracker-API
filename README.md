
# CampusCare - Campus Maintenance Tracker

## About the Project

CampusCare is a web-based campus maintenance tracking system.

It helps students report maintenance problems and allows staff to track and update the status of reported issues.

## Features

- Report campus maintenance issues.
- Enter the location and problem description.
- View all submitted requests.
- Search requests by location or description.
- Filter requests based on status.
- Update request status.
- View total, open, in-progress and resolved requests.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- Flask
- REST API

### Database
- MySQL

## Project Structure

```text
Campus-Maintenance-Tracker-API/
│
├── backend/
│   ├── app.py
│   └── db_config.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── campus.webp
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE campus_maintenance;
```

Create a table:

```sql
USE campus_maintenance;

CREATE TABLE maintenance_requests (
    request_id INT AUTO_INCREMENT PRIMARY KEY,
    location VARCHAR(100) NOT NULL,
    description VARCHAR(255) NOT NULL,
    status ENUM('open', 'in_progress', 'resolved')
    DEFAULT 'open'
);
```

## Environment Setup

Create a `.env` file in the main project folder:

```text
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=campus_maintenance
```

Do not upload this file to GitHub.

## Installation

Install the required packages:

```bash
pip install -r requirements.txt
```

## Run the Application

Open the terminal:

```bash
cd backend
python app.py
```

Open the application in your browser:

http://127.0.0.1:5000/

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | / | Open frontend |
| POST | /requests | Submit a request |
| GET | /requests | View requests |
| PATCH | /requests/{id}/status | Update status |

## Project Goal

To make campus maintenance reporting easier and help track problems until they are resolved.
