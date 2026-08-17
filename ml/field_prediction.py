import pandas as pd
from pathlib import Path

from model_training import gradient_boosting
from data_preprocessing import preprocessor, label_encoder
from water_requirement_model import water_model


# ============================================================
# PATH
# ============================================================

BASE_DIR = Path(__file__).resolve().parent

DATA_PATH = (
    BASE_DIR.parent
    / "data"
    / "irrigation_master_dataset.csv"
)


# ============================================================
# LOAD DATASET
# ============================================================

df = pd.read_csv(DATA_PATH)


# ============================================================
# FEATURES USED BY THE TRAINED ML MODEL
# ============================================================

FEATURE_COLUMNS = [
    "crop_type",
    "crop_growth_stage",
    "soil_type",
    "soil_ph",
    "soil_moisture",
    "organic_carbon",
    "electrical_conductivity",
    "N",
    "P",
    "K",
    "temperature_c",
    "humidity",
    "rainfall_mm",
    "sunlight_hours",
    "wind_speed_kmh",
    "season",
    "irrigation_type",
    "water_source",
    "field_area_hectare",
    "mulching_used",
    "previous_irrigation_mm",
    "region"
]


# ============================================================
# FIND BEST DATASET REFERENCE ROW
# ============================================================

def find_reference_row(field):

    crop_type = field.get("cropType")
    soil_type = field.get("soilType")
    region = field.get("region")

    candidates = df.copy()

    # --------------------------------------------------------
    # Match crop
    # --------------------------------------------------------

    if crop_type:

        matches = candidates[
            candidates["crop_type"]
            .astype(str)
            .str.strip()
            .str.lower()
            == str(crop_type).strip().lower()
        ]

        if not matches.empty:
            candidates = matches


    # --------------------------------------------------------
    # Match soil
    # --------------------------------------------------------

    if soil_type:

        matches = candidates[
            candidates["soil_type"]
            .astype(str)
            .str.strip()
            .str.lower()
            == str(soil_type).strip().lower()
        ]

        if not matches.empty:
            candidates = matches


    # --------------------------------------------------------
    # Match region when available
    # --------------------------------------------------------

    if region:

        matches = candidates[
            candidates["region"]
            .astype(str)
            .str.strip()
            .str.lower()
            == str(region).strip().lower()
        ]

        if not matches.empty:
            candidates = matches


    # --------------------------------------------------------
    # If no match remains, use complete dataset
    # rather than forcing the first row.
    # --------------------------------------------------------

    if candidates.empty:
        candidates = df


    # Return the first matching reference row.
    return candidates.iloc[0].copy()


# ============================================================
# BUILD FIELD FEATURES
# ============================================================

def build_field_features(
    field,
    sensor=None,
    weather=None
):

    sensor = sensor or {}
    weather = weather or {}


    # --------------------------------------------------------
    # FIND REFERENCE DATA
    # --------------------------------------------------------

    reference_row = find_reference_row(field)


    # --------------------------------------------------------
    # Start with reference values
    #
    # These are used only for information that the application
    # currently does not provide.
    # --------------------------------------------------------

    features = {}

    for column in FEATURE_COLUMNS:

        features[column] = reference_row[column]


    # ========================================================
    # FIELD DATA
    # ========================================================

    if field.get("cropType"):

        features["crop_type"] = field["cropType"]


    if field.get("soilType"):

        features["soil_type"] = field["soilType"]


    # --------------------------------------------------------
    # Area: Acres -> Hectares
    # --------------------------------------------------------

    if field.get("area") is not None:

        try:

            area_acres = float(field["area"])

            features["field_area_hectare"] = (
                area_acres * 0.404686
            )

        except (TypeError, ValueError):

            pass


    # ========================================================
    # LOCATION
    # ========================================================

    # Region can come directly from the field.

    if field.get("region"):

        features["region"] = field["region"]

    # If region isn't available, create a useful region
    # from district/state.

    elif field.get("district"):

        features["region"] = field["district"]

    elif field.get("state"):

        features["region"] = field["state"]


    # ========================================================
    # SENSOR DATA
    # ========================================================

    if sensor.get("soilMoisture") is not None:

        features["soil_moisture"] = float(
            sensor["soilMoisture"]
        )


    if sensor.get("temperature") is not None:

        features["temperature_c"] = float(
            sensor["temperature"]
        )


    if sensor.get("humidity") is not None:

        features["humidity"] = float(
            sensor["humidity"]
        )


    # ========================================================
    # WEATHER DATA
    # ========================================================

    if weather.get("temperature") is not None:

        features["temperature_c"] = float(
            weather["temperature"]
        )

    elif weather.get("temperature_c") is not None:

        features["temperature_c"] = float(
            weather["temperature_c"]
        )


    if weather.get("humidity") is not None:

        features["humidity"] = float(
            weather["humidity"]
        )


    if weather.get("rainfall_mm") is not None:

        features["rainfall_mm"] = float(
            weather["rainfall_mm"]
        )


    if weather.get("wind_speed_kmh") is not None:

        features["wind_speed_kmh"] = float(
            weather["wind_speed_kmh"]
        )


    if weather.get("sunlight_hours") is not None:

        features["sunlight_hours"] = float(
            weather["sunlight_hours"]
        )


    # ========================================================
    # ADDITIONAL FIELD VALUES
    # ========================================================

    optional_mapping = {

        "cropGrowthStage":
            "crop_growth_stage",

        "soilPh":
            "soil_ph",

        "organicCarbon":
            "organic_carbon",

        "electricalConductivity":
            "electrical_conductivity",

        "nitrogen":
            "N",

        "phosphorus":
            "P",

        "potassium":
            "K",

        "season":
            "season",

        "irrigationType":
            "irrigation_type",

        "waterSource":
            "water_source",

        "mulchingUsed":
            "mulching_used",

        "previousIrrigationMm":
            "previous_irrigation_mm",

        "region":
            "region",
    }


    for field_key, model_key in optional_mapping.items():

        if field.get(field_key) is not None:

            features[model_key] = field[field_key]


    # ========================================================
    # CREATE DATAFRAME
    # ========================================================

    feature_df = pd.DataFrame(
        [features],
        columns=FEATURE_COLUMNS
    )


    return feature_df


