from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)

# load model and vectorizer
model = pickle.load(open("model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

@app.route("/")
def home():
    return "Spam Detection API Running"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json["message"]

    # convert text to vector
    vector = vectorizer.transform([data])

    # prediction (0 = ham, 1 = spam)
    result = model.predict(vector)[0]

    # probabilities
    proba = model.predict_proba(vector)[0]

    spam_percent = round(proba[1] * 100, 2)
    ham_percent = round(proba[0] * 100, 2)

    output = "Spam" if result == 1 else "Not Spam"

    return jsonify({
        "result": output,
        "spam_percent": spam_percent,
        "ham_percent": ham_percent
    })

if __name__ == "__main__":
    app.run(debug=True)