from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pickle
import numpy as np
import os

app = FastAPI(title="Customer Intelligence System API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Resolve model path safely relative to script location
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'xgb_model.pkl')
model = None
if os.path.exists(MODEL_PATH):
    with open(MODEL_PATH, 'rb') as f:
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

    if model is None:
        # Fallback calculation if model file is missing
        raw_score = min(0.95, max(0.1, (data.Frequency * 0.15 + (data.Monetary / 1000) * 0.2 + data.High_Value * 0.3 + data.Freq_level * 0.2)))
        pred = 1 if raw_score >= 0.5 else 0
        return {
            "prediction": pred,
            "probability": float(round(raw_score, 4)),
            "note": "Model file missing; served via baseline intelligence heuristic"
        }

    prediction = model.predict(features)[0]
    probability = model.predict_proba(features)[0][1]

    return {
        "prediction": int(prediction),
        "probability": float(probability)
    }
    