# ============================================================
# PREDICT FIELD IRRIGATION
# ============================================================

def predict_field_irrigation(
    field,
    sensor=None,
    weather=None
):

    # --------------------------------------------------------
    # Build actual field feature row
    # --------------------------------------------------------

    feature_df = build_field_features(
        field=field,
        sensor=sensor,
        weather=weather
    )


    # --------------------------------------------------------
    # PREPROCESS USING SAME PREPROCESSOR USED DURING TRAINING
    # --------------------------------------------------------

    processed = preprocessor.transform(
        feature_df
    )


    # ========================================================
    # IRRIGATION CLASSIFICATION
    # ========================================================

    prediction = gradient_boosting.predict(
        processed
    )


    probabilities = gradient_boosting.predict_proba(
        processed
    )


    predicted_class = label_encoder.inverse_transform(
        prediction
    )[0]


    confidence = float(
        probabilities.max() * 100
    )


    # ========================================================
    # WATER REQUIREMENT
    # ========================================================

    predicted_water = water_model.predict(
        processed
    )[0]


    predicted_water = max(
        0,
        float(predicted_water)
    )


    # ========================================================
    # FIELD AREA
    # ========================================================

    field_area_hectare = float(
        feature_df[
            "field_area_hectare"
        ].iloc[0]
    )


    # ========================================================
    # TOTAL WATER
    # ========================================================

    total_water_litres = (
        predicted_water
        * field_area_hectare
        * 10000
    )


    # ========================================================
    # PUMP FLOW RATE
    # ========================================================

    pump_flow_rate = 1000


    irrigation_duration_minutes = (
        total_water_litres
        / pump_flow_rate
    )


    # ========================================================
    # SCHEDULE
    # ========================================================

    if predicted_class == "High":

        recommended_time = "Early Morning"

        priority = "High"

        recommendation = (
            "High irrigation requirement detected. "
            "Irrigation is recommended early morning "
            "to reduce evaporation."
        )


    elif predicted_class == "Medium":

        recommended_time = "Morning or Evening"

        priority = "Medium"

        recommendation = (
            "Moderate irrigation is recommended. "
            "Morning or evening irrigation can reduce "
            "water loss."
        )


    else:

        recommended_time = "No immediate irrigation"

        priority = "Low"

        recommendation = (
            "Irrigation requirement is low. "
            "Continue monitoring soil moisture."
        )


    # ========================================================
    # FINAL RESULT
    # ========================================================

    return {

        "irrigation_need":
            predicted_class,

        "confidence":
            round(confidence, 2),

        "water_requirement_mm":
            round(predicted_water, 2),

        "field_area_hectare":
            round(field_area_hectare, 2),

        "total_water_litres":
            round(total_water_litres, 2),

        "irrigation_duration_minutes":
            round(
                irrigation_duration_minutes,
                2
            ),

        "recommended_time":
            recommended_time,

        "priority":
            priority,

        "recommendation":
            recommendation
    }


# ============================================================
# TEST
# ============================================================

if __name__ == "__main__":

    test_field = {

        "cropType": "Wheat",

        "soilType": "Black Soil",

        "area": 2,

        "state": "Andhra Pradesh",

        "district": "Tirupati",

        "region": "Tirupati",
    }


    test_sensor = {

        "soilMoisture": 32.5,

        "temperature": 30,

        "humidity": 65,
    }


    test_weather = {

        "temperature": 30,

        "humidity": 65,

        "rainfall_mm": 0,

        "wind_speed_kmh": 10,
    }


    result = predict_field_irrigation(
        field=test_field,
        sensor=test_sensor,
        weather=test_weather
    )


    print("\n======================================")
    print("FIELD-SPECIFIC AI IRRIGATION RESULT")
    print("======================================")


    for key, value in result.items():

        print(
            f"{key}: {value}"
        )