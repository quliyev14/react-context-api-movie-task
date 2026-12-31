import { z } from 'zod';

export const movieSchema = z.object({
    title: z.string().trim()
        .min(1, 'Title is required')
        .max(100, 'Title cannot be longer than 100 characters'),
    description: z.string().trim()
        .min(1, 'Description is required')
        .max(200, 'Description cannot be longer than 200 characters'),
    image: z.string().trim()
        .regex(/\.jpe?g$/i, 'Image must be a .jpg or .jpeg file'),
    video: z.string().trim()
        .regex(/\.mp4$/i, 'Video must be a .mp4 file'),
});