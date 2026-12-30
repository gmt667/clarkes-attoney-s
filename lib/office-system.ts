const configuredUrl = process.env.NEXT_PUBLIC_OFFICE_SYSTEM_URL;

export const officeSystemUrl = (
  configuredUrl || "https://system.clarkesattorneys.mw"
).replace(/\/+$/, "");

// The contact form's services, as the office system names them.
const areas: Record<string, string> = {
  Litigation: "litigation",
  "Corporate Advisory": "corporate",
  "Property and Real Estate": "property",
  "Intellectual Property": "ip",
  "Public Law": "public",
  "Alternative Dispute Resolution": "dispute",
};

type Enquiry = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  legalService: string;
  message: string;
};

/**
 * Adds an enquiry to the office system's Appointments page, for staff to answer.
 * Returns false when it could not; the enquiry email is then the only copy.
 */
export async function sendToOfficeSystem(enquiry: Enquiry): Promise<boolean> {
  // Test enquiries from a developer's computer must not reach the real office.
  if (process.env.NODE_ENV !== "production" && !configuredUrl) return false;

  try {
    const response = await fetch(`${officeSystemUrl}/api/public/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Office": "1" },
      body: JSON.stringify({
        name: enquiry.name,
        phone: enquiry.phone,
        email: enquiry.email,
        area: areas[enquiry.legalService] ?? "other",
        message: `Subject: ${enquiry.subject}\n\n${enquiry.message}`,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });

    if (response.status !== 201) {
      throw new Error(`The office system answered ${response.status}.`);
    }

    return true;
  } catch (error) {
    console.error("Failed to add enquiry to the office system:", error);
    return false;
  }
}
