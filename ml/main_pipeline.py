import subprocess
import sys


# ============================================================
# MAIN IRRIGATION MANAGEMENT PIPELINE
# ============================================================

steps = [
    ("Data Preprocessing", "data_preprocessing.py"),
    ("Model Training", "model_training.py"),
    ("Model Evaluation", "model_evaluation.py"),
    ("Irrigation Prediction", "irrigation_prediction.py"),
    ("Water Requirement Model", "water_requirement_model.py"),
    ("Water Requirement Calculation", "water_requirement.py"),
    ("Irrigation Schedule", "schedule_optimizer.py")
]


print("\n==============================================")
print("     AI-BASED IRRIGATION MANAGEMENT SYSTEM")
print("==============================================\n")


for step_name, file_name in steps:

    print("\n----------------------------------------------")
    print(f"[START] {step_name}")
    print("----------------------------------------------")

    result = subprocess.run(
        [sys.executable, file_name],
        capture_output=True,
        text=True
    )

    # Show program output
    if result.stdout:
        print(result.stdout)

    # Check for errors
    if result.returncode != 0:

        print("\n==============================================")
        print("PIPELINE ERROR")
        print("==============================================")

        print(f"Step failed: {step_name}")
        print(f"File: {file_name}")

        if result.stderr:
            print("\nError details:")
            print(result.stderr)

        sys.exit(1)

    print(f"[COMPLETED] {step_name}")


print("\n==============================================")
print("     COMPLETE IRRIGATION PIPELINE FINISHED")
print("==============================================")

print("\nAll major irrigation management steps completed successfully.")