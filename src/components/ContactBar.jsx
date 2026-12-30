import { MessageCircle, PhoneCall } from "lucide-react";
import { content } from "../content";
import { hasPhone, hasWhatsApp, telHref, whatsappHref } from "../lib/enquiry";

// A one-tap Call / WhatsApp bar pinned to the bottom on phones, where most
// parents browse and where a phone call is the real conversion. Hidden on
// desktop (the Contact section carries the same actions) and absent
// entirely until a number is configured, so it can never be a dead button.
function ContactBar() {
  const { contact } = content;
  if (!hasPhone && !hasWhatsApp) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/30 bg-navy-deep/95 backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[repeat(auto-fit,minmax(0,1fr))] gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        {hasPhone && (
          <a
            href={telHref}
            className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-ruby px-4 font-body text-sm font-bold text-white transition-colors active:bg-ruby-dark"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            {contact.callLabel}
          </a>
        )}
        {hasWhatsApp && (
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-emerald px-4 font-body text-sm font-bold text-white transition-colors active:bg-emerald-dark"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {contact.whatsappLabel}
          </a>
        )}
      </div>
    </div>
  );
}

export default ContactBar;
