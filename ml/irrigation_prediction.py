import pandas as pd

from model_training import gradient_boosting
from data_preprocessing import (
    preprocessor,
    label_encoder
)


# ============================================================
# LOAD DATASET
# ============================================================

df = pd.read_csv(
    "../data/irrigation_master_dataset.csv"
)


# ============================================================
# SELECT ONE SAMPLE FOR PREDICTION
# ============================================================

# Take one sample from the dataset
sample = df.iloc[[0]].copy()


# Remove target columns
sample_features = sample.drop(
    ["irrigation_need", "water_required_mm"],
    axis=1
)


# ============================================================
# PREPROCESS SAMPLE
# ============================================================

sample_processed = preprocessor.transform(
    sample_features
)


# ============================================================
# GRADIENT BOOSTING PREDICTION
# ============================================================

prediction = gradient_boosting.predict(
    sample_processed
)

probabilities = gradient_boosting.predict_proba(
    sample_processed
)


# Convert numerical prediction back to original class
predicted_class = label_encoder.inverse_transform(
    prediction
)[0]


# Highest probability = confidence
confidence = probabilities.max() * 100


# ============================================================
# DISPLAY PREDICTION
# ============================================================

print("\n======================================")
print("AI IRRIGATION PREDICTION")
print("======================================")

print(
    "Predicted Irrigation Need:",
    predicted_class
)

print(
    "Prediction Confidence:",
    round(confidence, 2),
    "%"
)


# ============================================================
# IRRIGATION RECOMMENDATION
# ============================================================

if predicted_class == "High":

    recommendation = (
        "Irrigation is required immediately."
    )

elif predicted_class == "Medium":

    recommendation = (
        "Moderate irrigation is recommended."
    )

else:

    recommendation = (
        "Irrigation requirement is low."
    )


print("\n======================================")
print("AI IRRIGATION RECOMMENDATION")
print("======================================")

print(
    "Irrigation Need :",
    predicted_class
)

print(
    "Confidence      :",
    round(confidence, 2),
    "%"
)

print(
    "Recommendation  :",
    recommendation
)