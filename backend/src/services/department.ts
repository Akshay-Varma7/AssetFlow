//balance btw writing 40 and new learning 60
// import type Department = require("../generated/prisma/browser");-browser?
// import type browser = require("../generated/prisma/browser");
import { Prisma } from "../config/prisma.js";
import type { Department as DepartmentT } from "../generated/prisma/client.js";

interface deptDetails {
    department_name: string;
    headId: number;
    parent_deptId: number;
}
export const Department = {

    //func contract-return and input
    getDeptS : async () : Promise<DepartmentT[]> =>{//empty [] acceptable
        const result = await  Prisma.department.findMany({// or findMany()
            include: {
                head: true
            },
        })
        return result;
    },
    createDeptS : async (details: deptDetails) : Promise<DepartmentT | null> =>{
        const result = await  Prisma.department.create({
            data: {
                department_name: details.department_name,
                head: {
                    connect: {//Find the User (or any) whose unique field id equals this value
                        id: details.headId
                    }
                },//not req.user.userId
                parent_department: {
                    connect: {
                        id: details.parent_deptId
                    }
                }
            },
        })
        return result;
    },
    renameDeptS : async (deptId:number,newDeptName:string) : Promise<DepartmentT | null> =>{
        const result = await  Prisma.department.update({
            where: {
                id: deptId
            },
            data: {
                department_name: newDeptName
            },
        })
        return result;
    },
    deleteDeptS : async (Id:number) : Promise<DepartmentT | null> =>{
        const result = await Prisma.department.delete({
            where: {
                id: Id
            },
        })
        return result;
    },
}