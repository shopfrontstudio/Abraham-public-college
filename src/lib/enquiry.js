import { content } from "../content";

// Single source of truth for how enquiry details become links and whether
// a given call-to-action should appear at all. Everything here reads from
// `content.enquiry`, so filling that block in is the only edit needed to
// switch the school's contact routes on.

const { enquiry, school } = content;

export const phone = enquiry.phone?.trim() ?? "";
export const whatsapp = (enquiry.whatsapp ?? "").replace(/\D/g, "");
export const email = enquiry.email?.trim() ?? "";
export const timings = enquiry.timings?.trim() ?? "";
export const formAccessKey = enquiry.formAccessKey?.trim() ?? "";

// A CTA is only rendered when its detail exists — a "Call School" button
// pointing at an empty tel: link is worse than no button at all.
export const hasPhone = phone.length > 0;
export const hasWhatsApp = whatsapp.length > 0;
export const hasEmail = email.length > 0;
export const hasTimings = timings.length > 0;
export const canSubmitForm = formAccessKey.length > 0;

export const telHref = hasPhone ? `tel:${phone.replace(/[^+\d]/g, "")}` : null;
export const emailHref = hasEmail ? `mailto:${email}` : null;

// Builds a wa.me link with the message already typed, so the parent only
// has to press send. Keeps the first contact effortless.
export function whatsappHref(message) {
  if (!hasWhatsApp) return null;
  const text = message?.trim()
    ? message
    : `Hello ${school.name}, I would like to ask about admission for my child.`;
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
}

// The enquiry a parent has just filled in, phrased as a WhatsApp message.
export function enquiryMessage(form) {
  const lines = [
    `Hello ${school.name}, I would like to enquire about admission.`,
    "",
    form.parentName && `Parent: ${form.parentName}`,
    form.studentName && `Student: ${form.studentName}`,
    form.classInterested && `Class interested in: ${form.classInterested}`,
    form.phone && `Phone: ${form.phone}`,
    form.message && `Message: ${form.message}`,
  ].filter(Boolean);

  return lines.join("\n");
}
