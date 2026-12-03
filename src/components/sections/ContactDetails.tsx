import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { siteConfig, whatsappLink } from "@/lib/site";

export function ContactDetails() {
  const wa = whatsappLink();
  const items = [
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    ...(wa ? [{ icon: WhatsAppIcon, label: "WhatsApp", value: "Message us on WhatsApp", href: wa, external: true }] : []),
    ...(siteConfig.phoneNumber
      ? [{ icon: Phone, label: "Phone", value: siteConfig.phoneNumber, href: `tel:${siteConfig.phoneNumber.replace(/\s/g, "")}` }]
      : []),
    { icon: Clock, label: "Business hours", value: siteConfig.hours },
    { icon: MapPin, label: "Service area", value: "Remote service for businesses across the UK" },
  ] as { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string; external?: boolean }[];

  return (
    <ul className="space-y-4">
      {items.map(({ icon: Icon, label, value, href, external }) => (
        <li key={label} className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Icon className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-sm text-muted">{label}</span>
            {href ? (
              <a
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-semibold break-all text-navy-900 hover:text-brand-700"
              >
                {value}
              </a>
            ) : (
              <span className="font-semibold text-navy-900">{value}</span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
