from flask import Flask, jsonify, request
from datetime import date
from flask_cors import CORS
from dotenv import load_dotenv
import psycopg2
import os
import re

load_dotenv()

app = Flask(__name__)
CORS(app)


def get_db_connection():
    return psycopg2.connect(
        dbname=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        host=os.getenv("DB_HOST"),
        port=os.getenv("DB_PORT")
    )


def create_tables(connection):
    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS appointments (
            appointment_id SERIAL PRIMARY KEY,
            patient_name VARCHAR(100) NOT NULL,
            phone VARCHAR(20) NOT NULL,
            email VARCHAR(120) NOT NULL,
            service VARCHAR(100) NOT NULL,
            appointment_date DATE NOT NULL,
            message TEXT,
            status VARCHAR(20) DEFAULT 'Pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contact_messages (
            message_id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(120) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    cursor.close()


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Welcome to CareNova Clinic API",
        "status": "Backend is running successfully"
    })


@app.route("/api/test", methods=["GET"])
def test():
    return jsonify({
        "message": "CareNova API is working!",
        "success": True
    })


@app.route("/api/appointments", methods=["POST"])
def create_appointment():
    data = request.get_json(silent=True) or {}

    required_fields = [
        "patient_name", "phone", "email",
        "service", "appointment_date"
    ]

    for field in required_fields:
        if not data.get(field):
            return jsonify({
                "success": False,
                "message": f"{field} is required"
            }), 400

    if not re.fullmatch(r"[0-9]{10}", str(data["phone"])):
        return jsonify({
            "success": False,
            "message": "Please enter a valid 10-digit phone number."
        }), 400

    try:
        appointment_date = date.fromisoformat(data["appointment_date"])

        if appointment_date < date.today():
            return jsonify({
                "success": False,
                "message": "Please select today or a future date."
            }), 400

    except (ValueError, TypeError):
        return jsonify({
            "success": False,
            "message": "Invalid appointment date."
        }), 400

    connection = None

    try:
        connection = get_db_connection()

        create_tables(connection)

        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO appointments
            (patient_name, phone, email, service, appointment_date, message)
            VALUES (%s, %s, %s, %s, %s, %s)
            RETURNING appointment_id
        """, (
            data["patient_name"],
            data["phone"],
            data["email"],
            data["service"],
            data["appointment_date"],
            data.get("message", "")
        ))

        appointment_id = cursor.fetchone()[0]

        connection.commit()
        cursor.close()

        return jsonify({
            "success": True,
            "message": "Appointment request submitted successfully!",
            "appointment_id": appointment_id
        }), 201

    except Exception:
        app.logger.exception("Appointment database error")

        if connection:
            connection.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to save appointment. Please try again."
        }), 500

    finally:
        if connection:
            connection.close()


@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    email = data.get("email")
    message = data.get("message")

    if not name or not email or not message:
        return jsonify({
            "success": False,
            "message": "All fields are required."
        }), 400

    connection = None

    try:
        connection = get_db_connection()

        create_tables(connection)

        cursor = connection.cursor()

        cursor.execute("""
            INSERT INTO contact_messages (name, email, message)
            VALUES (%s, %s, %s)
            RETURNING message_id
        """, (name, email, message))

        message_id = cursor.fetchone()[0]

        connection.commit()
        cursor.close()

        return jsonify({
            "success": True,
            "message": "Your message has been sent successfully!",
            "message_id": message_id
        }), 201

    except Exception:
        app.logger.exception("Contact database error")

        if connection:
            connection.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to send message. Please try again."
        }), 500

    finally:
        if connection:
            connection.close()


if __name__ == "__main__":
    app.run(debug=True, port=5000)