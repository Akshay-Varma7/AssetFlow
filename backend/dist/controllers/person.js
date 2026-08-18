import { asyncHandler } from "../helper/asyncHandler.js";
import { Person } from "../services/index.js";
import { ApiError } from "../helper/ApiError.js";
export const getPersonC = asyncHandler(async (req, res) => {
    const persons = await Person.getPersonS();
    res.status(200).json(persons);
});
export const updatePersonC = asyncHandler(async (req, res) => {
    const personId = Number(req.params.id);
    const { newRole } = req.body;
    if (Number.isNaN(personId)) {
        throw new ApiError(400, "Invalid person ID");
    }
    const result = await Person.updatePersonS(personId, newRole);
    res.status(200).json({ message: "successfully updated person's role", result });
});
//# sourceMappingURL=person.js.map