import type { Category as CategoryT } from "../generated/prisma/client.js";
export declare const Category: {
    getCategoryS: () => Promise<CategoryT[]>;
    createCategoryS: (category_name: string) => Promise<CategoryT | null>;
    deleteCategoryS: (Id: number) => Promise<CategoryT | null>;
};
//# sourceMappingURL=category.d.ts.map