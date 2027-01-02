import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { resolveContactEmail } from "../lib/contact";
const phones = ["504621325", "504305608", "503120526"];
export const callHref = `tel:+966${phones[0]}`;
export function ContactActions() {
  const whatsapp = process.env.WHATSAPP_NUMBER?.trim() || `966${phones[0]}`;
  if (whatsapp && !/^[1-9]\d{6,14}$/.test(whatsapp))
    throw new Error("WHATSAPP_NUMBER must contain international digits only");
  const label = whatsapp ? "WhatsApp" : "Share via WhatsApp";
  const message = `Apex Meridian Co. Ltd — Trading in Industrial Chemicals and Services\n${callHref.slice(4)}`;
  return (
    <div className="mobile-actions">
      <a href={callHref}>
        <Phone size={17} aria-hidden />
        Call
      </a>
      <a
        className="chat-link"
        title={label}
        href={
          whatsapp
            ? `https://wa.me/${whatsapp}`
            : `https://wa.me/?text=${encodeURIComponent(message)}`
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={19} aria-hidden />
        <span>{label}</span>
      </a>
    </div>
  );
}
export function ContactDetails({ compact = false }: { compact?: boolean }) {
  const email = resolveContactEmail();
  return (
    <div
      className={
        compact
          ? "hidden items-center gap-3 whitespace-nowrap text-xs md:flex xl:gap-5 xl:text-sm"
          : "grid gap-3"
      }
    >
      {compact && <span className="location">Jeddah, Saudi Arabia</span>}
      {!compact && (
        <p className="flex items-center gap-2">
          <MapPin size={17} aria-hidden />
          P.O Box 53226, Jeddah – 21583, Saudi Arabia
        </p>
      )}
      <span className="flex items-center gap-2">
        <Mail size={16} aria-hidden />
        {email.active ? (
          <a href={`mailto:${email.address}`}>{email.address}</a>
        ) : (
          <>
            {email.address} <small>(proposed)</small>
          </>
        )}
      </span>
      {(compact ? phones.slice(0, 1) : phones).map((number) => (
        <a
          key={number}
          className="flex items-center gap-2"
          href={`tel:+966${number}`}
        >
          <Phone size={15} aria-hidden />
          +966 {number}
        </a>
      ))}
    </div>
  );
}
