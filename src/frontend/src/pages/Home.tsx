import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Scissors,
  Star,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useBarbers } from "../hooks/use-barbers";
import { useServices } from "../hooks/use-services";

const STATS = [
  { icon: Star, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "15+", label: "Years of Mastery" },
  { icon: Users, value: "4", label: "Master Barbers" },
  { icon: Clock, value: "7d", label: "Open Every Week" },
];

const SERVICE_DESCRIPTIONS: Record<number, string> = {
  1: "A sharp, precise cut tailored to your face shape and style — finished with a hot towel neck clean.",
  2: "Expert shaping, edging, and sculpting to bring out your beard's natural contour.",
  3: "The full experience — haircut and beard work together for a complete, cohesive look.",
  4: "A deep cleanse with premium product, scalp massage, followed by a precision cut.",
  5: "Traditional straight-razor shave with hot towels, pre-shave oil, and cooling balm.",
  6: "Gentle, patient cuts for the young ones — with parental peace of mind included.",
};

const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-fade.dim_600x700.jpg",
    alt: "Precision skin fade in progress",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/assets/generated/gallery-beard.dim_600x700.jpg",
    alt: "Expert beard sculpting",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/assets/generated/gallery-style.dim_600x700.jpg",
    alt: "Modern textured style result",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/assets/generated/gallery-interior.dim_1200x700.jpg",
    alt: "Black Mirror barbershop interior",
    span: "col-span-3 row-span-1",
  },
];

const HOURS = [
  { days: "Monday – Friday", hours: "9:00 AM – 8:00 PM" },
  { days: "Saturday", hours: "9:00 AM – 7:00 PM" },
  { days: "Sunday", hours: "10:00 AM – 5:00 PM" },
];

