# BookIt AI Microservice

FastAPI-based microservice providing AI-powered features for the BookIt booking system.

## Features

- **Slot Optimization**: Suggest optimal booking times based on historical data and patterns
- **Message Generation**: Auto-generate personalized confirmation messages
- **Demand Prediction**: Predict booking demand (placeholder for ML model)

## Getting Started

### Prerequisites
- Python 3.11+
- pip

### Installation

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

### Running Locally

```bash
# Development mode with auto-reload
python main.py

# Or with uvicorn
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Visit http://localhost:8000/docs for interactive API documentation.

## API Endpoints

### Health Check
```
GET /health
```

### Suggest Optimal Slots
```
POST /api/suggest-slots
Body: {
  "provider_id": "uuid",
  "service_duration": 60,
  "date": "2024-01-15",
  "available_slots": [...]
}
```

### Generate Confirmation Messages
```
POST /api/generate-confirmation
Body: {
  "customer_name": "John Doe",
  "service_name": "Haircut",
  "provider_name": "Style Salon",
  "booking_date": "2024-01-15",
  "booking_time": "10:00 AM",
  "total_amount": 50.00
}
```

## Docker Deployment

```bash
# Build image
docker build -t bookit-ai .

# Run container
docker run -p 8000:8000 --env-file .env bookit-ai
```

## Deployment

### Render
1. Create new Web Service
2. Connect to GitHub repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables

### Railway
1. Create new project
2. Connect repository
3. Railway auto-detects Python and deploys

## Future Enhancements

- Integrate actual ML models for demand prediction
- Add sentiment analysis for reviews
- Implement dynamic pricing suggestions
- Add chatbot for customer support
- Implement anomaly detection for booking patterns
