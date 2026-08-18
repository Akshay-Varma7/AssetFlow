import { Prisma } from "../config/prisma.js";
export const User = {
    signupS: async (username, hashPswd, email) => {
        const result = await Prisma.user.create({
            data: {
                username: username,
                email: email,
                password: hashPswd
            }
        });
        return result;
    },
    existS: async (username) => {
        const result = Prisma.user.findUnique({
            where: {
                username
            }
        });
        return result;
    }
};
//# sourceMappingURL=user.js.map