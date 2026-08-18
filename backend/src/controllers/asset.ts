//dont solve with any + treat redlines while developing only +b be careful while copy pasting
import { asyncHandler } from "../helper/asyncHandler.js";
import { Asset } from "../services/index.js";

export const getAssetC = asyncHandler(async (req,res)=>{
    const assets = await Asset.getAssetS();

    res.status(200).json(assets);

});

export const createAssetC = asyncHandler(async (req,res)=>{
    const details = req.body;//-{ name,categoryId  }

    const asset = await Asset.createAssetS(details.name);

    res.status(200).json({message: "successfully added asset",asset});

});

// export const deleteCategoryC = asyncHandler(async (req,res)=>{//
//     const deptId = req.params.id;//from query 

//     const result = await Category.deleteCategoryS(deptId);

//     res.status(200).json({message: "successfully deleted category",result});

// }) 