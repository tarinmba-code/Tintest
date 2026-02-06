"""
Fortune Teller Personal Assistant - Flask Application
A mystical personal assistant combining Chinese Zodiac and Thai fortune telling.
"""

from flask import Flask, render_template, request, jsonify
from fortune_engine import get_full_fortune, generate_daily_guidance

app = Flask(__name__)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/api/fortune", methods=["POST"])
def get_fortune():
    data = request.get_json()
    birth_date = data.get("birth_date")
    birth_time = data.get("birth_time")

    if not birth_date:
        return jsonify({"error": "Birth date is required"}), 400

    try:
        fortune = get_full_fortune(birth_date, birth_time if birth_time else None)
        return jsonify(fortune)
    except (ValueError, KeyError) as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400


@app.route("/api/daily", methods=["POST"])
def get_daily():
    data = request.get_json()
    birth_date = data.get("birth_date")
    birth_time = data.get("birth_time")

    if not birth_date:
        return jsonify({"error": "Birth date is required"}), 400

    try:
        fortune = get_full_fortune(birth_date, birth_time if birth_time else None)
        daily = generate_daily_guidance(fortune)
        return jsonify(daily)
    except (ValueError, KeyError) as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
