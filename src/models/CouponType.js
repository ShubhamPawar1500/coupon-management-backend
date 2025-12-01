import mongoose from "mongoose";

const couponTypeSchema = mongoose.Schema({
    coupon_name:{
        type: String,
        required: true,
        unique: true
    },
    description:{
        type: String,
        default: ""
    }
}, { timestamps: true})

const couponType = mongoose.model("coupontype",couponTypeSchema);

export default couponType;