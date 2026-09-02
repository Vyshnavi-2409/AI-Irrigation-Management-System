from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

import sys
import os
import asyncio
import json
import urllib.request
import urllib.error

import httpx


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
# NODE.JS BACKEND CONFIGURATION
# ============================================================

BACKEND_API_URL = os.getenv(
    "BACKEND_API_URL",
    "http://127.0.0.1:5000"
)

NODE_API_URL = os.getenv(
    "NODE_API_URL",
    BACKEND_API_URL
)

INTERNAL_API_KEY = os.getenv(
    "INTERNAL_API_KEY",
    "agriflow_internal_2026"
)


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
# WEBSOCKET CONNECTION MANAGER
# ============================================================

connected_clients: list[WebSocket] = []


# ============================================================
# ACTIVE ALERT TRACKER
# ============================================================

# Stores:
# farmId:alertType
#
# Example:
# 68abc123:low_soil_moisture
#
# This prevents the same active condition from
# creating repeated notifications.

active_alerts = set()


# ============================================================
# BROADCAST NOTIFICATION
# ============================================================

async def broadcast_notification(
    notification: dict
):

    disconnected_clients = []

    for client in connected_clients:

        try:

            await client.send_json(
                notification
            )

        except Exception:

            disconnected_clients.append(
                client
            )


    for client in disconnected_clients:

        if client in connected_clients:

            connected_clients.remove(
                client
            )


# ============================================================
# WEBSOCKET
# ============================================================

@app.websocket("/ws/notifications")
async def notification_websocket(
    websocket: WebSocket
):

    await websocket.accept()

    connected_clients.append(
        websocket
    )

    print(
        "🔔 Notification WebSocket connected"
    )

    try:

        while True:

            await websocket.receive_text()

    except WebSocketDisconnect:

        if websocket in connected_clients:

            connected_clients.remove(
                websocket
            )

        print(
            "🔕 Notification WebSocket disconnected"
        )

    except Exception as error:

        if websocket in connected_clients:

            connected_clients.remove(
                websocket
            )

        print(
            "❌ WebSocket error:",
            error
        )


# ============================================================
# SAVE NOTIFICATION TO NODE.JS + MONGODB
# ============================================================

async def save_notification_to_database(
    farm_id,
    title,
    message,
    severity="medium",
    alert_type="general",
    soil_moisture=None,
    temperature=None,
    humidity=None,
    rainfall=None,
    water_tank_level=None,
):

    try:

        payload = {

            "farmId":
                str(farm_id),

            "title":
                title,

            "message":
                message,

            "severity":
                severity,

            "alertType":
                alert_type,

        }


        if soil_moisture is not None:

            payload["soilMoisture"] = float(
                soil_moisture
            )


        if temperature is not None:

            payload["temperature"] = float(
                temperature
            )


        if humidity is not None:

            payload["humidity"] = float(
                humidity
            )


        if rainfall is not None:

            payload["rainfall"] = float(
                rainfall
            )


        if water_tank_level is not None:

            payload["waterTankLevel"] = float(
                water_tank_level
            )


        async with httpx.AsyncClient(
            timeout=10.0
        ) as client:

            response = await client.post(

                f"{NODE_API_URL}"
                "/api/notifications/internal/create",

                json=payload,

                headers={
                    "x-internal-key":
                        INTERNAL_API_KEY,

                    "Content-Type":
                        "application/json",
                },
            )


        if response.status_code not in [200, 201]:

            print(
                "❌ Failed to save notification:",
                response.status_code,
                response.text
            )

            return None


        result = response.json()

        saved_notification = result.get(
            "data"
        )


        print(
            "💾 Notification saved to MongoDB:",
            saved_notification.get("_id")
            if saved_notification
            else None
        )


        return saved_notification


    except Exception as error:

        print(
            "❌ Notification database error:",
            str(error)
        )

        return None


# ============================================================
# CREATE + SAVE + BROADCAST NOTIFICATION
# ============================================================

