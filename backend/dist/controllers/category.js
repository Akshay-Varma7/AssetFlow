import { asyncHandler } from "../helper/asyncHandler.js";
import { Category } from "../services/index.js";
import { ApiError } from "../helper/ApiError.js";
export const getCategoryC = asyncHandler(async (req, res) => {
    const categories = await Category.getCategoryS();
    res.status(200).json(categories);
});
export const createCategoryC = asyncHandler(async (req, res) => {
    const details = req.body;
    const category = await Category.createCategoryS(details.name);
    res.status(200).json({ message: "successfully added category", category });
});
export const deleteCategoryC = asyncHandler(async (req, res) => {
    const categoryId = Number(req.params.id);
    if (Number.isNaN(categoryId)) {
        throw new ApiError(400, "Invalid category ID");
    }
    const result = await Category.deleteCategoryS(categoryId);
    res.status(200).json({ message: "successfully deleted category", result });
});
//# sourceMappingURL=category.js.map