"""
BookIt AI Microservice
FastAPI service for AI-powered features:
- Slot optimization
- Confirmation message generation
- Booking predictions
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime, time
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="BookIt AI Service",
    description="AI-powered booking optimization and messaging",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =============================================
# MODELS
# =============================================

class TimeSlot(BaseModel):
    start_time: str = Field(..., pattern=r"^\d{2}:\d{2}$")
    end_time: str = Field(..., pattern=r"^\d{2}:\d{2}$")
    staff_id: Optional[str] = None
    staff_name: Optional[str] = None


class SlotOptimizationRequest(BaseModel):
    provider_id: str
    service_duration: int
    date: str = Field(..., pattern=r"^\d{4}-\d{2}-\d{2}$")
    available_slots: List[TimeSlot]
    historical_data: Optional[Dict] = None


class OptimizedSlot(BaseModel):
    slot: TimeSlot
    score: float
    reasoning: str


class ConfirmationRequest(BaseModel):
    customer_name: str
    service_name: str
    provider_name: str
    booking_date: str
    booking_time: str
    total_amount: float
    currency: str = "USD"


class ConfirmationResponse(BaseModel):
    email_subject: str
    email_body: str
    sms_message: str


# =============================================
# ENDPOINTS
# =============================================

@app.get("/")
def root():
    return {
        "service": "BookIt AI",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/suggest-slots", response_model=List[OptimizedSlot])
async def suggest_optimal_slots(request: SlotOptimizationRequest):
    """
    Suggest optimal booking slots based on:
    - Historical booking patterns
    - Staff workload distribution
    - Time of day popularity
    - Service duration
    """
    try:
        optimized_slots = []

        for slot in request.available_slots:
            # Calculate optimization score
            score = calculate_slot_score(
                slot,
                request.service_duration,
                request.historical_data
            )

            reasoning = generate_reasoning(slot, score)

            optimized_slots.append(OptimizedSlot(
                slot=slot,
                score=score,
                reasoning=reasoning
            ))

        # Sort by score (highest first)
        optimized_slots.sort(key=lambda x: x.score, reverse=True)

        # Return top 5 slots
        return optimized_slots[:5]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/generate-confirmation", response_model=ConfirmationResponse)
async def generate_confirmation_messages(request: ConfirmationRequest):
    """
    Generate personalized confirmation messages for email and SMS
    """
    try:
        email_subject = f"Booking Confirmed - {request.provider_name}"

        email_body = f"""
Dear {request.customer_name},

Your booking has been confirmed!

Booking Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Service: {request.service_name}
Provider: {request.provider_name}
Date: {request.booking_date}
Time: {request.booking_time}
Total: {request.currency} {request.total_amount:.2f}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

What to expect:
• Please arrive 10 minutes early
• Bring any necessary identification
• Review our cancellation policy

Need to make changes?
You can reschedule or cancel your booking from your account dashboard.

We look forward to seeing you!

Best regards,
{request.provider_name}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BookIt - Your Universal Booking Platform
        """.strip()

        sms_message = (
            f"Booking confirmed at {request.provider_name}! "
            f"{request.booking_date} at {request.booking_time}. "
            f"{request.service_name} - {request.currency}{request.total_amount:.2f}. "
            f"See you soon!"
        )

        return ConfirmationResponse(
            email_subject=email_subject,
            email_body=email_body,
            sms_message=sms_message
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/predict-demand")
async def predict_booking_demand(
    provider_id: str,
    date_range_start: str,
    date_range_end: str
):
    """
    Predict booking demand for a date range
    (Placeholder for ML model integration)
    """
    return {
        "provider_id": provider_id,
        "predictions": [
            {"date": date_range_start, "predicted_bookings": 8, "confidence": 0.85},
            {"date": date_range_end, "predicted_bookings": 12, "confidence": 0.78}
        ],
        "note": "ML model integration pending"
    }


# =============================================
# HELPER FUNCTIONS
# =============================================

def calculate_slot_score(
    slot: TimeSlot,
    duration: int,
    historical_data: Optional[Dict]
) -> float:
    """
    Calculate optimization score for a time slot
    Score range: 0.0 - 1.0
    """
    score = 0.5  # Base score

    # Parse time
    hour = int(slot.start_time.split(":")[0])

    # Prefer mid-morning and mid-afternoon slots (9-11 AM, 2-4 PM)
    if 9 <= hour <= 11:
        score += 0.2
    elif 14 <= hour <= 16:
        score += 0.15

    # Slight penalty for very early or late slots
    if hour < 8 or hour > 18:
        score -= 0.1

    # Bonus for lunch-time slots for shorter services
    if 12 <= hour <= 13 and duration <= 30:
        score += 0.1

    # Apply historical data if available
    if historical_data:
        # This would use actual ML model in production
        historical_factor = historical_data.get("popularity_factor", 0)
        score += historical_factor * 0.2

    # Ensure score is between 0 and 1
    return max(0.0, min(1.0, score))


def generate_reasoning(slot: TimeSlot, score: float) -> str:
    """Generate human-readable reasoning for the score"""
    hour = int(slot.start_time.split(":")[0])

    if score >= 0.8:
        return "Highly recommended - popular time slot with good availability"
    elif score >= 0.6:
        if 9 <= hour <= 11:
            return "Good morning slot - clients are typically punctual"
        elif 14 <= hour <= 16:
            return "Good afternoon slot - less rushed atmosphere"
        else:
            return "Available slot with good booking potential"
    elif score >= 0.4:
        if hour < 8:
            return "Early morning slot - best for early risers"
        elif hour > 18:
            return "Evening slot - convenient for after-work appointments"
        else:
            return "Standard availability"
    else:
        return "Available but less popular time slot"


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=int(os.getenv("PORT", 8000)),
        reload=True
    )