async def create_notification(
    farm_id: str,
    title: str,
    message: str,
    severity: str,
    alert_type: str,
    farm_name: str,
    location: str,
    soil_moisture=None,
    temperature=None,
    humidity=None,
    rainfall=None,
    water_tank_level=None,
):

    # --------------------------------------------------------
    # SAVE TO MONGODB
    # --------------------------------------------------------

    saved = await save_notification_to_database(

        farm_id=farm_id,

        title=title,

        message=message,

        severity=severity,

        alert_type=alert_type,

        soil_moisture=soil_moisture,

        temperature=temperature,

        humidity=humidity,

        rainfall=rainfall,

        water_tank_level=water_tank_level,
    )


    if not saved:

        return None


    # --------------------------------------------------------
    # FRONTEND NOTIFICATION FORMAT
    # --------------------------------------------------------

    notification = {

        "id":
            str(saved.get("_id")),

        "farmId":
            str(saved.get("farmId"))
            if saved.get("farmId")
            else str(farm_id),

        "farmName":
            saved.get("farmName")
            or farm_name,

        "location":
            saved.get("location")
            or location,

        "title":
            saved.get("title")
            or title,

        "message":
            saved.get("message")
            or message,

        "severity":
            saved.get("severity", severity),

        "alertType":
            saved.get("alertType", alert_type),

        "isRead":
            saved.get("isRead", False),

        "createdAt":
            saved.get("createdAt"),
    }


    # --------------------------------------------------------
    # SEND REAL-TIME NOTIFICATION
    # --------------------------------------------------------

    await broadcast_notification(
        notification
    )


    print(
        "📢 Notification sent:",
        notification["title"]
    )

    print(
        "🌾 Farm:",
        notification["farmName"]
    )

    print(
        "📍 Location:",
        notification["location"]
    )


    return notification


# ============================================================
# SEND ALERT ONLY ONCE WHILE CONDITION IS ACTIVE
# ============================================================

async def send_alert_once(
    farm_id: str,
    alert_type: str,
    title: str,
    message: str,
    severity: str,
    farm_name: str,
    location: str,
    soil_moisture=None,
    temperature=None,
    humidity=None,
    rainfall=None,
    water_tank_level=None,
):

    alert_key = (
        f"{farm_id}:{alert_type}"
    )


    # --------------------------------------------------------
    # ALERT ALREADY ACTIVE
    # --------------------------------------------------------

    if alert_key in active_alerts:

        print(
            f"⏭️ Alert already active: {alert_key}"
        )

        return None


    # --------------------------------------------------------
    # MARK ACTIVE
    # --------------------------------------------------------

    active_alerts.add(
        alert_key
    )


    print(
        f"🚨 New alert: {alert_key}"
    )


    # --------------------------------------------------------
    # SAVE + BROADCAST
    # --------------------------------------------------------

    saved = await create_notification(

        farm_id=farm_id,

        title=title,

        message=message,

        severity=severity,

        alert_type=alert_type,

        farm_name=farm_name,

        location=location,

        soil_moisture=soil_moisture,

        temperature=temperature,

        humidity=humidity,

        rainfall=rainfall,

        water_tank_level=water_tank_level,
    )


    # --------------------------------------------------------
    # IF DATABASE SAVE FAILED
    # --------------------------------------------------------

    if not saved:

        # Allow another attempt later
        # instead of permanently blocking
        # this alert.

        active_alerts.discard(
            alert_key
        )

        print(
            f"⚠️ Alert could not be stored for farm: "
            f"{farm_name}"
        )

        return None


    print(
        f"💾 Alert stored successfully for farm: "
        f"{farm_name}"
    )


    return saved


# ============================================================
# CLEAR ACTIVE ALERT
# ============================================================

def clear_alert(
    farm_id: str,
    alert_type: str
):

    alert_key = (
        f"{farm_id}:{alert_type}"
    )


    if alert_key in active_alerts:

        active_alerts.remove(
            alert_key
        )

        print(
            f"✅ Alert cleared: {alert_key}"
        )


# ============================================================
# TEST REAL-TIME NOTIFICATION
# ============================================================

@app.get("/api/test-notification")
async def test_notification():

    notification = await create_notification(

        farm_id="test-farm",

        title="🚨 Test Irrigation Alert",

        message=(
            "Real-time notification "
            "triggered successfully."
        ),

        severity="high",

        alert_type="test_alert",

        farm_name="Test Farm",

        location=(
            "Test Village, "
            "Test District, "
            "Test State, India"
        ),
    )


    return {

        "status":
            "success",

        "message":
            "Notification sent "
            "to connected clients",

        "notification":
            notification,
    }
# ============================================================
# SENSOR ALERT
# ============================================================

