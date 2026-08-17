import pandas as pd

from water_requirement_model import (
    water_model,
    preprocessor
)


# ============================================================
# WATER REQUIREMENT CALCULATION
# ============================================================

def calculate_water_requirement(
    water_required_mm,
    field_area_hectare
):
    """
    Convert predicted water requirement from mm
    into total litres required for the field.

    1 mm of water over 1 hectare = 10,000 litres.
    """

    water_required_liters = (
        water_required_mm
        * field_area_hectare
        * 10000
    )

    # Assumed irrigation flow rate
    flow_rate = 100  # litres/minute

    duration_minutes = (
        water_required_liters / flow_rate
    )

    return (
        round(water_required_liters, 2),
        round(duration_minutes, 2)
    )


# ============================================================
# LOAD DATASET
# ============================================================

df = pd.read_csv(
    "../data/irrigation_master_dataset.csv"
)


# ============================================================
# SELECT SAMPLE
# ============================================================

sample = df.iloc[[0]].copy()


# Remove target columns
sample_features = sample.drop(
    ["irrigation_need", "water_required_mm"],
    axis=1
)


# ============================================================
# PREDICT WATER REQUIREMENT
# ============================================================

sample_processed = preprocessor.transform(
    sample_features
)

predicted_water_mm = water_model.predict(
    sample_processed
)[0]


# ============================================================
# FIELD AREA
# ============================================================

field_area = sample["field_area_hectare"].iloc[0]


# ============================================================
# CONVERT WATER REQUIREMENT
# ============================================================

water_liters, duration_minutes = calculate_water_requirement(
    predicted_water_mm,
    field_area
)


# ============================================================
# DISPLAY RESULT
# ============================================================

if __name__ == "__main__":

    print("\n======================================")
    print("AI WATER REQUIREMENT")
    print("======================================")

    print(
        "Predicted Water Requirement:",
        round(predicted_water_mm, 2),
        "mm"
    )

    print(
        "Field Area:",
        field_area,
        "hectares"
    )

    print(
        "Total Water Required:",
        water_liters,
        "litres"
    )

    print(
        "Estimated Irrigation Duration:",
        duration_minutes,
        "minutes"
    )