import pandas as pd
from sklearn.linear_model import LinearRegression
import pickle

# Sample Dataset
data = {
    "area": [1000, 1200, 1500, 1800, 2000],
    "bedrooms": [2, 3, 3, 4, 4],
    "bathrooms": [1, 2, 2, 3, 3],
    "price": [3000, 4500, 5000, 6500, 7000]
}

# Create DataFrame
df = pd.DataFrame(data)

# Features
X = df[["area", "bedrooms", "bathrooms"]]

# Target
y = df["price"]

# Create Model
model = LinearRegression()

# Train Model
model.fit(X, y)

# Save Model
pickle.dump(model, open("model.pkl", "wb"))

print("Model Saved Successfully")