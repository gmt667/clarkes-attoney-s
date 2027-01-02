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
  hpExtra: string; // hidden field for spam robots. Named so that browsers do not fill it in for real people
};

type EnquiryResult =
  | { ok: true }
  | { ok: false; message: string; errors: Partial<Record<keyof Enquiry, string>> };

/**
 * Sends an enquiry from the visitor's browser to the office system, where staff
 * see it on the Appointments page. Throws when the system cannot be reached.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<EnquiryResult> {
  // Test enquiries from a developer's computer must not reach the real office.
  if (process.env.NODE_ENV !== "production" && !configuredUrl) {
    throw new Error("Set NEXT_PUBLIC_OFFICE_SYSTEM_URL to try the contact form.");
  }

  const response = await fetch(`${officeSystemUrl}/api/public/enquiry`, {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json", "X-Office": "1" },
    body: JSON.stringify({
      name: enquiry.name,
      phone: enquiry.phone,
      email: enquiry.email,
      subject: enquiry.subject,
      area: areas[enquiry.legalService] ?? "other",
      message: enquiry.message,
      website: enquiry.hpExtra,
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (response.status === 201) return { ok: true };
  if (response.status !== 400) {
    throw new Error(`The office system answered ${response.status}.`);
  }

  const { errors = {} } = await response.json();
  return {
    ok: false,
    message: errors._ ?? "Please correct the highlighted fields before submitting.",
    errors,
  };
}

export type PostedPicture = {
  id: number;
  title: string;
  description?: string;
  category: string;
  orientation: "portrait" | "landscape" | "square";
  image: string;
};

let posted: Promise<PostedPicture[]> | null = null;

/** Pictures reception and partners posted for the gallery, newest first. Empty if the system cannot be reached. */
export function getPostedPictures(): Promise<PostedPicture[]> {
  posted ??= fetch(`${officeSystemUrl}/api/public/gallery`, {
    credentials: "omit",
    signal: AbortSignal.timeout(15000),
  })
    .then(async (response) => {
      if (!response.ok) throw new Error(`The office system answered ${response.status}.`);
      const { pictures } = (await response.json()) as { pictures: PostedPicture[] };
      return pictures.map((p) => ({ ...p, image: officeSystemUrl + p.image }));
    })
    .catch((error) => {
      console.error("Posted pictures could not be loaded:", error);
      posted = null;
      return [];
    });
  return posted;
}
