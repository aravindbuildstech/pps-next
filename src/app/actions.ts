"use server";

export type LeadResult = { ok: true } | { ok: false; errors: Record<string, string> };

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/**
 * Lead capture for the quick quote dialog and the Contact page.
 * Prototype: validates and returns. Nothing is sent yet.
 * FORM ROUTING: the HubSpot submission goes here (field names match HubSpot: firstname, lastname, email, company, interest, message).
 */
export async function submitLead(formData: FormData): Promise<LeadResult> {
  const v = (k: string) => String(formData.get(k) ?? "").trim();
  const errors: Record<string, string> = {};
  if (!v("firstname")) errors.firstname = "Enter your first name.";
  if (!v("lastname")) errors.lastname = "Enter your last name.";
  if (!EMAIL.test(v("email"))) errors.email = "Enter an email like name@company.com.";
  if (!v("company")) errors.company = "Enter your company.";
  if (!v("interest")) errors.interest = "Choose what you need.";
  if (v("interest") === "careers") errors.interest = "Careers go through Overwatch.";
  if (Object.keys(errors).length) return { ok: false, errors };
  // TODO(HubSpot): POST to the HubSpot Forms API once the form IDs are confirmed.
  return { ok: true };
}
