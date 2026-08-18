import express from "express";
import { getAssetC, createAssetC } from "../controllers/index.js";
import { authMW , accessMW } from "../middlewares/index.js";

const router = express.Router();

router.use(authMW);
router.use(accessMW('Admin','Asset_Manager'));

router.get("/",getAssetC);

router.post("/",createAssetC);

export default router;

//request handler-mw and controllers = RequestHandler
//error handler = ErrorRequestHandler