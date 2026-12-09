import { Mail, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { mailUrl, telUrl, whatsappUrl } from "@/lib/contact";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Direct contact buttons. Each one only renders when its channel is
 * configured in content/site.ts — nothing is invented.
 */
export function ContactActions({
  message,
  subject,
  email,
  className,
  variant = "ghost",
  showEmptyNote = true,
}: {
  message?: string;
  subject?: string;
  email?: string | null;
  className?: string;
  variant?: "ghost" | "ink";
  showEmptyNote?: boolean;
}) {
  const wa = whatsappUrl(message);
  const tel = telUrl();
  const mail = mailUrl(subject, email ?? site.contact.email);
  if (!wa && !tel && !mail) {
    return showEmptyNote ? (
      <p className={cn("t-small opacity-70", className)}>
        Direct call, WhatsApp and email will appear here once the official contact details are published. Use the enquiry form in the meantime.
      </p>
    ) : null;
  }
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {wa ? (
        <a href={wa} target="_blank" rel="noopener noreferrer" className={cn("btn", `btn-${variant}`)}>
          <WhatsAppIcon className="size-4" /> WhatsApp us
        </a>
      ) : null}
      {tel ? (
        <a href={tel} className={cn("btn", `btn-${variant}`)}>
          <Phone className="size-4" aria-hidden /> Call {site.contact.phoneDisplay ?? ""}
        </a>
      ) : null}
      {mail ? (
        <a href={mail} className={cn("btn", `btn-${variant}`)}>
          <Mail className="size-4" aria-hidden /> Email us
        </a>
      ) : null}
    </div>
  );
}
