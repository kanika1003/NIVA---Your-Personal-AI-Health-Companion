from database import get_connection

HOSPITAL_NAME = "Jabalpur Hospital & Research Centre"

SOURCE = "https://www.jabalpurhospital.com/8DoctorList.html"

DOCTORS = [
    ("Dr. Rajeev Nayak", "Neurology"),
    ("Dr. Alok Agarwal", "Neurology"),
    ("Dr. Yatin Kher", "Neurology"),
    ("Dr. Janmeyjay Jamdar", "Neurology"),

    ("Dr. D. S. Baharani", "Cardiology"),
    ("Dr. Umesh Agrawal", "Cardiology"),

    ("Dr. Suneet Dubey", "Dermatology"),
    ("Dr. Sandeep Jain", "ENT"),
    ("Dr. Akhil Srivastava", "ENT"),
    ("Dr. Anirudh Shukla", "ENT"),

    ("Dr. Digant Pathak", "General Surgery"),
    ("Dr. Abhineet Jain", "General Surgery"),

    ("Dr. Anil Jain", "Nephrology"),
    ("Dr. Pragya Dhirawani", "Gynecology"),
    ("Dr. Sangeeta Srivastava", "Gynecology"),
    ("Dr. Richa Baharani", "Gynecology"),
    ("Dr. Archana Srivastava", "Gynecology"),

    ("Dr. Abhay Srivastava", "Orthopedics"),
    ("Dr. Ajay Seth", "Orthopedics"),
    ("Dr. Jatin Dhirawani", "Orthopedics"),

    ("Dr. Vipul Kalley", "Pulmonary Medicine"),
    ("Dr. Neha Ramsinghani Hotani", "Psychiatry"),
    ("Dr. Anoop Jain", "Urology")
]


def add_doctors():

    connection = get_connection()
    cursor = connection.cursor()

    cursor.execute(
        "SELECT id FROM hospitals WHERE name = ?",
        (HOSPITAL_NAME,)
    )

    hospital = cursor.fetchone()

    if not hospital:
        print("Hospital not found. Run database.py first.")
        connection.close()
        return

    hospital_id = hospital["id"]

    added = 0

    for name, specialty in DOCTORS:

        cursor.execute("""
            SELECT id FROM doctors
            WHERE name = ? AND hospital_id = ?
        """, (name, hospital_id))

        if cursor.fetchone():
            continue

        cursor.execute("""
            INSERT INTO doctors (
                name,
                specialty,
                hospital_id,
                source
            )
            VALUES (?, ?, ?, ?)
        """, (
            name,
            specialty,
            hospital_id,
            SOURCE
        ))

        added += 1

    connection.commit()
    connection.close()

    print(f"Successfully added {added} doctors!")
    print("Doctor records saved in NIVA database.")


if __name__ == "__main__":
    add_doctors()