@app.post("/api/sensor-alert")
async def sensor_alert(data: dict):

    farm_id = data.get(
        "farm_id"
    )

    farm_name = data.get(
        "farm_name"
    )

    location = data.get(
        "location"
    )


    soil_moisture = data.get(
        "soil_moisture"
    )

    temperature = data.get(
        "temperature"
    )

    humidity = data.get(
        "humidity"
    )

    rainfall = data.get(
        "rainfall"
    )

    water_tank_level = data.get(
        "water_tank_level"
    )


    # ========================================================
    # VALIDATION
    # ========================================================

    if farm_id is None:

        return {

            "status":
                "error",

            "message":
                "farm_id is required",

        }


    if soil_moisture is None:

        return {

            "status":
                "error",

            "message":
                "soil_moisture is required",

        }


    # ========================================================
    # DEBUG
    # ========================================================

    print(
        "\n=============================================="
    )

    print(
        "🌱 SENSOR ALERT PROCESSING"
    )

    print(
        "=============================================="
    )

    print(
        "Farm ID:",
        farm_id
    )

    print(
        "Farm Name:",
        farm_name
    )

    print(
        "Location:",
        location
    )

    print(
        "Soil Moisture:",
        soil_moisture
    )

    print(
        "Temperature:",
        temperature
    )

    print(
        "Humidity:",
        humidity
    )

    print(
        "Rainfall:",
        rainfall
    )

    print(
        "Water Tank Level:",
        water_tank_level
    )


    farm_id_string = str(
        farm_id
    )

    farm_name = (
        farm_name
        or "Farm"
    )

    location = (
        location
        or "Location unavailable"
    )


    # ========================================================
    # LOW SOIL MOISTURE
    # ========================================================

    if float(soil_moisture) < 30:

        await send_alert_once(

            farm_id=farm_id_string,

            alert_type=
                "low_soil_moisture",

            title=
                "🌱 Low Soil Moisture",

            message=(
                f"Soil moisture is "
                f"{soil_moisture}%. "
                "Irrigation may be required."
            ),

            severity="high",

            farm_name=farm_name,

            location=location,

            soil_moisture=
                float(soil_moisture),

            temperature=
                temperature,

            humidity=
                humidity,

            rainfall=
                rainfall,

            water_tank_level=
                water_tank_level,
        )

    else:

        clear_alert(

            farm_id=
                farm_id_string,

            alert_type=
                "low_soil_moisture",
        )


    # ========================================================
    # HIGH TEMPERATURE
    # ========================================================

    if (
        temperature is not None
        and float(temperature) > 35
    ):

        await send_alert_once(

            farm_id=farm_id_string,

            alert_type=
                "high_temperature",

            title=
                "🌡️ High Temperature",

            message=(
                f"Temperature is "
                f"{temperature}°C. "
                "Consider irrigation during "
                "the evening."
            ),

            severity="high",

            farm_name=farm_name,

            location=location,

            soil_moisture=
                float(soil_moisture),

            temperature=
                float(temperature),

            humidity=
                humidity,

            rainfall=
                rainfall,

            water_tank_level=
                water_tank_level,
        )

    else:

        clear_alert(

            farm_id=
                farm_id_string,

            alert_type=
                "high_temperature",
        )


    # ========================================================
    # HIGH HUMIDITY
    # ========================================================

    if (
        humidity is not None
        and float(humidity) > 85
    ):

        await send_alert_once(

            farm_id=farm_id_string,

            alert_type=
                "high_humidity",

            title=
                "💨 High Humidity",

            message=(
                f"Humidity is "
                f"{humidity}%. "
                "Monitor the field for excess "
                "moisture and fungal disease risk."
            ),

            severity="medium",

            farm_name=farm_name,

            location=location,

            soil_moisture=
                float(soil_moisture),

            temperature=
                temperature,

            humidity=
                float(humidity),

            rainfall=
                rainfall,

            water_tank_level=
                water_tank_level,
        )

    else:

        clear_alert(

            farm_id=
                farm_id_string,

            alert_type=
                "high_humidity",
        )


    # ========================================================
    # RAIN ALERT
    # ========================================================

    if (
        rainfall is not None
        and float(rainfall) > 0
    ):

        await send_alert_once(

            farm_id=farm_id_string,

            alert_type=
                "rain_detected",

            title=
                "🌧️ Rain Alert",

            message=(
                f"Rainfall of "
                f"{rainfall} mm detected. "
                "Irrigation may not be required."
            ),

            severity="medium",

            farm_name=farm_name,

            location=location,

            soil_moisture=
                float(soil_moisture),

            temperature=
                temperature,

            humidity=
                humidity,

            rainfall=
                float(rainfall),

            water_tank_level=
                water_tank_level,
        )

    else:

        clear_alert(

            farm_id=
                farm_id_string,

            alert_type=
                "rain_detected",
        )


    # ========================================================
    # LOW WATER TANK
    # ========================================================

    if (
        water_tank_level is not None
        and float(water_tank_level) < 20
    ):

        await send_alert_once(

            farm_id=farm_id_string,

            alert_type=
                "low_water_tank",

            title=
                "💧 Low Water Tank",

            message=(
                f"Water tank level is "
                f"{water_tank_level}%. "
                "Please refill the water tank."
            ),

            severity="high",

            farm_name=farm_name,

            location=location,

            soil_moisture=
                float(soil_moisture),

            temperature=
                temperature,

            humidity=
                humidity,

            rainfall=
                rainfall,

            water_tank_level=
                float(water_tank_level),
        )

    else:

        clear_alert(

            farm_id=
                farm_id_string,

            alert_type=
                "low_water_tank",
        )


    # ========================================================
    # RESPONSE
    # ========================================================

    return {

        "status":
            "processed",

        "message":
            "Sensor conditions processed successfully",

        "farm_id":
            farm_id_string,

        "farm_name":
            farm_name,

        "location":
            location,

        "conditions": {

            "soil_moisture":
                soil_moisture,

            "temperature":
                temperature,

            "humidity":
                humidity,

            "rainfall":
                rainfall,

            "water_tank_level":
                water_tank_level,
        },
    }


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {

        "message":
            "AI Irrigation Management API is running",

        "status":
            "success",
    }


