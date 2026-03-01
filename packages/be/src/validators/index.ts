import { z } from 'zod';

// Register validation
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['READER', 'JOURNALIST', 'EDITOR']).optional().default('READER'),
});

// Login validation
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

// Update user validation
export const updateUserSchema = z.object({
  email: z.string().email('Invalid email address').optional(),
  name: z.string().min(2, 'Name must be at least 2 characters').optional(),
  avatarUrl: z.string().url('Invalid URL').optional().nullable(),
});

// Create article validation
export const createArticleSchema = z.object({
  title: z.string().min(10, 'Title must be at least 10 characters'),
  content: z.string().min(100, 'Content must be at least 100 characters'),
  categoryId: z.string().uuid('Invalid category ID'),
  status: z.enum(['DRAFT', 'PENDING', 'PUBLISHED']).optional().default('DRAFT'),
});

// Update article validation
export const updateArticleSchema = z.object({
  title: z.string().min(10).optional(),
  content: z.string().min(100).optional(),
  categoryId: z.string().uuid().optional(),
  status: z.enum(['DRAFT', 'PENDING', 'PUBLISHED', 'REJECTED']).optional(),
  rejectionReason: z.string().optional().nullable(),
});

// Create category validation
export const createCategorySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

// Update category validation
export const updateCategorySchema = z.object({
  name: z.string().min(2).optional(),
});

// Bookmark validation
export const createBookmarkSchema = z.object({
  articleId: z.string().uuid('Invalid article ID'),
});

// Reading history validation
export const createReadingHistorySchema = z.object({
  articleId: z.string().uuid('Invalid article ID'),
});

// Export type helpers
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type CreateBookmarkInput = z.infer<typeof createBookmarkSchema>;
export type CreateReadingHistoryInput = z.infer<typeof createReadingHistorySchema>;
