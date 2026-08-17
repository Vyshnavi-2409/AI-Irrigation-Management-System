const mongoose = require("mongoose");

const fieldSchema = new mongoose.Schema(
{
    fieldName:{
        type:String,
        required:true,
    },

    cropType:{
        type:String,
        required:true,
    },

    soilType:{
        type:String,
        required:true,
    },

    area:{
        type:Number,
        required:true,
    },

    country:{
        type:String,
        required:true,
    },

    state:{
        type:String,
        required:true,
    },

    district:{
        type:String,
        required:true,
    },

    village:{
        type:String,
        required:true,
    },

    latitude:{
        type:Number,
        required:true,
    },

    longitude:{
        type:Number,
        required:true,
    },

    sensorId:{
        type: String,
        required:true,
        unique: true,
        trim: true,
    },
    

    image:{
        type:String,
        default:"",
    },

    weather:{
        type:Object,
        default:{},
    },

    aiRecommendation:{
        type:String,
        default:"",
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    }

},
{
    timestamps:true,
}
);

module.exports = mongoose.model("Field", fieldSchema);