# ============================================================
# IRRIGATION RESULT
# ============================================================

@app.get("/api/irrigation-result")
async def irrigation_result(

    # --------------------------------------------------------
    # BASIC FIELD DATA
    # --------------------------------------------------------

    farm_id: str | None = None,

    farm_name: str | None = None,

    location: str | None = None,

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

    # ========================================================
    # FIELD DATA
    # ========================================================

    field = {

        "farmId":
            farm_id,

        "farmName":
            farm_name,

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
    # DEBUG
    # ========================================================

    print(
        "\n=============================================="
    )

    print(
        "FIELD DATA RECEIVED BY API"
    )

    print(
        "=============================================="
    )

    print(
        "Farm ID:",
        farm_id
    )

    print(
        "Farm Name:",
        farm_name
    )

    print(
        "Location:",
        location
    )

    print(
        "Crop:",
        crop_type
    )

    print(
        "Soil:",
        soil_type
    )

    print(
        "Area:",
        field_area_acres,
        "acres"
    )

    print(
        "Crop Growth Stage:",
        crop_growth_stage
    )

    print(
        "Soil pH:",
        soil_ph
    )

    print(
        "Soil Moisture:",
        soil_moisture
    )

    print(
        "Organic Carbon:",
        organic_carbon
    )

    print(
        "EC:",
        electrical_conductivity
    )

    print(
        "N:",
        N
    )

    print(
        "P:",
        P
    )

    print(
        "K:",
        K
    )

    print(
        "Temperature:",
        temperature
    )

    print(
        "Humidity:",
        humidity
    )

    print(
        "Rainfall:",
        rainfall_mm
    )

    print(
        "Sunlight:",
        sunlight_hours
    )

    print(
        "Wind Speed:",
        wind_speed_kmh
    )

    print(
        "Season:",
        season
    )

    print(
        "Irrigation Type:",
        irrigation_type
    )

    print(
        "Water Source:",
        water_source
    )

    print(
        "Mulching:",
        mulching_used
    )

    print(
        "Previous Irrigation:",
        previous_irrigation_mm
    )

    print(
        "Region:",
        region
    )


    # ========================================================
    # ML PREDICTION
    # ========================================================

    result = predict_field_irrigation(

        field=field,

        sensor=sensor,

        weather=weather,
    )


    # ========================================================
    # LOCATION-BASED WEATHER ALERTS
    # ========================================================

    if (
        farm_id is not None
        and farm_name is not None
        and location is not None
    ):

        farm_id_string = str(
            farm_id
        )


        # ----------------------------------------------------
        # HIGH TEMPERATURE
        # ----------------------------------------------------

        if (
            temperature is not None
            and temperature > 35
        ):

            await send_alert_once(

                farm_id=
                    farm_id_string,

                alert_type=
                    "high_temperature",

                title=
                    "🌡️ High Temperature",

                message=(
                    f"Temperature is "
                    f"{temperature}°C. "
                    "Consider irrigation during "
                    "the evening."
                ),

                severity="high",

                farm_name=
                    farm_name,

                location=
                    location,

                temperature=
                    temperature,

                humidity=
                    humidity,

                soil_moisture=
                    soil_moisture,

                rainfall=
                    rainfall_mm,
            )

        else:

            clear_alert(

                farm_id=
                    farm_id_string,

                alert_type=
                    "high_temperature",
            )


        # ----------------------------------------------------
        # RAIN ALERT
        # ----------------------------------------------------

        if (
            rainfall_mm is not None
            and rainfall_mm > 0
        ):

            await send_alert_once(

                farm_id=
                    farm_id_string,

                alert_type=
                    "rain_detected",

                title=
                    "🌧️ Rain Alert",

                message=(
                    f"Rainfall of "
                    f"{rainfall_mm} mm detected. "
                    "Irrigation may not be required."
                ),

                severity="medium",

                farm_name=
                    farm_name,

                location=
                    location,

                soil_moisture=
                    soil_moisture,

                temperature=
                    temperature,

                humidity=
                    humidity,

                rainfall=
                    rainfall_mm,
            )

        else:

            clear_alert(

                farm_id=
                    farm_id_string,

                alert_type=
                    "rain_detected",
            )


    # ========================================================
    # RETURN ML RESULT
    # ========================================================

    return result