import { WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/site";

/** Floating WhatsApp button. Hidden unless NEXT_PUBLIC_WHATSAPP_NUMBER is set. */
export function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PASKX on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:-translate-y-1 hover:shadow-[0_12px_32px_-8px_rgba(37,211,102,0.6)]"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="pointer-events-none absolute right-16 hidden rounded-full bg-navy-900 px-3 py-1.5 text-xs font-medium whitespace-nowrap opacity-0 transition group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
