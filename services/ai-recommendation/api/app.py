from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict
import numpy as np
from sklearn.preprocessing import StandardScaler
import joblib
import os

app = FastAPI()

class UserData(BaseModel):
    daily_computer_hours: int
    email_frequency: int
    social_media_frequency: int
    online_shopping_frequency: int
    uses_windows: bool
    uses_mac: bool
    uses_mobile: bool
    uses_tablet: bool
    does_online_banking: bool
    uses_work_email: bool
    uses_public_wifi: bool
    stores_sensitive_data: bool
    concern_identity_theft: int
    concern_financial_fraud: int
    concern_data_privacy: int
    concern_device_security: int

class Recommendation(BaseModel):
    module: str
    confidence: float
    reason: str

class RecommendationResponse(BaseModel):
    recommended_module: str
    all_recommendations: List[Recommendation]

def get_recommendation(user_data: UserData) -> RecommendationResponse:
    # Convert boolean values to integers
    features = [
        user_data.daily_computer_hours,
        user_data.email_frequency,
        user_data.social_media_frequency,
        user_data.online_shopping_frequency,
        int(user_data.uses_windows),
        int(user_data.uses_mac),
        int(user_data.uses_mobile),
        int(user_data.uses_tablet),
        int(user_data.does_online_banking),
        int(user_data.uses_work_email),
        int(user_data.uses_public_wifi),
        int(user_data.stores_sensitive_data),
        user_data.concern_identity_theft,
        user_data.concern_financial_fraud,
        user_data.concern_data_privacy,
        user_data.concern_device_security
    ]

    # Simple rule-based recommendation system
    recommendations = []
    
    # Malware recommendation
    malware_score = (
        user_data.concern_device_security * 0.4 +
        user_data.daily_computer_hours * 0.2 +
        (user_data.uses_windows or user_data.uses_mac) * 0.4
    )
    recommendations.append(Recommendation(
        module="malware",
        confidence=min(malware_score / 5, 1.0),
        reason="Due to your concern about device security"
    ))

    # Phishing recommendation
    phishing_score = (
        user_data.email_frequency * 0.3 +
        user_data.social_media_frequency * 0.3 +
        user_data.online_shopping_frequency * 0.2 +
        user_data.uses_public_wifi * 0.2
    )
    recommendations.append(Recommendation(
        module="phishing",
        confidence=min(phishing_score / 5, 1.0),
        reason="Based on your overall usage patterns"
    ))

    # SQL Injection recommendation
    sql_score = (
        user_data.concern_data_privacy * 0.4 +
        user_data.stores_sensitive_data * 0.3 +
        user_data.does_online_banking * 0.3
    )
    recommendations.append(Recommendation(
        module="sql_injection",
        confidence=min(sql_score / 5, 1.0),
        reason="Given your concern about data privacy"
    ))

    # Sort recommendations by confidence
    recommendations.sort(key=lambda x: x.confidence, reverse=True)

    return RecommendationResponse(
        recommended_module=recommendations[0].module,
        all_recommendations=recommendations
    )

@app.post("/recommend", response_model=RecommendationResponse)
async def recommend(user_data: UserData):
    try:
        return get_recommendation(user_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health_check():
    return {"status": "healthy"} 