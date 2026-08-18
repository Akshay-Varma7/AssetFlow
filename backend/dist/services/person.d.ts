import type { User } from "../generated/prisma/client.js";
import type { Role } from "../types/role.js";
export declare const Person: {
    getPersonS: () => Promise<User[]>;
    updatePersonS: (personId: number, newRole: Role) => Promise<User | null>;
};
//# sourceMappingURL=person.d.ts.map