import pandas as pd

from schemas.mlschema import ShipmentPrediction


def predict_shipment(input_data: dict, model, threshold):

    # Feature Engineering
    input_data["temp_range"] = (
        input_data["temp_max_c"] - input_data["temp_min_c"]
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
        input_data["temp_mean_c"] * input_data["door_opens"]
    )

    # Convert dictionary into DataFrame
    input_df = pd.DataFrame([input_data])

    # Match training feature order
    input_df = input_df[model.feature_names_in_]

    # Predict probability
    probability = float(
        model.predict_proba(input_df)[0][1]
    )

    # Apply threshold
    prediction = int(probability >= threshold)

    # Risk classification
    risk_level = "HIGH" if prediction == 1 else "LOW"

    message = (
        "Silent Failure Detected!"
        if prediction == 1
        else "No Silent Failure Detected!"
    )

    return ShipmentPrediction(
        silent_failure=prediction,
        failure_probability=round(probability * 100, 2),
        risk_level=risk_level,
        message=message
    )