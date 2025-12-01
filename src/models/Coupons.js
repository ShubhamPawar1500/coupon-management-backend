import mongoose from "mongoose";

const couponSchema = mongoose.Schema({
    code:{
        type: String,
        required: true,
        unique: true
    },
    coupon_type:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "coupontype",
        required: true
    },
    start_date:{
        type: Date,
        default: null
    },
    end_date:{
        type: Date,
        default: null
    },
    isActive:{
        type: Boolean,
        default: true
    },
    usage_limit:{
        type: Number,
        default: 1
    },
    per_user_limit:{
        type: Number,
        default: 1
    },
    rule:{
        type: mongoose.Schema.Types.Mixed,
        required: true
    }
}, { timestamps: true})

const coupon = mongoose.model("coupons", couponSchema);

export default coupon;