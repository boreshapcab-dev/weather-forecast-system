from flask import Flask, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

API_KEY = "e396d2f0bc6b39932a43d8e6bd774f85"

@app.route("/weather/<city>")
def get_weather(city):

    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"

    response = requests.get(url)

    data = response.json()

    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)