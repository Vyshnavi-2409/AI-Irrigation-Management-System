from sklearn.ensemble import (
    RandomForestClassifier,
    GradientBoostingClassifier
)

from xgboost import XGBClassifier

from sklearn.metrics import (
    accuracy_score,
    classification_report
)

from data_preprocessing import (
    X_train_processed,
    X_test_processed,
    y_train,
    y_test,
    label_encoder
)


# ============================================================
# 1. RANDOM FOREST
# ============================================================

print("\n==============================")
print("TRAINING RANDOM FOREST")
print("==============================")

random_forest = RandomForestClassifier(
    n_estimators=200,
    random_state=42,
    n_jobs=-1
)

random_forest.fit(
    X_train_processed,
    y_train
)

rf_predictions = random_forest.predict(
    X_test_processed
)

rf_accuracy = accuracy_score(
    y_test,
    rf_predictions
)

print(
    "Random Forest Accuracy:",
    round(rf_accuracy * 100, 2),
    "%"
)

print("\nRandom Forest Classification Report:")

print(
    classification_report(
        y_test,
        rf_predictions,
        target_names=label_encoder.classes_
    )
)


# ============================================================
# 2. GRADIENT BOOSTING
# ============================================================

print("\n==============================")
print("TRAINING GRADIENT BOOSTING")
print("==============================")

gradient_boosting = GradientBoostingClassifier(
    n_estimators=200,
    learning_rate=0.1,
    max_depth=3,
    random_state=42
)

gradient_boosting.fit(
    X_train_processed,
    y_train
)

gb_predictions = gradient_boosting.predict(
    X_test_processed
)

gb_accuracy = accuracy_score(
    y_test,
    gb_predictions
)

print(
    "Gradient Boosting Accuracy:",
    round(gb_accuracy * 100, 2),
    "%"
)

print("\nGradient Boosting Classification Report:")

print(
    classification_report(
        y_test,
        gb_predictions,
        target_names=label_encoder.classes_
    )
)


# ============================================================
# 3. XGBOOST
# ============================================================

print("\n==============================")
print("TRAINING XGBOOST")
print("==============================")

xgb_model = XGBClassifier(
    n_estimators=200,
    max_depth=6,
    learning_rate=0.1,
    subsample=0.8,
    colsample_bytree=0.8,
    objective="multi:softmax",
    num_class=3,
    eval_metric="mlogloss",
    random_state=42
)

xgb_model.fit(
    X_train_processed,
    y_train
)

xgb_predictions = xgb_model.predict(
    X_test_processed
)

xgb_accuracy = accuracy_score(
    y_test,
    xgb_predictions
)

print(
    "XGBoost Accuracy:",
    round(xgb_accuracy * 100, 2),
    "%"
)

print("\nXGBoost Classification Report:")

print(
    classification_report(
        y_test,
        xgb_predictions,
        target_names=label_encoder.classes_
    )
)


# ============================================================
# 4. MODEL COMPARISON
# ============================================================

print("\n======================================")
print("MODEL ACCURACY COMPARISON")
print("======================================")

model_accuracies = {
    "Random Forest": rf_accuracy,
    "Gradient Boosting": gb_accuracy,
    "XGBoost": xgb_accuracy
}

for model_name, accuracy in model_accuracies.items():

    print(
        f"{model_name}: "
        f"{accuracy * 100:.2f}%"
    )


# ============================================================
# 5. SELECT BEST MODEL
# ============================================================

best_model_name = max(
    model_accuracies,
    key=model_accuracies.get
)

best_accuracy = model_accuracies[
    best_model_name
]


print("\n======================================")
print("BEST MODEL")
print("======================================")

print(
    "Best Model:",
    best_model_name
)

print(
    "Best Accuracy:",
    round(best_accuracy * 100, 2),
    "%"
)


# ============================================================
# 6. SELECT FINAL MODEL
# ============================================================

if best_model_name == "Random Forest":

    final_model = random_forest

elif best_model_name == "Gradient Boosting":

    final_model = gradient_boosting

else:

    final_model = xgb_model


print("\nFinal model selected successfully.")

print(
    "Final Model:",
    best_model_name
)