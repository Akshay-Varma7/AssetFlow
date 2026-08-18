import { asyncHandler } from "../helper/asyncHandler.js";
import { Department } from "../services/index.js";
import { ApiError } from "../helper/ApiError.js";
export const getDeptC = asyncHandler(async (req, res) => {
    const departments = await Department.getDeptS();
    res.status(200).json(departments);
});
export const createDeptC = asyncHandler(async (req, res) => {
    const details = req.body;
    const department = await Department.createDeptS(details);
    res.status(200).json({ message: "successfully added department", department });
});
export const renameDeptC = asyncHandler(async (req, res) => {
    const deptId = Number(req.params.id);
    const { newDeptName } = req.body;
    if (Number.isNaN(deptId)) {
        throw new ApiError(400, "Invalid department ID");
    }
    const result = await Department.renameDeptS(deptId, newDeptName);
    res.status(200).json({ message: "successfully renamed department", result });
});
export const deleteDeptC = asyncHandler(async (req, res) => {
    const deptId = Number(req.params.id);
    if (Number.isNaN(deptId)) {
        throw new ApiError(400, "Invalid department ID");
    }
    const result = await Department.deleteDeptS(deptId);
    res.status(200).json({ message: "successfully deleted department", result });
});
//# sourceMappingURL=department.js.map