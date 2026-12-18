import { z } from "zod";

import { toPlainText } from "@/lib/rich-text";

export const postSchema = z.object({
  title: z.string().trim().min(1, "Fill this in.").max(150),
  excerpt: z
    .string()
    .trim()
    .min(1, "Fill this in.")
    .max(300, "Keep the summary under 300 characters."),
  content: z
    .string()
    .max(100_000, "The post is too long.")
    .refine((html) => toPlainText(html).length > 0, "Write the post."),
  coverImage: z.string().nullable(),
  isPublished: z.boolean(),
});

export type PostInput = z.infer<typeof postSchema>;
