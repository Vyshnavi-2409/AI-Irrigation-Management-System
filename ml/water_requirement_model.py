import pandas as pd
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


# ============================================================
# 1. LOAD DATASET
# ============================================================

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR.parent / "data" / "irrigation_master_dataset.csv"

df = pd.read_csv(DATA_PATH)

print("Dataset shape:", df.shape)


# ============================================================
# 2. SELECT FEATURES AND TARGET
# ============================================================

# We want to predict water_required_mm

X = df.drop(
    ["irrigation_need", "water_required_mm"],
    axis=1
)

y = df["water_required_mm"]


# ============================================================
# 3. IDENTIFY CATEGORICAL AND NUMERICAL FEATURES
# ============================================================

categorical_cols = X.select_dtypes(
    include=["object"]
).columns.tolist()

numerical_cols = X.select_dtypes(
    exclude=["object"]
).columns.tolist()


print("\nCategorical columns:")
print(categorical_cols)

print("\nNumerical columns:")
print(numerical_cols)


# ============================================================
# 4. TRAIN-TEST SPLIT
# ============================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)


print("\nTraining samples:", X_train.shape[0])
print("Testing samples:", X_test.shape[0])


# ============================================================
# 5. PREPROCESS CATEGORICAL FEATURES
# ============================================================

preprocessor = ColumnTransformer(
    transformers=[
        (
            "categorical",
            OneHotEncoder(
                handle_unknown="ignore",
                sparse_output=False
            ),
            categorical_cols
        ),
        (
            "numerical",
            "passthrough",
            numerical_cols
        )
    ]
)


X_train_processed = preprocessor.fit_transform(
    X_train
)

X_test_processed = preprocessor.transform(
    X_test
)


print("\nProcessed training shape:",
      X_train_processed.shape)

print("Processed testing shape:",
      X_test_processed.shape)


# ============================================================
# 6. TRAIN REGRESSION MODEL
# ============================================================

water_model = GradientBoostingRegressor(
    n_estimators=200,
    learning_rate=0.1,
    max_depth=3,
    random_state=42
)


water_model.fit(
    X_train_processed,
    y_train
)


print("\nWater requirement model trained successfully.")


# ============================================================
# 7. PREDICT WATER REQUIREMENT
# ============================================================

predictions = water_model.predict(
    X_test_processed
)


# ============================================================
# 8. MODEL EVALUATION
# ============================================================

mae = mean_absolute_error(
    y_test,
    predictions
)

mse = mean_squared_error(
    y_test,
    predictions
)

rmse = mse ** 0.5

r2 = r2_score(
    y_test,
    predictions
)


print("\n======================================")
print("WATER REQUIREMENT MODEL EVALUATION")
print("======================================")

print(
    "Mean Absolute Error (MAE):",
    round(mae, 2)
)

print(
    "Root Mean Squared Error (RMSE):",
    round(rmse, 2)
)

print(
    "R² Score:",
    round(r2, 4)
)


# ============================================================
# 9. TEST ONE SAMPLE
# ============================================================

sample = X.iloc[[0]]

sample_processed = preprocessor.transform(
    sample
)

predicted_water = water_model.predict(
    sample_processed
)[0]


print("\n======================================")
print("WATER REQUIREMENT PREDICTION")
print("======================================")

print(
    "Predicted Water Requirement:",
    round(predicted_water, 2),
    "mm"
)

print(
    "Actual Water Requirement:",
    y.iloc[0],
    "mm"
)