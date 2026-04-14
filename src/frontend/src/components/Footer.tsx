import { Clock, MapPin, Phone, Scissors } from "lucide-react";

const year = new Date().getFullYear();
const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/60 mt-auto">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-sm bg-accent/10 border border-accent/40 flex items-center justify-center">
                <Scissors className="w-4 h-4 text-accent" />
              </div>
              <span className="font-display font-bold text-lg tracking-wide">
                BLACK <span className="text-accent">MIRROR</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Premium grooming for the modern gentleman. Precision cuts, expert
              beard styling, and an experience that sets the standard.
            </p>
          </div>

          {/* Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-accent">
              Visit Us
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent/70 shrink-0 mt-0.5" />
                <span>
                  247 Obsidian Ave, Suite 12
                  <br />
                  New York, NY 10001
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent/70 shrink-0" />
                <span>+1 (212) 555-0174</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-accent/70 shrink-0 mt-0.5" />
                <span>
                  Mon–Sat: 9:00 AM – 7:00 PM
                  <br />
                  Sun: 10:00 AM – 5:00 PM
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-accent">
              Navigate
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              {[
                { href: "/", label: "Home" },
                { href: "/gallery", label: "Gallery" },
                { href: "/book", label: "Book Appointment" },
                { href: "/appointments", label: "My Appointments" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>© {year} Black Mirror Barbershop. All rights reserved.</span>
          <span>
            Built with love using{" "}
            <a
              href={utmUrl}
              className="text-accent/80 hover:text-accent transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
