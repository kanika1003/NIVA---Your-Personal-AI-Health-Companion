
import os
from flask import Flask, request, jsonify
from google import genai
from database import get_connection

# --------------------------------
# 1. LOAD API KEY
# --------------------------------

def load_api_key():
    env_path = os.path.join(os.path.dirname(__file__), ".env")

    if os.path.exists(env_path):
        with open(env_path, "r") as file:
            for line in file:
                if line.strip().startswith("GEMINI_API_KEY="):
                    return (
                        line.strip().split("=", 1)[1]
                        .strip().strip('"').strip("'")
                    )

    return os.getenv("GEMINI_API_KEY")


# --------------------------------
# 2. FLASK APP
# --------------------------------

app = Flask(__name__)

@app.after_request
def add_cors(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


# --------------------------------
# 3. GEMINI SETUP
# --------------------------------

api_key = load_api_key()
client = genai.Client(api_key=api_key) if api_key else None

MODEL = "gemini-3.5-flash-lite"


# --------------------------------
# 4. NIVA PERSONALITY
# --------------------------------

SYSTEM_PROMPT = """
You are NIVA, a friendly AI health companion.

- Support Hindi, English and Hinglish.
- Reply in the user's language.
- Be friendly, calm and concise.
- Ask only 1-2 relevant follow-up questions.
- Explain possible causes, never confirmed diagnoses.
- Never prescribe medicines or dosages.
- Never tell users to stop prescribed medicines.
- Recommend a suitable medical specialty when appropriate.
- Never invent doctor names, addresses, phone numbers or availability.
- You are not a doctor.

For emergencies such as severe chest pain, severe breathing
difficulty, stroke symptoms, unconsciousness or severe allergic
reactions, advise immediate emergency care. In India, call 112.
"""


# --------------------------------
# 5. DOCTOR SEARCH
# --------------------------------

SPECIALTY_KEYWORDS = {
    "Neurology": [
        "neurologist", "neurology", "brain doctor",
        "nerve doctor", "dimag ke doctor"
    ],
    "Cardiology": [
        "cardiologist", "cardiology", "heart doctor",
        "heart specialist", "dil ke doctor"
    ],
    "Dermatology": [
        "dermatologist", "dermatology", "skin doctor",
        "skin specialist"
    ],
    "Gynecology": [
        "gynecologist", "gynecology", "gynaecologist",
        "women doctor"
    ],
    "Orthopedics": [
        "orthopedic", "orthopedics", "bone doctor",
        "joint specialist"
    ],
    "ENT": [
        "ent", "ear doctor", "nose doctor",
        "throat doctor"
    ],
    "Nephrology": [
        "nephrologist", "nephrology", "kidney doctor"
    ],
    "Urology": [
        "urologist", "urology"
    ],
    "Psychiatry": [
        "psychiatrist", "psychiatry", "mental health doctor"
    ],
    "General Surgery": [
        "general surgeon", "general surgery"
    ],
    "Pulmonary Medicine": [
        "pulmonologist", "pulmonary", "lung specialist"
    ]
}


def find_specialty(message):
    text = message.lower()

    for specialty, keywords in SPECIALTY_KEYWORDS.items():
        for keyword in keywords:
            if keyword in text:
                return specialty

    return None


def is_doctor_query(message):
    keywords = [
        "doctor", "doctors", "dr.", "specialist",
        "neurologist", "cardiologist", "dermatologist",
        "gynecologist", "orthopedic", "hospital",
        "clinic", "physician", "daktar",
        "find doctor", "show doctors"
    ]

    text = message.lower()
    return any(word in text for word in keywords)


def search_doctors(specialty=None, name=None):

    connection = get_connection()

    query = """
        SELECT
            doctors.id,
            doctors.name,
            doctors.specialty,
            doctors.designation,
            doctors.phone,
            doctors.timings,
            doctors.profile_url,
            doctors.source,
            doctors.last_verified,
            hospitals.name AS hospital,
            hospitals.address,
            hospitals.phone AS hospital_phone
        FROM doctors
        LEFT JOIN hospitals
        ON doctors.hospital_id = hospitals.id
        WHERE 1=1
    """

    params = []

    if specialty:
        query += " AND LOWER(doctors.specialty) LIKE ?"
        params.append(f"%{specialty.lower()}%")

    if name:
        query += " AND LOWER(doctors.name) LIKE ?"
        params.append(f"%{name.lower()}%")

    query += " ORDER BY doctors.name"

    rows = connection.execute(query, params).fetchall()
    connection.close()

    return [dict(row) for row in rows]


def format_doctor_reply(doctors):

    if not doctors:
        return (
            "Sorry, NIVA ki current Jabalpur directory mein "
            "is specialty ke doctors ki listing nahi mili. "
            "Aap doosri specialty try kar sakte hain."
        )

    return (
        f"Jabalpur mein {len(doctors)} doctor listings mili hain. "
        "Neeche unki details dekhiye. Appointment aur current "
        "availability hospital se confirm karein."
    )


# --------------------------------
# 6. HOME ROUTE
# --------------------------------

@app.route("/")
def home():
    return jsonify({
        "name": "NIVA",
        "status": "running"
    })


# --------------------------------
# 7. HEALTH CHECK
# --------------------------------

@app.route("/api/health")
def health():
    try:
        connection = get_connection()
        connection.execute("SELECT 1")
        connection.close()

        return jsonify({
            "status": "success",
            "message": "NIVA backend and database connected!"
        })

    except Exception as error:
        return jsonify({
            "status": "error",
            "message": str(error)
        }), 500


# --------------------------------
# 8. DOCTOR SEARCH API
# --------------------------------

@app.route("/api/doctors", methods=["GET"])
def doctor_search():

    specialty = request.args.get("specialty", "").strip()
    name = request.args.get("name", "").strip()

    doctors = search_doctors(
        specialty=specialty or None,
        name=name or None
    )

    return jsonify({
        "status": "success",
        "count": len(doctors),
        "doctors": doctors
    })


# --------------------------------
# 9. EMERGENCY CHECK
# --------------------------------

def check_emergency(message):

    text = message.lower()

    emergency_phrases = [
        "severe chest pain",
        "chest pain and sweating",
        "can't breathe",
        "cannot breathe",
        "difficulty breathing",
        "unconscious",
        "face drooping",
        "stroke symptoms",
        "severe allergic reaction",
        "loss of bladder control",
        "loss of bowel control",
        "numbness around groin",
        "saddle numbness",
        "severe leg weakness"
    ]

    return any(
        phrase in text for phrase in emergency_phrases
    )


# --------------------------------
# 10. AI CHAT ROUTE
# --------------------------------

@app.route("/api/chat", methods=["POST", "OPTIONS"])
def chat():

    if request.method == "OPTIONS":
        return jsonify({"status": "ok"})

    data = request.get_json(silent=True) or {}

    message = data.get("message", "").strip()
    history = data.get("history", [])

    if not message:
        return jsonify({
            "error": "Please enter a message."
        }), 400

    if check_emergency(message):
        return jsonify({
            "reply": (
                "Your symptoms may indicate a medical emergency. "
                "Please seek emergency medical help immediately. "
                "In India, call 112 or visit the nearest emergency department. "
                "Do not wait for an AI response."
            ),
            "type": "emergency"
        })

    # Doctor searches use SQLite database.

    if is_doctor_query(message):

        specialty = find_specialty(message)

        doctors = search_doctors(
            specialty=specialty
        )

        return jsonify({
            "reply": format_doctor_reply(doctors),
            "type": "doctor_search",
            "doctors": doctors
        })

    # Normal AI chat

    if not client:
        return jsonify({
            "error": "Gemini API key missing. Check backend/.env"
        }), 500

    try:

        conversation = ""

        for item in history[-20:]:

            if not isinstance(item, dict):
                continue

            sender = item.get("sender", "")
            text = item.get("text", "")

            if sender not in ["user", "bot"]:
                continue

            if not isinstance(text, str):
                continue

            speaker = "User" if sender == "user" else "NIVA"

            conversation += f"\n{speaker}: {text[:1500]}"

        prompt = f"""
{SYSTEM_PROMPT}

CONVERSATION HISTORY:
{conversation if conversation else "New conversation."}

LATEST USER MESSAGE:
{message}

Reply naturally to the latest message.
Remember previous answers.
Ask only 1-2 relevant questions.
"""

        response = client.models.generate_content(
            model=MODEL,
            contents=prompt
        )

        reply = response.text or (
            "Sorry, I couldn't prepare a response. Please try again."
        )

        return jsonify({
            "reply": reply,
            "type": "chat"
        })

    except Exception as error:

        print("GEMINI ERROR:", str(error))

        return jsonify({
            "error": "NIVA is temporarily unavailable. Please try again."
        }), 500


# --------------------------------
# 11. RUN SERVER
# --------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)
