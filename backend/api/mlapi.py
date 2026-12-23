from fastapi import APIRouter, Request, HTTPException
import pandas as pd

from schemas.mlschema import ShipmentInput,  ShipmentPrediction


router = APIRouter(
    prefix="/ml",
    tags=["Machine Learning"]
)


@router.post("/predict", response_model=ShipmentPrediction)
def predict(data: ShipmentInput, request: Request):

    # 1. Access model and threshold from main.py lifespan
    model = request.app.state.ml_model
    threshold = request.app.state.threshold

    if model is None:
        raise HTTPException(
            status_code=503,
            detail="ML model is not loaded"
        )

    # 2. Convert Pydantic input into dictionary
    input_data = data.model_dump()

    # 3. Feature Engineering

    input_data["temp_range"] = (
        input_data["temp_max_c"] -
        input_data["temp_min_c"]
    )

    input_data["opens_per_day"] = (
        input_data["door_opens"] /
        max(input_data["transit_days"], 0.1)
    )

    input_data["gap_ratio"] = (
        input_data["sensor_gap_hours"] /
        max(input_data["transit_days"], 0.1)
    )

    input_data["temp_x_opens"] = (
        input_data["temp_mean_c"] *
        input_data["door_opens"]
    )

    # 4. Convert dictionary into DataFrame
    input_df = pd.DataFrame([input_data])

    # 5. Match training feature order
    try:
        input_df = input_df[model.feature_names_in_]

    except KeyError as e:
        raise HTTPException(
            status_code=422,
            detail=f"Missing model features: {str(e)}"
        )

    # 6. Predict failure probability
    probability = float(
        model.predict_proba(input_df)[0][1]
    )

    # 7. Apply custom threshold
    prediction = int(probability >= threshold)

    # 8. Classify risk
    risk_level = "HIGH" if prediction == 1 else "LOW"

    # 9. Generate response message
    message = (
        "Silent Failure Detected!"
        if prediction == 1
        else "No Silent Failure Detected!"
    )

    # 10. Return structured response
    return ShipmentPrediction(
        silent_failure=prediction,
        failure_probability=round(probability * 100, 2),
        risk_level=risk_level,
        message=message
    )


# Health check
@router.get("/health")
def ml_health(request: Request):

    if request.app.state.ml_model is None:
        raise HTTPException(
            status_code=503,
            detail="ML model is not loaded"
        )

    return {
        "status": "healthy",
        "model": "SilentChill",
        "threshold": request.app.state.threshold
    }