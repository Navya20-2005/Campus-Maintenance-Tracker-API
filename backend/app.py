
from flask import Flask, request, jsonify, send_from_directory
import mysql.connector
import os

# Project folders
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

# Flask application
app = Flask(
    __name__,
    static_folder=FRONTEND_DIR,
    static_url_path="/static"
)


# MySQL database connection
def get_db_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Navya@2005",
        database="campus_maintenance"
    )


# Home page - Open frontend
@app.route('/', methods=['GET'])
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")


# Add a new complaint
@app.route('/requests', methods=['POST'])
def add_request():

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON"}), 400

    location = data.get('location')
    description = data.get('description')

    if not isinstance(location, str) or not location.strip() or len(location) > 100:
        return jsonify({"error": "Invalid location"}), 400

    if not isinstance(description, str) or not description.strip() or len(description) > 255:
        return jsonify({"error": "Invalid description"}), 400

    db = get_db_connection()
    cursor = db.cursor()

    try:
        sql = """
            INSERT INTO maintenance_requests
            (location, description)
            VALUES (%s, %s)
        """

        cursor.execute(sql, (location.strip(), description.strip()))
        db.commit()

        request_id = cursor.lastrowid

        return jsonify({
            "request_id": request_id,
            "location": location.strip(),
            "description": description.strip(),
            "status": "open"
        }), 201

    finally:
        cursor.close()
        db.close()


# Get all complaints or filter by status
@app.route('/requests', methods=['GET'])
def get_requests():

    status = request.args.get('status')

    allowed_status = ['open', 'in_progress', 'resolved']

    if status and status not in allowed_status:
        return jsonify({"error": "Invalid status"}), 400

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        if status:
            cursor.execute(
                "SELECT * FROM maintenance_requests WHERE status = %s",
                (status,)
            )
        else:
            cursor.execute(
                "SELECT * FROM maintenance_requests ORDER BY request_id DESC"
            )

        records = cursor.fetchall()

        return jsonify(records), 200

    finally:
        cursor.close()
        db.close()


# Update complaint status
@app.route('/requests/<int:request_id>/status', methods=['PATCH'])
def update_status(request_id):

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid JSON"}), 400

    status = data.get('status')

    allowed_status = ['open', 'in_progress', 'resolved']

    if not isinstance(status, str) or status not in allowed_status:
        return jsonify({"error": "Invalid status"}), 400

    db = get_db_connection()
    cursor = db.cursor(dictionary=True)

    try:
        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        record = cursor.fetchone()

        if record is None:
            return jsonify({"error": "Request not found"}), 404

        cursor.execute(
            """
            UPDATE maintenance_requests
            SET status = %s
            WHERE request_id = %s
            """,
            (status, request_id)
        )

        db.commit()

        cursor.execute(
            "SELECT * FROM maintenance_requests WHERE request_id = %s",
            (request_id,)
        )

        updated_record = cursor.fetchone()

        return jsonify(updated_record), 200

    finally:
        cursor.close()
        db.close()


# Run Flask server
if __name__ == '__main__':
    print("Starting CampusCare server...")
    app.run(host='127.0.0.1', port=5000, debug=True)
