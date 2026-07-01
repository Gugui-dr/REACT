from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

PASSWORD = 1324

@app.route("/")
def index():
    return "Welcome to the Flask API!"

@app.route("/suma")
def suma():
    return str(9 + 9)

@app.route("/resta", methods=["POST"])
def resta():
    data = request.get_json()
    num1 = data.get("num1")
    num2 = data.get("num2")

    return jsonify({
        "result": num1 - num2
    })

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    if int(data.get("password", 0)) == PASSWORD:
        return jsonify({
            "success": True
        })

    return jsonify({
        "success": False
    }), 401


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)