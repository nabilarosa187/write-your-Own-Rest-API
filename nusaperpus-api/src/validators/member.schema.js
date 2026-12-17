import { z } from 'zod';

export const createMemberSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
});

export const updateMemberSchema = createMemberSchema.partial();