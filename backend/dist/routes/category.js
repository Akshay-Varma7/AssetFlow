import express from "express";
import { getCategoryC, createCategoryC, deleteCategoryC } from "../controllers/index.js";
import { authMW, accessMW } from "../middlewares/index.js";
const router = express.Router();
router.use(authMW);
router.use(accessMW('Admin'));
router.get("/", getCategoryC);
router.post("/", createCategoryC);
router.delete("/", deleteCategoryC);
export default router;
//# sourceMappingURL=category.js.map