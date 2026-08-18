export declare const User: {
    signupS: (username: string, hashPswd: string, email: string) => Promise<{
        id: number;
        username: string;
        email: string;
        password: string;
        roles: import("../generated/prisma/enums.js").Role[];
        deptId: number | null;
    }>;
    existS: (username: string) => Promise<{
        id: number;
        username: string;
        email: string;
        password: string;
        roles: import("../generated/prisma/enums.js").Role[];
        deptId: number | null;
    } | null>;
};
//# sourceMappingURL=user.d.ts.map