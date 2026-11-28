import { Link } from "react-router-dom";
import { useCachedData } from "@/lib/query";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { contentQuery } from "@/lib/data";
import { Logo } from "./Logo";
import { NAV } from "./SiteHeader";
import { currentUserQuery } from "@/lib/auth";

export function SiteFooter() {
  const { data: c = {} } = useCachedData(contentQuery);
  const { data: user } = useCachedData(currentUserQuery);
  const wa = c.contact_whatsapp?.replace(/[^\d]/g, "");
  return (
    <footer className="lux-footer border-t border-white/10">
      <div className="container-site grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="inline-block rounded-2xl bg-white p-3">
            <Logo className="h-20" />
          </div>
          <p className="mt-4 font-display text-lg font-semibold text-white">F-Solutions Ltd</p>
          <p className="text-sm font-semibold text-accent">{c.motto}</p>
          <p className="mt-3 max-w-md text-sm text-white/70">{c.footer_text}</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Navigation</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-3 space-y-3 text-sm text-white/70">
            <li className="flex gap-2">
              <MapPin className="size-4 shrink-0 text-primary" />
              <span>
                {c.contact_address && <span className="block">{c.contact_address}</span>}
                <span className="block">{c.contact_location}</span>
              </span>
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 shrink-0 text-primary" />
              <a href={`mailto:${c.contact_email}`} className="hover:text-primary">
                {c.contact_email}
              </a>
            </li>
            {c.contact_phone && (
              <li className="flex gap-2">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href={`tel:${c.contact_phone.replace(/\s/g, "")}`}
                  className="hover:text-primary"
                >
                  {c.contact_phone}
                </a>
              </li>
            )}
            {wa && (
              <li className="flex gap-2">
                <MessageCircle className="size-4 shrink-0 text-primary" />
                <a
                  href={`https://wa.me/${wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  WhatsApp
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-site grid gap-3 py-5 text-center text-xs text-muted-foreground md:grid-cols-3 md:items-center">
          <p className="md:text-left">
            © {new Date().getFullYear()} F-Solutions Ltd. All rights reserved.
          </p>
          <p className="text-center">
            Made in Rwanda by the{" "}
            <a
              href="https://www.sitecraftersltd.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-accent/60 underline-offset-4 transition-colors duration-500"
            >
              Sitecrafters Team
            </a>
          </p>
          <Link
            to={user?.isAdmin ? "/admin" : "/auth"}
            className="md:text-right hover:text-primary"
          >
            {user?.isAdmin ? "Admin dashboard" : "Administrator sign in"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
