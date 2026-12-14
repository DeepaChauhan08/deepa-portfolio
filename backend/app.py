
from flask import Flask, request, jsonify
from flask_cors import CORS
from google import genai
from dotenv import load_dotenv
from pathlib import Path
import os

# Load .env from the same folder as app.py
env_path = Path(__file__).with_name(".env")
load_dotenv(dotenv_path=env_path, override=True)

app = Flask(__name__)
CORS(app)

# Read Gemini API key
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError(
        "Gemini API key not found. Check backend/.env"
    )

# Connect to Gemini
client = genai.Client(api_key=api_key)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "success",
        "message": "Deepa's AI Portfolio Assistant is running!"
    })


@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json(silent=True) or {}
        message = data.get("message", "").strip()

        if not message:
            return jsonify({"error": "Please enter a message."}), 400

        prompt = f"""
        You are Deepa Chauhan's AI Portfolio Assistant.

        ABOUT DEEPA:
        Deepa Chauhan is pursuing B.Tech in Computer Science
        and Engineering (AI & ML) at Brainware University,
        with expected graduation in 2028.

        SKILLS:
        Python, C, JavaScript, React, SQL, MySQL,
        PostgreSQL, NumPy, Pandas, Matplotlib,
        Machine Learning and Data Analytics.

        PROJECTS:
        1. Password Strength Checker - Python, Flask, HTML and CSS.
        2. SmartNotes - Handwriting-to-digital text conversion.
        3. AI Chatbot - Python and LLM.

        EDUCATION:
        Brainware University, B.Tech CSE (AI & ML).

        Answer visitor questions about Deepa's skills,
        projects, education and internship interests.
        Be friendly, professional and concise.
        Do not invent achievements or experience.

        Visitor's question: {message}
        """

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return jsonify({
            "reply": response.text or "I couldn't generate a response."
        })

    except Exception as e:
        print("Gemini error:", str(e))
        return jsonify({
            "error": "AI response failed. Please check your API key and try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
