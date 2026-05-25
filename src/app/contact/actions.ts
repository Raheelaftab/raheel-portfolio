"use server";

import { contactSchema } from "@/utils/contact-schema";

export async function submitContactForm(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix validation errors and try again.",
    };
  }

  // Placeholder server action. Replace with your email provider integration.
  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    success: true,
    message: "Thanks! Your message was submitted successfully.",
  };
}
