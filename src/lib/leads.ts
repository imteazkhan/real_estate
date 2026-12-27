import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(200),
  phone: z.string().trim().max(40),
  topic: z.string().trim().min(1).max(200),
  message: z.string().trim().min(5, "Please add a short message").max(2000),
  /** Hidden field that people leave empty; bots tend to fill it. */
  company: z.string().max(200),
});

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  company: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
