import { Prisma } from "../config/prisma.js";
export const Category = {
    getCategoryS: async () => {
        const result = await Prisma.category.findMany({});
        return result;
    },
    createCategoryS: async (category_name) => {
        const result = await Prisma.category.create({
            data: {
                name: category_name
            },
        });
        return result;
    },
    deleteCategoryS: async (Id) => {
        const result = await Prisma.category.delete({
            where: {
                id: Id
            },
        });
        return result;
    },
};
//# sourceMappingURL=category.js.map