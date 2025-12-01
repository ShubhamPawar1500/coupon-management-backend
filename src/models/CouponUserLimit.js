import mongoose from "mongoose";

const couponUserLimitSchema = mongoose.Schema({
    coupon_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "coupons",
        required: true
    },
    user_id:{
        type: String,
        required: true
    },
    used_count:{
        type: Number,
        default: 0
    }
})

const couponUserLimit = mongoose.model("couponUserLimit", couponUserLimitSchema);

export default couponUserLimit;