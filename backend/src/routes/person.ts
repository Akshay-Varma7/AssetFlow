import express from "express";
import { getPersonC , updatePersonC , signup , signin } from "../controllers/index.js";
import { authMW , accessMW } from "../middlewares/index.js";

const router = express.Router();
//if /signup dne then til before it hit 
router.post("/signup",signup);

router.get("/signin",signin);

router.use(authMW);

router.get("/",accessMW('Admin','Asset_Manager'),getPersonC);//for ASSET_MANAGER to allocate or transfer

router.use(accessMW('Admin'));

router.put("/",updatePersonC);

export default router;