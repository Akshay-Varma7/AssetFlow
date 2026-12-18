import { ApiError } from '../middlewares/errorMW.js';
import { db } from '../prisma/db.js';
export const getPersons = async (_req, res) => {
    const users = await db.orm.public.User.all();
    const safeUsers = users.map(({ password: _password, ...user }) => user);
    res.status(200).json(safeUsers);
};
export const updatePersonRole = async (req, res) => {
    const personId = Number(req.params.id);
    if (Number.isNaN(personId)) {
        throw new ApiError(400, 'Invalid person ID');
    }
    const { newRole } = req.body;
    const result = await db.transaction(async (tx) => {
        const existing = await tx.orm.public.User.first({ id: personId });
        if (!existing) {
            return null;
        }
        if (existing.roles.includes(newRole)) {
            return existing;
        }
        return tx.orm.public.User.where({ id: personId }).updateFirst({
            roles: [...existing.roles, newRole],
        });
    });
    if (!result) {
        res.status(200).json({ message: "successfully updated person's role", result: null });
        return;
    }
    const { password: _password, ...safeUser } = result;
    res.status(200).json({
        message: "successfully updated person's role",
        result: safeUser,
    });
};
//# sourceMappingURL=person.js.map