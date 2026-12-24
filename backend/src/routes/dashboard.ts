import type { Request , Response } from "express";
import { db } from "../prisma/db.js";

import express from "express";
import { accessMW, authMW } from "../middlewares";

const summary = async (req: Request,res: Response)=>{
    //pattern 1 of api chaining
    const bookings = await db.orm.public.Booking.where({ userId: req.user?.userId }).count();//infer
    //pattern 2 - where or count()
    const availableAssets = await db.orm.public.Asset.count({//back relation
        where: {
            allocations: {
                none: {//can add userId->some or every/none for many
                    //for one -> is or isNot
                    return_date: null
                }
            }
        }
    });
    const allocatedAssets = await db.orm.public.Asset.count({
        where: {
            allocations: {
                some: {//one
                    return_date: null
                }
            }
        }
    });
    res.status(200).json({
        bookings,
        availableAssets,
        allocatedAssets
    });
}

const router = express.Router();//infer

router.use(authMW);
router.use(accessMW);

router.get("/summary",summary);

export default router;