import pandas as pd
from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import OneHotEncoder


# =========================
# Load Dataset
# =========================

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR.parent / "data" / "irrigation_master_dataset.csv"

df = pd.read_csv(DATA_PATH)

print("Dataset shape:", df.shape)

print("\nColumns:")
print(df.columns.tolist())

print("\nFirst 5 rows:")
print(df.head())


# =========================
# Data Cleaning
# =========================

print("\nMissing values:")
print(df.isnull().sum())

df = df.drop_duplicates()

print("\nDataset shape after removing duplicates:")
print(df.shape)


# =========================
# Separate Features and Target
# =========================

X = df.drop(
    ["irrigation_need", "water_required_mm"],
    axis=1
)

y = df["irrigation_need"]


# =========================
# Encode Target
# =========================

label_encoder = LabelEncoder()

y_encoded = label_encoder.fit_transform(y)

print("\nTarget classes:")
print(label_encoder.classes_)


# =========================
# Train-Test Split
# =========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y_encoded,
    test_size=0.20,
    random_state=42,
    stratify=y_encoded
)


# =========================
# Identify Columns
# =========================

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


# =========================
# Preprocessing
# =========================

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


# =========================
# Fit Preprocessor
# =========================

X_train_processed = preprocessor.fit_transform(
    X_train
)

X_test_processed = preprocessor.transform(
    X_test
)


# =========================
# Display Shapes
# =========================

print("\nOriginal training shape:", X_train.shape)

print(
    "Processed training shape:",
    X_train_processed.shape
)

print("\nOriginal testing shape:", X_test.shape)

print(
    "Processed testing shape:",
    X_test_processed.shape
)