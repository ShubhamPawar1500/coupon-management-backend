import express from "express";
import { createCoupon, deleteCouponById, getAllCoupon, getCouponById, updateCouponById } from "../controller/CouponController.js";

const router = express.Router();

router.post("/", createCoupon);
router.get("/", getAllCoupon);
router.get("/:id", getCouponById);
router.put("/:id", updateCouponById);
router.delete("/:id", deleteCouponById);

export default router;