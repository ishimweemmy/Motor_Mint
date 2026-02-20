import { z } from 'zod';

export const createNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    content: z.string().min(1, 'Content is required'),
  }),
});

export const getNoteSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Invalid note ID'),
  }),
});

export const updateNoteSchema = z.object({
  body: z
    .object({
      title: z.string().min(1).optional(),
      content: z.string().min(1).optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'At least one field (title or content) is required',
    }),
  params: z.object({
    id: z.string().min(1, 'Invalid note ID'),
  }),
});

export const deleteNoteSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Invalid note ID'),
  }),
});
