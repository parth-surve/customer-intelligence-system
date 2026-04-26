from fastapi import FastAPI
from pydantic import BaseModel
import pickle
import numpy as np


app = FastAPI()

with open('../models/xgb_model.pkl', 'rb') as f:
    model = pickle.load(f)

class CustomerData(BaseModel):
    Frequency: float
    Monetary: float
    Avg_Value: float
    High_Value: int
    Freq_level: int

@app.get("/")
def home():
    return {"message": "Welcome to the Customer Intelligence System API!"}

@app.post("/predict")
def predict(data: CustomerData):
    features = np.array([
        data.Frequency,
        data.Monetary,
        data.Avg_Value,
        data.High_Value,
        data.Freq_level
    ]).reshape(1,-1)

    prediction = model.predict(features)[0]

    probability = model.predict_proba(features)[0][1]

    return {
        "prediction": int(prediction),
        "probability": float(probability)
    }
    