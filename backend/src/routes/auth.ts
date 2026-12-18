import express from 'express';
import { signin, signup } from '../controllers/user.js';
import { ValidateRequest } from '../middlewares/validateMW.js';
import { signinSchema, signupSchema } from '../zodSchema.js';

const router = express.Router();

router.post('/signup', ValidateRequest({ body: signupSchema }), signup);
router.post('/signin', ValidateRequest({ body: signinSchema }), signin);

export default router;
