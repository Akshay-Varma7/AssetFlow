import type { Request , Response } from "express";
import { db } from "../prisma/db.js";

import express from "express";
import { accessMW, authMW } from "../middlewares";



const router = express.Router();//infer

router.use(authMW);
router.use(accessMW);


export default router;