export default function Home() {
  const { data: barbers } = useBarbers();
  const { data: services } = useServices();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-barbershop.dim_1400x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/80" />
        {/* decorative vertical line */}
        <div className="absolute left-1/2 top-0 h-24 w-px bg-accent/40 hidden md:block" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-xs tracking-[0.35em] uppercase text-accent mb-6 font-medium">
              Premium Barbershop · Est. 2009
            </p>
            <h1 className="font-display text-7xl md:text-9xl font-bold text-foreground leading-[0.92] tracking-tight mb-6">
              Black
              <br />
              <span className="text-accent italic">Mirror</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto mb-10 leading-relaxed">
              Precision cuts. Expert grooming.{" "}
              <br className="hidden sm:block" />A reflection of who you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold tracking-wide h-12 px-8 transition-smooth"
                data-ocid="hero-book-cta"
              >
                <Link to="/book">
                  Book Your Seat <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border/60 text-foreground hover:border-accent hover:text-accent h-12 px-8 transition-smooth"
                data-ocid="hero-gallery-cta"
              >
                <a href="#gallery">View Gallery</a>
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
            Scroll
          </span>
          <div className="w-px h-10 bg-accent/60 animate-pulse" />
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────────────────── */}
      <section className="bg-card border-y border-border/60 py-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center gap-2"
              >
                <stat.icon className="w-5 h-5 text-accent" />
                <span className="font-display text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section id="services" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3 flex items-center justify-center gap-2">
              <Scissors className="w-3.5 h-3.5" />
              What We Offer
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Our Services
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(services ?? []).map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border/60 rounded-sm p-7 hover:border-accent/50 transition-smooth group relative overflow-hidden"
              >
                {/* gold left accent stripe */}
                <div className="absolute left-0 top-6 bottom-6 w-[2px] bg-accent/0 group-hover:bg-accent/70 transition-smooth rounded-full" />
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-200">
                    {service.name}
                  </h3>
                  <span className="text-accent font-bold text-xl tabular-nums">
                    ${service.price}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {SERVICE_DESCRIPTIONS[service.id] ??
                    "A premium barbershop experience crafted to your needs."}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground/70 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {service.durationMinutes} min
                  </span>
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="text-accent hover:text-accent hover:bg-accent/10 h-8 px-3 text-xs tracking-wide transition-smooth"
                    data-ocid={`service-book-${service.id}`}
                  >
                    <Link to="/book">Book →</Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────── */}
      <section id="gallery" className="py-24 bg-muted/20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              The Work
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Our Gallery
            </h2>
          </motion.div>

          {/* Grid: 3 portrait shots on top, 1 wide interior below */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Portrait trio */}
            {GALLERY_IMAGES.slice(0, 3).map((img, i) => (
              <motion.div
                key={img.alt}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative overflow-hidden rounded-sm aspect-[5/6] group"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-smooth">
                  <p className="text-sm font-medium text-foreground">
                    {img.alt}
                  </p>
                </div>
              </motion.div>
            ))}
            {/* Wide interior shot */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.36 }}
              className="relative overflow-hidden rounded-sm aspect-video md:col-span-3 group"
            >
              <img
                src={GALLERY_IMAGES[3].src}
                alt={GALLERY_IMAGES[3].alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
              <div className="absolute left-8 bottom-8">
                <p className="text-xs tracking-[0.25em] uppercase text-accent mb-2">
                  Our Space
                </p>
                <p className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  Black Mirror
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-10 text-center">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-accent/50 text-accent hover:bg-accent/10 h-11 px-8 transition-smooth"
              data-ocid="gallery-view-all-cta"
            >
              <Link to="/gallery">
                Full Gallery <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────────────────────── */}
      <section id="team" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              Meet The Team
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Our Barbers
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {(barbers ?? []).map((barber, i) => (
              <motion.div
                key={barber.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border/60 rounded-sm overflow-hidden hover:border-accent/50 transition-smooth group flex flex-col"
              >
                {/* Avatar area */}
                <div className="h-52 bg-muted/50 flex items-center justify-center relative overflow-hidden">
                  <div className="w-24 h-24 rounded-full bg-accent/10 border-2 border-accent/40 flex items-center justify-center z-10">
                    <span className="font-display text-3xl font-bold text-accent">
                      {barber.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  {/* decorative diagonal stripe */}
                  <div className="absolute -bottom-6 -right-6 w-28 h-28 border border-accent/10 rotate-12 rounded-sm" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                </div>
                {/* Info */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-lg font-bold text-foreground mb-1 group-hover:text-accent transition-colors duration-200">
                    {barber.name}
                  </h3>
                  <p className="text-xs text-accent/80 uppercase tracking-wider mb-3">
                    {barber.specialty}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-1">
                    {barber.bio}
                  </p>
                  <div className="mt-5 pt-4 border-t border-border/50">
                    <Button
                      asChild
                      size="sm"
                      className="w-full bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-accent-foreground h-9 text-xs font-medium tracking-wide transition-smooth"
                      data-ocid={`team-book-${barber.id}`}
                    >
                      <Link
                        to="/book"
                        search={
                          { barberId: barber.id } as Record<string, unknown>
                        }
                      >
                        Book with {barber.name.split(" ")[0]}
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────── */}
      <section className="py-24 bg-card border-y border-border/60 relative overflow-hidden">
        {/* background texture lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, currentColor, currentColor 1px, transparent 1px, transparent 20px)",
          }}
        />
        <div className="relative container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-4">
              Ready?
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
              Your Cut Awaits
            </h2>
            <p className="text-muted-foreground mb-10 max-w-sm mx-auto">
              Choose your barber, pick your service, and lock in your time.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-12 text-base font-semibold transition-smooth"
              data-ocid="bottom-book-cta"
            >
              <Link to="/book">
                Book an Appointment <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── Contact & Location ───────────────────────────────── */}
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              Find Us
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Location & Hours
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0 }}
              className="bg-card border border-border/60 rounded-sm p-8 hover:border-accent/30 transition-smooth"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold">Address</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed text-sm">
                247 Obsidian Ave, Suite 12
                <br />
                New York, NY 10001
              </p>
              <p className="text-xs text-muted-foreground/60 mt-4">
                Near Penn Station · Easy street parking
              </p>
            </motion.div>

            {/* Phone & Social */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border/60 rounded-sm p-8 hover:border-accent/30 transition-smooth"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold">Contact</h3>
              </div>
              <div className="space-y-4 text-sm">
                <a
                  href="tel:+12125550199"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors duration-200"
                  data-ocid="contact-phone"
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  +1 (212) 555-0199
                </a>
                <a
                  href="mailto:hello@blackmirrorbarber.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors duration-200"
                  data-ocid="contact-email"
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  hello@blackmirrorbarber.com
                </a>
                <a
                  href="https://instagram.com/blackmirrorbarber"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors duration-200"
                  data-ocid="contact-instagram"
                >
                  <Instagram className="w-3.5 h-3.5 flex-shrink-0" />
                  @blackmirrorbarber
                </a>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border/60 rounded-sm p-8 hover:border-accent/30 transition-smooth"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-sm bg-accent/10 border border-accent/30 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <h3 className="font-display text-lg font-bold">Hours</h3>
              </div>
              <div className="space-y-3">
                {HOURS.map((entry) => (
                  <div
                    key={entry.days}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{entry.days}</span>
                    <span className="text-foreground font-medium tabular-nums">
                      {entry.hours}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-border/50">
                <span className="inline-flex items-center gap-1.5 text-xs text-accent">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                  Walk-ins welcome · Reservations preferred
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
