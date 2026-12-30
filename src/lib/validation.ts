import { z } from "zod";

const phone = z.string().regex(/^(?:\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number");
const timing = z.string().regex(/^\d+$/, "Please try again.");

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  phone,
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please enter a message").max(2000),
  website: z.string().max(0).optional(),
  startedAt: timing,
});

export const orderSchema = contactSchema.extend({
  inquiryType: z.string().trim().min(2, "Choose an enquiry type").max(80),
  city: z.string().trim().max(80).optional(),
  products: z.string().max(500).optional(),
  quantity: z.string().max(120).optional(),
  neededBy: z.string().max(30).optional(),
  deliveryType: z.string().max(80).optional(),
  orderType: z.string().max(80).optional(),
});

export function isSubmittedTooQuickly(startedAt: string) {
  return Date.now() - Number(startedAt) < 2500;
}
