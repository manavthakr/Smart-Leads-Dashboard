import { z } from 'zod';

export const registerSchema = z.object({
  name: z
    .string()
    .nonempty('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name cannot exceed 100 characters'),
  email: z
    .string()
    .nonempty('Email is required')
    .email('Invalid email address'),
  password: z
    .string()
    .nonempty('Password is required')
    .min(6, 'Password must be at least 6 characters'),
  role: z.enum(['admin', 'sales'] as const).optional().default('sales'),
});

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty('Email is required')
    .email('Invalid email address'),
  password: z.string().nonempty('Password is required').min(1),
});

export const createLeadSchema = z.object({
  name: z
    .string()
    .nonempty('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(150),
  email: z
    .string()
    .nonempty('Email is required')
    .email('Invalid email address'),
  status: z.enum(['New', 'Contacted', 'Qualified', 'Lost'] as const).optional().default('New'),
  source: z.enum(['Website', 'Instagram', 'Referral'] as const),
  notes: z.string().max(1000).optional(),
});

export const updateLeadSchema = z.object({
  name: z.string().min(2).max(150).optional(),
  email: z.string().email('Invalid email address').optional(),
  status: z.enum(['New', 'Contacted', 'Qualified', 'Lost'] as const).optional(),
  source: z.enum(['Website', 'Instagram', 'Referral'] as const).optional(),
  notes: z.string().max(1000).optional(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateLeadInput = z.infer<typeof createLeadSchema>;
export type UpdateLeadInput = z.infer<typeof updateLeadSchema>;
