const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    // =========================================================
    // USER
    // =========================================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // =========================================================
    // FIELD
    // =========================================================

    farmId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Field",
      required: true,
      index: true,
    },

    farmName: {
      type: String,
      required: true,
      trim: true,
    },

    // =========================================================
    // LOCATION
    // =========================================================

    location: {
      type: String,
      required: true,
      trim: true,
    },

    // =========================================================
    // NOTIFICATION
    // =========================================================

    title: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    severity: {
      type: String,
      enum: [
        "low",
        "medium",
        "high",
      ],
      default: "medium",
    },

    alertType: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    // =========================================================
    // READ STATUS
    // =========================================================

    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },

    // =========================================================
    // OPTIONAL SENSOR VALUES
    // =========================================================

    soilMoisture: {
      type: Number,
      default: null,
    },

    temperature: {
      type: Number,
      default: null,
    },

    humidity: {
      type: Number,
      default: null,
    },

    rainfall: {
      type: Number,
      default: null,
    },

    waterTankLevel: {
      type: Number,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);


// ============================================================
// LATEST NOTIFICATIONS FIRST
// ============================================================

notificationSchema.index({
  user: 1,
  createdAt: -1,
});


// ============================================================
// FIELD + ALERT TYPE
// ============================================================

notificationSchema.index({
  farmId: 1,
  alertType: 1,
  createdAt: -1,
});


module.exports = mongoose.model(
  "Notification",
  notificationSchema
);