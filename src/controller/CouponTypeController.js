import couponType from "../models/CouponType.js";

export async function createCouponType(req, res) {
    try {
        const { coupon_name, description } = req.body;

        if(!coupon_name){
            return res.status(404).json({ message: "coupon type required"});
        }

        const coupon = await couponType.create({
            coupon_name,
            description
        })

        res.status(201).json(coupon);
    } catch (error) {
        console.error("Error in createCouponType controller:", error.message);
        return res.status(500).json({ message: "Internal Server Error", err: error.message});
    }
}

export async function getAllCouponType(req, res) {
    try {
        const result = await couponType.find();
        res.status(200).json(result);
    } catch (error) {
        console.error("Error in getAllCouponType controller:", error.message);
        res.status(500).json({ message: "Internal Server Error:", err: error.message});
    }
}

export async function getCouponTypeById(req, res) {
    try {
        const { id } = req.params;
        const type = await couponType.findOne({ _id: id});

        if(!type){
            return res.status(404).json({ message: "Coupon does not exists"});
        }

        res.status(200).json(type);
    } catch (error) {
        console.error("Error in getCouponTypeById controller:", error.message);
        res.status(500).json({ message: "Internal Server Error:", err: error.message});
    }
}

export async function updateCouponTypeById(req, res) {
    try {
        const { id } = req.params;
        const { coupon_name, description } = req.body;
        const data = await couponType.updateOne({ _id: id}, { $set: {coupon_name, description}});

        if(data.modifiedCount == 0){
            return res.status(404).json({ message: "Coupon does not exists"});
        }

        const type = await couponType.findOne({ _id: id});

        res.status(200).json(type);

    } catch (error) {
        console.error("Error in update coupon type controller:", error.message);
        res.status(500).json({ message: "Internal Server Error", err: error.message});
    }
}

export async function deleteCouponTypeById(req, res) {
    try {
        const { id } = req.params;

        const data = await couponType.deleteOne({ _id: id});

        if(data.deletedCount == 1){
            return res.status(200).json({ success: "Coupon type Deleted Successfully"});
        }
        
        res.status(404).json({ message: "Coupon type Does not Exists"});
    } catch (error) {
        console.error("Error in delete coupon type controller:", error.message);
        res.status(500).json({ message: "Internal Server Error"});
    }
}