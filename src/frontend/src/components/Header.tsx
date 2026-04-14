import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import { Scissors } from "lucide-react";

const NAV_LINKS = [
  { to: "/gallery", label: "Gallery", short: "Gallery" },
  { to: "/book", label: "Book Appointment", short: "Book" },
  { to: "/appointments", label: "My Appointments", short: "Appointments" },
];

export function Header() {
  const { location } = useRouterState();
  const pathname = location.pathname;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border/60"
      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.4)" }}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
          data-ocid="nav-logo"
        >
          <div className="w-8 h-8 rounded-sm bg-accent/10 border border-accent/40 flex items-center justify-center transition-smooth group-hover:bg-accent/20">
            <Scissors className="w-4 h-4 text-accent" />
          </div>
          <span className="font-display font-bold text-lg tracking-wide text-foreground">
            BLACK <span className="text-accent">MIRROR</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          className="hidden md:flex items-center gap-1"
          data-ocid="nav-links"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.to || pathname.startsWith(`${link.to}/`);
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-sm transition-smooth relative",
                  isActive
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-accent" />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={cn(
                "text-sm px-3 py-2 rounded-sm transition-smooth",
                pathname === link.to ? "text-accent" : "text-muted-foreground",
              )}
            >
              {link.short}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
