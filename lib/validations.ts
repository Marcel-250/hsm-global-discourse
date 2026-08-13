import { z } from "zod";

// Auth Schemas
export const signUpSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const newPasswordSchema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Profile Schemas
export const profileSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  bio: z.string().max(500).optional(),
  phoneNumber: z.string().optional(),
  country: z.string().optional(),
  school: z.string().optional(),
  university: z.string().optional(),
  areasOfInterest: z.array(z.string()).optional(),
});

// Publication Schemas
export const publicationSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().optional(),
  content: z.string().min(100, "Content must be at least 100 characters"),
  category: z.enum(["RESEARCH_PAPER", "ARTICLE", "IDEAS_OPINIONS", "MUN_RESOURCES"]),
  abstract: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

// MUN Schemas
export const munApplicationSchema = z.object({
  experience: z.string().min(20, "Please provide more details about your experience"),
  motivation: z.string().min(20, "Please provide more details about your motivation"),
});

export const positionPaperSchema = z.object({
  title: z.string().min(5),
  content: z.string().min(500),
  topic: z.string().min(5),
});

export const munSessionSchema = z.object({
  title: z.string().min(5),
  description: z.string().optional(),
  year: z.number().min(2000),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  registrationDeadline: z.string().datetime(),
});

// Types
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type PublicationInput = z.infer<typeof publicationSchema>;
export type MunApplicationInput = z.infer<typeof munApplicationSchema>;
export type PositionPaperInput = z.infer<typeof positionPaperSchema>;
