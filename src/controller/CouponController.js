import coupon from "../models/Coupons.js";
import couponType from "../models/CouponType.js";
import couponUserLimit from "../models/CouponUserLimit.js";
import { apply, calculateDiscount } from "../service/EvaluatorService.js";

export async function createCoupon(req, res) {
    try {
        const { type, details, code, start_date, end_date, isActive, usage_limit, per_user_limit } = req.body;

        const type_id = await couponType.findOne({ coupon_name: type });
        if (!type_id) {
            return res.status(400).json({ message: "Invalid Coupon Type" });
        }

        const cou = await coupon.create({
            coupon_type: type_id._id,
            code,
            start_date: start_date ? new Date(start_date) : null,
            end_date: end_date ? new Date(end_date) : null,
            isActive,
            usage_limit,
            per_user_limit,
            rule: details
        })

        res.status(201).json(cou);
    } catch (error) {
        console.error("Error in create coupon controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getAllCoupon(req, res) {
    try {
        const result = await coupon.find().populate("coupon_type", "coupon_name");
        res.status(200).json(result);
    } catch (error) {
        console.error("Error in get All coupon:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getCouponById(req, res) {
    try {
        const { id } = req.params;

        const cou = await coupon.findOne({ _id: id }).populate("coupon_type", "coupon_name");
        if (!cou) {
            return res.status(404).json({ message: "coupon does not exists" });
        }

        res.status(200).json(cou);
    } catch (error) {
        console.error("Error in get coupon by id:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function updateCouponById(req, res) {
    try {
        const { id } = req.params;
        const { details, start_date, end_date, isActive, usage_limit, per_user_limit } = req.body;

        const data = await coupon.updateOne({ _id: id }, {
            $set: {
                start_date: start_date ? new Date(start_date) : null,
                end_date: end_date ? new Date(end_date) : null,
                isActive,
                usage_limit,
                per_user_limit,
                rule: details
            }
        });

        if (data.modifiedCount == 0) {
            return res.status(404).json({ message: "nothing updated or coupon does not exists" });
        }

        const cou = await coupon.findOne({ _id: id });

        res.status(200).json(cou);
    } catch (error) {
        console.error("Error in update coupon controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function deleteCouponById(req, res) {
    try {
        const { id } = req.params;

        const data = await coupon.deleteOne({ _id: id });

        if (data.deletedCount == 1) {
            return res.status(200).json({ success: "Coupon Deleted Successfully" });
        }

        res.status(404).json({ message: "Coupon does not exists" });
    } catch (error) {
        console.error("Error in delete coupon controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getApplicableCoupons(req, res) {
    try {
        const { cart } = req.body;
        const today = new Date();
        const coupons = await coupon.find({
            isActive: true,
            $or: [
                {
                    start_date: { $lte: today },
                    end_date: { $gte: today }
                },
                {
                    start_date: null,
                    end_date: null
                }
            ]
        }).populate("coupon_type", "coupon_name");
        const result = [];

        for (let c of coupons) {
            const discount = calculateDiscount(c, cart);
            if (discount > 0 && c.usage_limit > 0) {
                result.push({ coupon_id: c._id, type: c.coupon_type.coupon_name, discount })
            }
        }

        res.status(200).json({ applicable_coupons: result });

    } catch (error) {
        console.error("Error in applicable coupon controller:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function applyCoupon(req, res) {
    try {
        const { code } = req.params;
        const { cart, userid } = req.body;
        if(!userid) res.status(400).json({ message: "userid is required"});

        const today = new Date();

        const cou = await coupon.findOne({
            code,
            isActive: true,
            usage_limit: { $gt: 0},
            $or: [
                {
                    start_date: { $lte: today },
                    end_date: { $gte: today }
                },
                {
                    start_date: null,
                    end_date: null
                }
            ]
        }).populate("coupon_type", "coupon_name");

        if (!cou) {
            return res.status(400).json({ message: "Invalid coupon" });
        }

        const limit = await couponUserLimit.findOne(
            {coupon_id: cou._id, user_id: userid}
        );

        if(limit && limit.used_count >= cou.per_user_limit){
            return res.status(403).json({ message: "Your Limit to use this coupon has exceeded"});
        }

        const updatedCart = apply(cou, cart);

        if(updatedCart.discount_applied <= 0){
            return res.status(400).json({ message: "Coupon not applicable"});
        }

        await couponUserLimit.updateOne(
            { coupon_id: cou._id, user_id: userid},
            { $inc: { used_count: 1} },
            { upsert: true }
        )

        await coupon.updateOne(
            { code },
            { $inc: { usage_limit: -1} }
        )

        const total_price = updatedCart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

        res.status(200).json({ ...updatedCart, total_price, final_price: (total_price - updatedCart.discount_applied) });
    } catch (error) {
        console.error("Error in apply coupon controller", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
}