import sqlite3
import os

# Database file will be created inside backend folder
DB_PATH = os.path.join(
    os.path.dirname(__file__),
    "niva.db"
)


def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():

    connection = get_connection()
    cursor = connection.cursor()

    # -----------------------------
    # HOSPITALS AND CLINICS
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS hospitals (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            address TEXT,
            phone TEXT,
            city TEXT DEFAULT 'Jabalpur',
            source TEXT,
            last_verified TEXT
        )
    """)

    # -----------------------------
    # DOCTORS
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS doctors (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            specialty TEXT NOT NULL,
            designation TEXT,
            hospital_id INTEGER,
            phone TEXT,
            timings TEXT,
            profile_url TEXT,
            source TEXT,
            last_verified TEXT,
            FOREIGN KEY (hospital_id)
                REFERENCES hospitals(id)
        )
    """)

    # -----------------------------
    # DOCTOR APPOINTMENTS
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS appointments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            doctor_id INTEGER NOT NULL,
            patient_name TEXT,
            appointment_date TEXT,
            appointment_time TEXT,
            status TEXT DEFAULT 'pending',
            FOREIGN KEY (doctor_id)
                REFERENCES doctors(id)
        )
    """)

    # -----------------------------
    # BLOOD BANKS
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS blood_banks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            address TEXT,
            phone TEXT,
            city TEXT DEFAULT 'Jabalpur',
            source TEXT,
            last_verified TEXT
        )
    """)

    # -----------------------------
    # BLOOD STOCK
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS blood_stock (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            blood_bank_id INTEGER NOT NULL,
            blood_group TEXT NOT NULL,
            component TEXT DEFAULT 'Whole Blood',
            units INTEGER DEFAULT 0,
            last_updated TEXT,
            FOREIGN KEY (blood_bank_id)
                REFERENCES blood_banks(id)
        )
    """)

    # -----------------------------
    # HOSPITAL BED AVAILABILITY
    # -----------------------------

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS bed_availability (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            hospital_id INTEGER NOT NULL,
            bed_type TEXT NOT NULL,
            total_beds INTEGER DEFAULT 0,
            available_beds INTEGER DEFAULT 0,
            last_updated TEXT,
            FOREIGN KEY (hospital_id)
                REFERENCES hospitals(id)
        )
    """)

    # -----------------------------
    # SEED VERIFIED HOSPITAL LISTINGS
    # -----------------------------

    hospitals = [
        (
            "Ashish Hospital",
            "1309, Home Science College Road, Napier Town, Jabalpur, Madhya Pradesh 482001",
            "0761-2410535",
            "https://www.ashishhospital.co/consultation"
        ),
        (
            "Jabalpur Hospital & Research Centre",
            "Russel Crossing, Napier Town, Jabalpur, Madhya Pradesh 482002",
            "0761-4026000",
            "https://jabalpur.nic.in/en/public-utility-category/hospitals/"
        ),
        (
            "Shalby Hospital",
            "Plot B, Scheme No. 5, Ahinsa Chowk, Vijay Nagar, Jabalpur, Madhya Pradesh 482002",
            "",
            "https://jabalpur.nic.in/en/public-utility-category/hospitals/"
        ),
        (
            "Swastik Multispeciality Hospital",
            "Deen Dayal Square, Jabalpur, Madhya Pradesh 482002",
            "0761-2640638",
            "https://phps.mppolice.gov.in/"
        ),
        (
            "Apollo JBP Hospitals",
            "Global Square, Patan Road, Karmeta, Jabalpur, Madhya Pradesh 482002",
            "+91 8031320388",
            "https://www.apollojbphospitals.com/doctors"
        )
    ]

    for hospital in hospitals:
        cursor.execute("""
            INSERT INTO hospitals
            (name, address, phone, source)
            SELECT ?, ?, ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM hospitals WHERE name = ?
            )
        """, (*hospital, hospital[0]))

    connection.commit()
    connection.close()

    print("NIVA database initialized successfully!")


if __name__ == "__main__":
    initialize_database()
