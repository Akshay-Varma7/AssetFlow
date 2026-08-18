import { Prisma } from "../config/prisma.js";
export const Person = {
    getPersonS: async () => {
        const result = await Prisma.user.findMany({});
        return result;
    },
    updatePersonS: async (personId, newRole) => {
        const result = await Prisma.user.update({
            where: {
                id: personId
            },
            data: {
                roles: {
                    push: newRole
                }
            },
        });
        return result;
    },
};
//# sourceMappingURL=person.js.map