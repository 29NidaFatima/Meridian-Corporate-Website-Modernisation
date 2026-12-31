import { Mail, MapPin, Phone } from "lucide-react";
import { resolveContactEmail } from "../lib/contact";
const phones = ["504621325", "504305608", "503120526"];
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
      {phones.map((number) => (
        <a
          key={number}
          className={`flex items-center gap-2 ${compact ? "hidden min-[1150px]:flex" : ""}`}
          href={`tel:+966${number}`}
        >
          <Phone size={15} aria-hidden />
          +966 {number}
        </a>
      ))}
    </div>
  );
}
