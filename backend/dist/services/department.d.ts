import type { Department as DepartmentT } from "../generated/prisma/client.js";
interface deptDetails {
    department_name: string;
    headId: number;
    parent_deptId: number;
}
export declare const Department: {
    getDeptS: () => Promise<DepartmentT[]>;
    createDeptS: (details: deptDetails) => Promise<DepartmentT | null>;
    renameDeptS: (deptId: number, newDeptName: string) => Promise<DepartmentT | null>;
    deleteDeptS: (Id: number) => Promise<DepartmentT | null>;
};
export {};
//# sourceMappingURL=department.d.ts.map