//screen 3
import { asyncHandler } from "../helper/asyncHandler.js";
import { Department } from "../services/index.js";
import { ApiError } from "../helper/ApiError.js";   

export const getDeptC = asyncHandler(async (req,res)=>{
    const departments = await Department.getDeptS();//future: related to one org

    res.status(200).json(departments);

});

export const createDeptC = asyncHandler(async (req,res)=>{
    const details = req.body;//3-{ department_name ,headId ,parent_deptId }

    const department = await Department.createDeptS(details);

    res.status(200).json({message: "successfully added department",department});

});

export const renameDeptC = asyncHandler(async (req,res)=>{
    const deptId = Number(req.params.id);//from query 
    const { newDeptName } = req.body;//not string or any

    if (Number.isNaN(deptId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    const result = await Department.renameDeptS(deptId,newDeptName);

    res.status(200).json({message: "successfully renamed department",result});

}) 

export const deleteDeptC = asyncHandler(async (req,res)=>{//req.params def string or string[] or unknown
    const deptId = Number(req.params.id);//from query 

    if (Number.isNaN(deptId)) {
        throw new ApiError(400, "Invalid department ID");
    }

    const result = await Department.deleteDeptS(deptId);

    res.status(200).json({message: "successfully deleted department",result});

}) 
