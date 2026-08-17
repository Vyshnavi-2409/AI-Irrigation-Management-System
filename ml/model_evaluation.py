from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

from sklearn.model_selection import cross_val_score

from model_training import (
    gradient_boosting
)

from data_preprocessing import (
    X_train_processed,
    X_test_processed,
    y_train,
    y_test,
    label_encoder
)


# ============================================================
# GRADIENT BOOSTING EVALUATION
# ============================================================

print("\n======================================")
print("FINAL MODEL EVALUATION")
print("======================================")

# Predictions on unseen test data
predictions = gradient_boosting.predict(
    X_test_processed
)


# ============================================================
# ACCURACY
# ============================================================

accuracy = accuracy_score(
    y_test,
    predictions
)

print(
    "\nTest Accuracy:",
    round(accuracy * 100, 2),
    "%"
)


# ============================================================
# CLASSIFICATION REPORT
# ============================================================

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        predictions,
        target_names=label_encoder.classes_
    )
)


# ============================================================
# CONFUSION MATRIX
# ============================================================

print("\nConfusion Matrix:")

cm = confusion_matrix(
    y_test,
    predictions
)

print(cm)


# ============================================================
# 5-FOLD CROSS VALIDATION
# ============================================================

print("\n======================================")
print("5-FOLD CROSS-VALIDATION")
print("======================================")

cv_scores = cross_val_score(
    gradient_boosting,
    X_train_processed,
    y_train,
    cv=5,
    scoring="accuracy"
)

print("Cross-validation scores:")

for i, score in enumerate(cv_scores, start=1):
    print(
        f"Fold {i}: {score * 100:.2f}%"
    )


print(
    "\nMean Cross-Validation Accuracy:",
    round(cv_scores.mean() * 100, 2),
    "%"
)

print(
    "Standard Deviation:",
    round(cv_scores.std() * 100, 2),
    "%"
)


# ============================================================
# FINAL RESULT
# ============================================================

print("\n======================================")
print("FINAL MODEL RESULT")
print("======================================")

print("Selected Model: Gradient Boosting")

print(
    "Test Accuracy:",
    round(accuracy * 100, 2),
    "%"
)

print(
    "Mean CV Accuracy:",
    round(cv_scores.mean() * 100, 2),
    "%"
)