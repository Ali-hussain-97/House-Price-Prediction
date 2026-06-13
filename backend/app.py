# from flask import Flask, request, jsonify
# from flask_cors import CORS

# import mysql.connector
# import pickle
# import numpy as np

# # Create Flask App
# app = Flask(__name__)

# # Enable CORS
# CORS(app)

# # Load Trained ML Model
# model = pickle.load(open("model.pkl", "rb"))

# # Connect MySQL Database
# db = mysql.connector.connect(

#     host="localhost",
#     user="root",
#     password="Ali@1129",
#     database="house_prediction"

# )

# # Create Cursor
# cursor = db.cursor()

# # Home Route
# @app.route('/')
# def home():

#     return "House Price Prediction API Running"

# # Prediction Route
# @app.route('/predict', methods=['POST'])
# def predict():

#     try:

#         # Receive JSON Data
#         data = request.get_json()

#         # Get Input Values
#         area = float(data['area'])

#         bedrooms = int(data['bedrooms'])

#         bathrooms = int(data['bathrooms'])

#         # Prepare Data for ML Model
#         features = np.array([

#             [area, bedrooms, bathrooms]

#         ])

#         # Predict House Price
#         prediction = model.predict(features)[0]

#         # Save Prediction in MySQL
#         query = """
#         INSERT INTO predictions
#         (area, bedrooms, bathrooms, predicted_price)
#         VALUES (%s, %s, %s, %s)
#         """

#         values = (

#             area,
#             bedrooms,
#             bathrooms,
#             float(prediction)

#         )

#         cursor.execute(query, values)

#         db.commit()

#         # Dummy AI Response
#         ai_message = f"""
#         The predicted house price is ₹{round(prediction, 2)}.

#         This property looks suitable for a family
#         based on the given area and room details.
#         """

#         # Send Response
#         return jsonify({

#             "predicted_price": round(float(prediction), 2),

#             "ai_response": ai_message

#         })

#     except Exception as e:

#         return jsonify({

#             "error": str(e)

#         })

# # Run Flask Server
# if __name__ == '__main__':

#     app.run(debug=True)

from flask import Flask, request, jsonify
from flask_cors import CORS

import mysql.connector
import pickle
import numpy as np

app = Flask(__name__)

CORS(app)

# Load ML Model
model = pickle.load(open("model.pkl", "rb"))

# MySQL Connection
db = mysql.connector.connect(

    host="localhost",
    user="root",
    password="Ali@1129",
    database="house_prediction"

)

cursor = db.cursor()

# ---------------- REGISTER API ----------------

@app.route('/register', methods=['POST'])
def register():

    data = request.get_json()

    username = data['username']
    password = data['password']

    # Check User Exists
    query = "SELECT * FROM users WHERE username=%s"

    cursor.execute(query, (username,))

    user = cursor.fetchone()

    if user:

        return jsonify({

            "message": "User already exists"

        })

    # Insert User
    query = """
    INSERT INTO users (username, password)
    VALUES (%s, %s)
    """

    cursor.execute(query, (username, password))

    db.commit()

    return jsonify({

        "message": "Registration Successful"

    })

# ---------------- LOGIN API ----------------

@app.route('/login', methods=['POST'])
def login():

    data = request.get_json()

    username = data['username']
    password = data['password']

    query = """
    SELECT * FROM users
    WHERE username=%s AND password=%s
    """

    cursor.execute(query, (username, password))

    user = cursor.fetchone()

    if user:

        return jsonify({

            "success": True,

            "message": "Login Successful"

        })

    else:

        return jsonify({

            "success": False,

            "message": "Invalid Username or Password"

        })

# ---------------- PREDICT API ----------------

@app.route('/predict', methods=['POST'])
def predict():

    data = request.get_json()

    area = float(data['area'])

    bedrooms = int(data['bedrooms'])

    bathrooms = int(data['bathrooms'])

    # Prediction
    features = np.array([

        [area, bedrooms, bathrooms]

    ])

    prediction = model.predict(features)[0]

    # Save Prediction
    query = """
    INSERT INTO predictions
    (area, bedrooms, bathrooms, predicted_price)
    VALUES (%s, %s, %s, %s)
    """

    values = (

        area,
        bedrooms,
        bathrooms,
        float(prediction)

    )

    cursor.execute(query, values)

    db.commit()

    # AI Message
    ai_message = f"""

    The predicted house price is
    ₹{round(prediction, 2)}.

    This property looks suitable
    for a family home.

    """

    return jsonify({

        "predicted_price": round(float(prediction), 2),

        "ai_response": ai_message

    })

# Run Server
if __name__ == '__main__':

    app.run(debug=True)