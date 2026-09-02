const express = require("express");
const mongoose = require("mongoose");
const Notification = require("../models/Notification");
const Field = require("../models/Field");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// ============================================================
// GET ALL NOTIFICATIONS FOR LOGGED-IN USER
// ============================================================

router.get("/", authMiddleware, async (req, res) => {

  try {

    const notifications = await Notification.find({
      user: req.user.id,
    })
      .sort({
        createdAt: -1,
      })
      .limit(100);

    res.status(200).json({

      success: true,

      data: notifications,

    });

  } catch (error) {

    console.error(
      "❌ Get notifications error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to fetch notifications",

    });

  }

});


// ============================================================
// GET UNREAD NOTIFICATION COUNT
// ============================================================

router.get("/unread-count", authMiddleware, async (req, res) => {

  try {

    const count =
      await Notification.countDocuments({

        user: req.user.id,

        isRead: false,

      });


    res.status(200).json({

      success: true,

      count: count,

    });

  } catch (error) {

    console.error(
      "❌ Unread count error:",
      error
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to get unread notification count",

    });

  }

});


// ============================================================
// MARK ONE NOTIFICATION AS READ
// ============================================================

router.patch(
  "/:id/read",
  authMiddleware,
  async (req, res) => {

    try {

      if (
        !mongoose.Types.ObjectId.isValid(
          req.params.id
        )
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid notification ID",

        });

      }


      const notification =
        await Notification.findOneAndUpdate(

          {
            _id: req.params.id,

            user: req.user.id,
          },

          {
            $set: {
              isRead: true,
            },
          },

          {
            new: true,
          }

        );


      if (!notification) {

        return res.status(404).json({

          success: false,

          message:
            "Notification not found",

        });

      }


      res.status(200).json({

        success: true,

        message:
          "Notification marked as read",

        data:
          notification,

      });

    } catch (error) {

      console.error(
        "❌ Mark notification read error:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Failed to mark notification as read",

      });

    }

  }
);


// ============================================================
// MARK ALL NOTIFICATIONS AS READ
// ============================================================

router.patch(
  "/read-all",
  authMiddleware,
  async (req, res) => {

    try {

      await Notification.updateMany(

        {
          user: req.user.id,

          isRead: false,
        },

        {
          $set: {
            isRead: true,
          },
        }

      );


      res.status(200).json({

        success: true,

        message:
          "All notifications marked as read",

      });

    } catch (error) {

      console.error(
        "❌ Mark all notifications read error:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Failed to mark all notifications as read",

      });

    }

  }
);


// ============================================================
// INTERNAL API
// CREATE NOTIFICATION FROM FARM ID
// ============================================================
//
// This endpoint will be used by our backend / FastAPI.
//
// IMPORTANT:
// We do NOT accept user or location from the client.
// We find the Field using farmId and automatically get:
//
// user
// fieldName
// village
// district
// state
// country
//
// This prevents notifications from being assigned to
// the wrong farm.
// ============================================================

router.post(
  "/internal/create",
  async (req, res) => {

    try {

      const internalKey =
        req.headers["x-internal-key"];

      if (
        !process.env.INTERNAL_API_KEY ||
        internalKey !==
          process.env.INTERNAL_API_KEY
      ) {

        return res.status(401).json({

          success: false,

          message:
            "Unauthorized internal request",

        });

      }


      const {
        farmId,
        title,
        message,
        severity,
        alertType,
        soilMoisture,
        temperature,
        humidity,
        rainfall,
        waterTankLevel,
      } = req.body;


      // ======================================================
      // VALIDATION
      // ======================================================

      if (!farmId) {

        return res.status(400).json({

          success: false,

          message:
            "farmId is required",

        });

      }


      if (!title) {

        return res.status(400).json({

          success: false,

          message:
            "title is required",

        });

      }


      if (!message) {

        return res.status(400).json({

          success: false,

          message:
            "message is required",

        });

      }


      if (!alertType) {

        return res.status(400).json({

          success: false,

          message:
            "alertType is required",

        });

      }


      // ======================================================
      // VALIDATE FIELD ID
      // ======================================================

      if (
        !mongoose.Types.ObjectId.isValid(
          farmId
        )
      ) {

        return res.status(400).json({

          success: false,

          message:
            "Invalid farmId",

        });

      }


      // ======================================================
      // FIND THE ACTUAL FIELD
      // ======================================================

      const field =
        await Field.findById(
          farmId
        );


      if (!field) {

        return res.status(404).json({

          success: false,

          message:
            "Field not found",

        });

      }


      // ======================================================
      // BUILD LOCATION FROM FIELD
      // ======================================================

      const location = [

        field.village,

        field.district,

        field.state,

        field.country,

      ]
        .filter(Boolean)
        .join(", ");


      // ======================================================
      // CREATE NOTIFICATION
      // ======================================================

      const notification =
        await Notification.create({

          user:
            field.user,

          farmId:
            field._id,

          farmName:
            field.fieldName,

          location:
            location ||
            "Location unavailable",

          title:
            title,

          message:
            message,

          severity:
            severity ||
            "medium",

          alertType:
            alertType,

          isRead:
            false,

          soilMoisture:
            soilMoisture !== undefined
              ? Number(soilMoisture)
              : null,

          temperature:
            temperature !== undefined
              ? Number(temperature)
              : null,

          humidity:
            humidity !== undefined
              ? Number(humidity)
              : null,

          rainfall:
            rainfall !== undefined
              ? Number(rainfall)
              : null,

          waterTankLevel:
            waterTankLevel !== undefined
              ? Number(waterTankLevel)
              : null,

        });


      // ======================================================
      // RESPONSE
      // ======================================================

      console.log(
        "✅ Notification saved:",
        notification._id.toString()
      );

      console.log(
        "🌾 Farm:",
        field.fieldName
      );

      console.log(
        "📍 Location:",
        location
      );


      res.status(201).json({

        success: true,

        message:
          "Notification created successfully",

        data:
          notification,

      });

    } catch (error) {

      console.error(
        "❌ Internal notification creation error:",
        error
      );

      res.status(500).json({

        success: false,

        message:
          "Failed to create notification",

        error:
          error.message,

      });

    }

  }
);
module.exports = router;