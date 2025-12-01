import express from "express";
import cors from "cors";

import { ENV } from "./lib/Env.js";
import { connectDB } from "./lib/db.js";
import CouponTypeRouter from "./routes/CouponTypeRoutes.js";
import CouponRouter from "./routes/CouponRouter.js";
import { applyCoupon, getApplicableCoupons } from "./controller/CouponController.js";

const app = express();
const PORT = ENV.PORT || 3000;

app.use(express.json());
app.use(cors())
connectDB();

app.use("/apiv1/coupons", CouponRouter);
app.use("/apiv1/coupon-type", CouponTypeRouter);

app.post("/apiv1/applicable-coupons", getApplicableCoupons);
app.post("/apiv1/apply-coupon/:code", applyCoupon);

app.get("/health", (req, res) =>{
    res.status(200).json({ success: "Service is up and running"});
})

app.listen(PORT, () =>{
    console.log("Service is Running on Port:",PORT);
})