from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import sys
import os


# ============================================================
# PATH CONFIGURATION
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)

ML_DIR = os.path.abspath(
    os.path.join(BASE_DIR, "..", "ml")
)

sys.path.insert(0, ML_DIR)


# ============================================================
# IMPORT ML PREDICTION SERVICE
# ============================================================

from field_prediction import predict_field_irrigation


# ============================================================
# FASTAPI
# ============================================================

app = FastAPI(
    title="AI-Based Irrigation Management API",
    version="1.0.0"
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {
        "message": "AI Irrigation Management API is running",
        "status": "success"
    }


# ============================================================
# IRRIGATION RESULT
# ============================================================

@app.get("/api/irrigation-result")
def irrigation_result(

    # --------------------------------------------------------
    # BASIC FIELD DATA
    # --------------------------------------------------------

    crop_type: str = "Wheat",

    soil_type: str = "Black Soil",

    field_area_acres: float = 2,

    # --------------------------------------------------------
    # CROP / SOIL DATA
    # --------------------------------------------------------

    crop_growth_stage: str | None = None,

    soil_ph: float | None = None,

    soil_moisture: float | None = None,

    organic_carbon: float | None = None,

    electrical_conductivity: float | None = None,

    N: float | None = None,

    P: float | None = None,

    K: float | None = None,

    # --------------------------------------------------------
    # WEATHER DATA
    # --------------------------------------------------------

    temperature: float | None = None,

    humidity: float | None = None,

    rainfall_mm: float | None = None,

    sunlight_hours: float | None = None,

    wind_speed_kmh: float | None = None,

    # --------------------------------------------------------
    # OTHER FIELD DATA
    # --------------------------------------------------------

    season: str | None = None,

    irrigation_type: str | None = None,

    water_source: str | None = None,

    mulching_used: str | None = None,

    previous_irrigation_mm: float | None = None,

    region: str | None = None,

):
    """
    Generate field-specific irrigation prediction.

    All available field, sensor and weather values
    are passed to the ML prediction service.
    """

    # ========================================================
    # FIELD DATA
    # ========================================================

    field = {

        "cropType":
            crop_type,

        "soilType":
            soil_type,

        "area":
            field_area_acres,

        "cropGrowthStage":
            crop_growth_stage,

        "soilPh":
            soil_ph,

        "organicCarbon":
            organic_carbon,

        "electricalConductivity":
            electrical_conductivity,

        "nitrogen":
            N,

        "phosphorus":
            P,

        "potassium":
            K,

        "season":
            season,

        "irrigationType":
            irrigation_type,

        "waterSource":
            water_source,

        "mulchingUsed":
            mulching_used,

        "previousIrrigationMm":
            previous_irrigation_mm,

        "region":
            region,
    }


    # ========================================================
    # SENSOR DATA
    # ========================================================

    sensor = {

        "soilMoisture":
            soil_moisture,

        "temperature":
            temperature,

        "humidity":
            humidity,
    }


    # ========================================================
    # WEATHER DATA
    # ========================================================

    weather = {

        "temperature":
            temperature,

        "humidity":
            humidity,

        "rainfall_mm":
            rainfall_mm,

        "wind_speed_kmh":
            wind_speed_kmh,

        "sunlight_hours":
            sunlight_hours,
    }


    # ========================================================
    # DEBUG LOG
    # ========================================================

    print("\n==============================================")
    print("FIELD DATA RECEIVED BY API")
    print("==============================================")

    print("Crop:", crop_type)
    print("Soil:", soil_type)
    print("Area:", field_area_acres, "acres")
    print("Crop Growth Stage:", crop_growth_stage)
    print("Soil pH:", soil_ph)
    print("Soil Moisture:", soil_moisture)
    print("Organic Carbon:", organic_carbon)
    print("EC:", electrical_conductivity)
    print("N:", N)
    print("P:", P)
    print("K:", K)
    print("Temperature:", temperature)
    print("Humidity:", humidity)
    print("Rainfall:", rainfall_mm)
    print("Sunlight:", sunlight_hours)
    print("Wind Speed:", wind_speed_kmh)
    print("Season:", season)
    print("Irrigation Type:", irrigation_type)
    print("Water Source:", water_source)
    print("Mulching:", mulching_used)
    print("Previous Irrigation:", previous_irrigation_mm)
    print("Region:", region)


    # ========================================================
    # ML PREDICTION
    # ========================================================

    result = predict_field_irrigation(

        field=field,

        sensor=sensor,

        weather=weather
    )


    # ========================================================
    # RETURN RESULT
    # ========================================================

    return result