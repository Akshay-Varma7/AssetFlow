import { Prisma } from "../config/prisma.js";
export const Department = {
    getDeptS: async () => {
        const result = await Prisma.department.findMany({
            include: {
                head: true
            },
        });
        return result;
    },
    createDeptS: async (details) => {
        const result = await Prisma.department.create({
            data: {
                department_name: details.department_name,
                head: {
                    connect: {
                        id: details.headId
                    }
                },
                parent_department: {
                    connect: {
                        id: details.parent_deptId
                    }
                }
            },
        });
        return result;
    },
    renameDeptS: async (deptId, newDeptName) => {
        const result = await Prisma.department.update({
            where: {
                id: deptId
            },
            data: {
                department_name: newDeptName
            },
        });
        return result;
    },
    deleteDeptS: async (Id) => {
        const result = await Prisma.department.delete({
            where: {
                id: Id
            },
        });
        return result;
    },
};
//# sourceMappingURL=department.js.map