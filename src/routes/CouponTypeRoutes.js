import express from "express";
import { createCouponType, deleteCouponTypeById, getAllCouponType, getCouponTypeById, updateCouponTypeById } from "../controller/CouponTypeController.js";

const router = express.Router();

router.post("/", createCouponType);
router.get("/", getAllCouponType);
router.get("/:id", getCouponTypeById);
router.put("/:id", updateCouponTypeById);
router.delete("/:id", deleteCouponTypeById);

export default router;