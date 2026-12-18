import express from 'express';
import { getPersons, updatePersonRole } from '../controllers/person.js';
import { accessMW, authMW } from '../middlewares/authMW.js';
const router = express.Router();
router.use(authMW);
router.get('/', accessMW('Admin', 'Asset_Manager'), getPersons);
router.use(accessMW('Admin'));
router.put('/:id', updatePersonRole);
export default router;
//# sourceMappingURL=person.js.map