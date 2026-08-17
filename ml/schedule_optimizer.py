import pandas as pd

from irrigation_prediction import (
    predicted_class
)

from water_requirement import (
    predicted_water_mm,
    field_area,
    water_liters,
    duration_minutes
)


# ============================================================
# SCHEDULE OPTIMIZER
# ============================================================

def optimize_schedule(
    irrigation_need,
    water_required_mm,
    water_required_liters,
    duration
):
    """
    Generate an irrigation schedule based on
    irrigation need and predicted water requirement.
    """

    # High irrigation requirement
    if irrigation_need == "High":

        recommended_time = "Early Morning"
        priority = "High"

        reason = (
            "High irrigation requirement detected. "
            "Irrigation should be given early morning "
            "to reduce evaporation."
        )

    # Medium irrigation requirement
    elif irrigation_need == "Medium":

        recommended_time = "Morning or Evening"
        priority = "Medium"

        reason = (
            "Moderate irrigation requirement detected. "
            "Irrigation can be scheduled during morning "
            "or evening to reduce water loss."
        )

    # Low irrigation requirement
    else:

        recommended_time = "No immediate irrigation"
        priority = "Low"

        reason = (
            "Low irrigation requirement detected. "
            "Irrigation can be postponed while monitoring "
            "soil moisture."
        )

    return {
        "irrigation_need": irrigation_need,
        "water_required_mm": round(water_required_mm, 2),
        "water_required_liters": round(water_required_liters, 2),
        "duration_minutes": round(duration, 2),
        "recommended_time": recommended_time,
        "priority": priority,
        "reason": reason
    }


# ============================================================
# GENERATE SCHEDULE
# ============================================================

schedule = optimize_schedule(
    predicted_class,
    predicted_water_mm,
    water_liters,
    duration_minutes
)


# ============================================================
# DISPLAY SCHEDULE
# ============================================================

if __name__ == "__main__":

    print("\n======================================")
    print("SMART IRRIGATION SCHEDULE")
    print("======================================")

    print(
        "Irrigation Need:",
        schedule["irrigation_need"]
    )

    print(
        "Water Requirement:",
        schedule["water_required_mm"],
        "mm"
    )

    print(
        "Total Water:",
        schedule["water_required_liters"],
        "litres"
    )

    print(
        "Estimated Duration:",
        schedule["duration_minutes"],
        "minutes"
    )

    print(
        "Recommended Time:",
        schedule["recommended_time"]
    )

    print(
        "Priority:",
        schedule["priority"]
    )

    print(
        "Reason:",
        schedule["reason"]
    )