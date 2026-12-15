import { z } from "zod";
import { categories } from "../../content/landing";
import { features } from "../../config/features";

export const intentOptions = [
  { value: "buy", label: "Buying a premium car" },
  { value: "view", label: "Arranging a viewing" },
  { value: "general", label: "A general enquiry" },
  ...(features.sellYourCar ? [{ value: "sell", label: "Selling a premium car" }] : []),
];

const phone = z.string().trim().max(30, "Enter a valid mobile number.")
  .regex(/^\+?[\d ().-]+$/, "Enter a valid mobile number.")
  .transform(value => value.replace(/[ ().-]/g, ""))
  .pipe(z.string().regex(/^\+?[1-9]\d{7,14}$/, "Enter a valid mobile number."));

export const enquirySchema = z.strictObject({
  name: z.string().trim().min(2, "Enter your full name.").max(100, "Use 100 characters or fewer."),
  phone,
  intent: z.string().refine(value => intentOptions.some(option => option.value === value), "Choose an available enquiry type."),
  preferredBrand: z.string().trim().max(80, "Use 80 characters or fewer.").optional(),
  category: z.union([z.literal(""), z.enum(categories.map(item => item.id))], { error: "Choose an available category." }).optional(),
  message: z.string().trim().max(1500, "Use 1,500 characters or fewer.").optional(),
  source: z.literal("landing").optional(),
  consent: z.literal(true, { error: "Confirm consent before submitting." }),
  website: z.literal("").optional(),
});

export type Enquiry = z.output<typeof enquirySchema>;
export type FieldErrors = Partial<Record<keyof Enquiry, string[]>>;

export type EnquiryResult =
  | { success: true; referenceId: string }
  | { success: false; message: string; fieldErrors?: FieldErrors };
