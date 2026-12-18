import * as z from 'zod';
export const signupSchema = z.object({
    username: z.string().min(1),
    email: z.email(),
    password: z.string().min(6),
});
export const signinSchema = z.object({
    username: z.string().min(1),
    password: z.string().min(1),
});
//# sourceMappingURL=zodSchema.js.map