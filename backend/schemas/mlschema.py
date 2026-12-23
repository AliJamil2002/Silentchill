from pydantic import BaseModel


class ShipmentInput(BaseModel):
    transit_days: int
    door_opens: int

    temp_mean_c: float
    temp_max_c: float
    temp_min_c: float
    temp_std_c: float
    temp_recovery_rate: float

    rh_mean: float
    rh_std: float
    rh_max: float

    product_volume_l: float
    fill_ratio: float

    leg_count: int
    sensor_gap_hours: float
    vibration_index: float

    package_type: str
    carrier_id: str
    origin_zone: str
    dest_zone: str


class ShipmentPrediction(BaseModel):

    silent_failure: int

    failure_probability: float

    risk_level: str

    message: str