import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  Scissors,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useAvailableSlots } from "../hooks/use-available-slots";
import { useBarbers } from "../hooks/use-barbers";
import { useBookAppointment } from "../hooks/use-book-appointment";
import { useServices } from "../hooks/use-services";
import type { Appointment, Barber, Service } from "../types";

const STEP_LABELS = [
  "Service",
  "Barber",
  "Date & Time",
  "Your Details",
  "Confirm",
];

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="mb-10" data-ocid="booking-progress">
      <div className="flex items-center justify-between">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const done = step > n;
          const active = step === n;
          return (
            <div
              key={label}
              className="flex items-center flex-1 last:flex-none"
            >
              <div className="flex flex-col items-center gap-1">
                <div
                  className={cn(
                    "w-8 h-8 rounded-sm flex items-center justify-center text-xs font-bold border transition-smooth",
                    done
                      ? "bg-accent border-accent text-accent-foreground"
                      : active
                        ? "border-accent text-accent bg-accent/10"
                        : "border-border/60 text-muted-foreground",
                  )}
                >
                  {done ? <Check className="w-4 h-4" /> : n}
                </div>
                <span
                  className={cn(
                    "text-xs hidden sm:inline transition-smooth",
                    active ? "text-accent" : "text-muted-foreground",
                  )}
                >
                  {label}
                </span>
              </div>
              {i < STEP_LABELS.length - 1 && (
                <div className="flex-1 h-px mx-2 mb-4 sm:mb-0">
                  <div
                    className={cn(
                      "h-full transition-smooth",
                      step > n ? "bg-accent" : "bg-border/60",
                    )}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  selected,
  onClick,
}: { service: Service; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`service-card-${service.id}`}
      className={cn(
        "w-full text-left bg-card border rounded-sm p-5 transition-smooth hover:border-accent/40 group",
        selected ? "border-accent bg-accent/5" : "border-border/60",
      )}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-foreground">
              {service.name}
            </h3>
            {selected && <Check className="w-4 h-4 text-accent" />}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            {service.durationMinutes} min session
          </p>
        </div>
        <span
          className={cn(
            "text-2xl font-bold font-display transition-smooth",
            selected ? "text-accent" : "text-muted-foreground",
          )}
        >
          ${service.price}
        </span>
      </div>
    </button>
  );
}

function BarberCard({
  barber,
  selected,
  onClick,
}: { barber: Barber; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={`barber-card-${barber.id}`}
      className={cn(
        "w-full text-left bg-card border rounded-sm p-5 transition-smooth hover:border-accent/40 group",
        selected ? "border-accent bg-accent/5" : "border-border/60",
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "w-12 h-12 rounded-sm flex items-center justify-center shrink-0 border transition-smooth",
            selected
              ? "bg-accent/20 border-accent text-accent"
              : "bg-muted/60 border-border/40 text-muted-foreground group-hover:border-accent/30",
          )}
        >
          <span className="font-display font-bold">
            {barber.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-foreground">
              {barber.name}
            </h3>
            {selected && <Check className="w-4 h-4 text-accent shrink-0" />}
          </div>
          <p className="text-xs text-accent/80 uppercase tracking-wider mt-0.5">
            {barber.specialty}
          </p>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            {barber.bio}
          </p>
        </div>
      </div>
    </button>
  );
}

function SummaryRow({
  icon: Icon,
  label,
  value,
}: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-border/40 last:border-none">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="w-4 h-4 text-accent/70" />
        {label}
      </div>
      <span className="font-medium text-foreground text-sm">{value}</span>
    </div>
  );
}

export default function Book() {
  const { data: barbers, isLoading: loadingBarbers } = useBarbers();
  const { data: services, isLoading: loadingServices } = useServices();

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [bookedAppointment, setBookedAppointment] =
    useState<Appointment | null>(null);
  const [conflictError, setConflictError] = useState<string | null>(null);

  const { data: slots, isLoading: loadingSlots } = useAvailableSlots(
    selectedBarber?.id ?? null,
    selectedDate || null,
  );

  const bookMutation = useBookAppointment();
  const minDate = new Date().toISOString().split("T")[0];

  const ALL_SLOTS = [
    "9:00",
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ];

  const canGoNext = (() => {
    if (step === 1) return !!selectedService;
    if (step === 2) return !!selectedBarber;
    if (step === 3) return !!selectedDate && !!selectedSlot;
    if (step === 4)
      return (
        customerName.trim().length > 1 && customerContact.trim().length > 3
      );
    return false;
  })();

  async function handleConfirm() {
    if (!selectedBarber || !selectedService) return;
    setConflictError(null);
    const result = await bookMutation.mutateAsync({
      barberId: selectedBarber.id,
      serviceId: selectedService.id,
      customerName,
      customerContact,
      date: selectedDate,
      hour: selectedSlot,
    });
    if ("ok" in result) {
      setBookedAppointment(result.ok);
    } else if ("conflict" in result) {
      setConflictError(
        `That slot was just taken by someone else. Please go back and choose a different time for ${selectedBarber.name}.`,
      );
    } else {
      setConflictError("Something went wrong. Please try again.");
    }
  }

  function resetForm() {
    setStep(1);
    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate("");
    setSelectedSlot("");
    setCustomerName("");
    setCustomerContact("");
    setBookedAppointment(null);
    setConflictError(null);
  }

  // Success screen
  if (bookedAppointment && selectedService && selectedBarber) {
    return (
      <div className="min-h-screen bg-background">
        <section className="bg-card border-b border-border/60 py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
              Schedule
            </p>
            <h1 className="font-display text-5xl font-bold">
              Book an Appointment
            </h1>
          </motion.div>
        </section>
        <div className="container mx-auto px-6 py-12 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
            data-ocid="booking-success"
          >
            <div className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <h2 className="font-display text-4xl font-bold text-foreground mb-3">
              You're booked!
            </h2>
            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
              Your appointment is confirmed. Use your contact info on the{" "}
              <a
                href="/appointments"
                className="text-accent underline underline-offset-2"
              >
                My Appointments
              </a>{" "}
              page to manage it.
            </p>
            <div className="bg-card border border-accent/30 rounded-sm p-5 max-w-sm mx-auto mb-8 text-left">
              <SummaryRow
                icon={Scissors}
                label="Service"
                value={selectedService.name}
              />
              <SummaryRow
                icon={User}
                label="Barber"
                value={selectedBarber.name}
              />
              <SummaryRow icon={Calendar} label="Date" value={selectedDate} />
              <SummaryRow icon={Clock} label="Time" value={selectedSlot} />
              <SummaryRow
                icon={Phone}
                label="Contact"
                value={customerContact}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                type="button"
                onClick={resetForm}
                className="bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-8 transition-smooth"
                data-ocid="book-another-btn"
              >
                Book Another
              </Button>
              <Button
                type="button"
                asChild
                variant="outline"
                className="border-border/60 hover:border-accent hover:text-accent h-11 px-8 transition-smooth"
              >
                <a href="/appointments">View My Appointments</a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-card border-b border-border/60 py-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
            Schedule
          </p>
          <h1 className="font-display text-5xl font-bold">
            Book an Appointment
          </h1>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Select your service, barber, and preferred time slot.
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-6 py-12 max-w-2xl">
        <ProgressBar step={step} />

        <AnimatePresence mode="wait">
          {/* Step 1: Service */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-4"
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                Choose a Service
              </h2>
              {loadingServices ? (
                <div className="space-y-3">
                  {["sv1", "sv2", "sv3"].map((k) => (
                    <div
                      key={k}
                      className="h-20 bg-card rounded-sm animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                (services ?? []).map((s) => (
                  <ServiceCard
                    key={s.id}
                    service={s}
                    selected={selectedService?.id === s.id}
                    onClick={() => setSelectedService(s)}
                  />
                ))
              )}
            </motion.div>
          )}

          {/* Step 2: Barber */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="space-y-4"
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                Choose Your Barber
              </h2>
              {loadingBarbers ? (
                <div className="space-y-3">
                  {["br1", "br2", "br3", "br4"].map((k) => (
                    <div
                      key={k}
                      className="h-28 bg-card rounded-sm animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                (barbers ?? []).map((b) => (
                  <BarberCard
                    key={b.id}
                    barber={b}
                    selected={selectedBarber?.id === b.id}
                    onClick={() => setSelectedBarber(b)}
                  />
                ))
              )}
            </motion.div>
          )}

          {/* Step 3: Date & Time */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                Pick Date & Time
                {selectedBarber && (
                  <span className="text-accent text-xl font-normal ml-2">
                    — {selectedBarber.name}
                  </span>
                )}
              </h2>
              <div className="bg-card border border-border/60 rounded-sm p-6 space-y-6">
                <div className="space-y-2">
                  <Label
                    htmlFor="date"
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <Calendar className="w-4 h-4 text-accent" /> Select Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    min={minDate}
                    value={selectedDate}
                    onChange={(e) => {
                      setSelectedDate(e.target.value);
                      setSelectedSlot("");
                    }}
                    className="bg-background border-border/60 focus:border-accent h-11 [color-scheme:dark]"
                    data-ocid="date-input"
                  />
                </div>

                {selectedDate && (
                  <div className="space-y-3">
                    <Label className="flex items-center gap-2 text-sm font-medium">
                      <Clock className="w-4 h-4 text-accent" /> Available Time
                      Slots
                    </Label>
                    {loadingSlots ? (
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          "sl1",
                          "sl2",
                          "sl3",
                          "sl4",
                          "sl5",
                          "sl6",
                          "sl7",
                          "sl8",
                        ].map((k) => (
                          <div
                            key={k}
                            className="h-10 bg-muted/60 rounded-sm animate-pulse"
                          />
                        ))}
                      </div>
                    ) : (
                      <>
                        <div
                          className="grid grid-cols-4 gap-2"
                          data-ocid="time-slots"
                        >
                          {ALL_SLOTS.map((slot) => {
                            const available = slots?.includes(slot) ?? false;
                            const selected = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={!available}
                                onClick={() => setSelectedSlot(slot)}
                                data-ocid={`slot-${slot}`}
                                className={cn(
                                  "h-10 text-sm rounded-sm border font-medium transition-smooth",
                                  selected
                                    ? "bg-accent border-accent text-accent-foreground"
                                    : available
                                      ? "bg-background border-border/60 text-foreground hover:border-accent/60 hover:text-accent"
                                      : "bg-muted/30 border-border/40 text-muted-foreground/40 cursor-not-allowed line-through",
                                )}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                        {(slots ?? []).length === 0 && (
                          <div
                            className="flex items-center gap-2 text-muted-foreground py-2"
                            data-ocid="no-slots"
                          >
                            <AlertCircle className="w-4 h-4 text-destructive" />
                            <span className="text-sm">
                              No slots available. Please try another day.
                            </span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Step 4: Customer Details */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="font-display text-2xl font-bold mb-2">
                Your Details
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                We'll use this to look up your appointment later
              </p>
              <div className="bg-card border border-border/60 rounded-sm p-6 space-y-5">
                <div className="space-y-2">
                  <Label
                    htmlFor="cust-name"
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <User className="w-4 h-4 text-accent" /> Full Name
                  </Label>
                  <Input
                    id="cust-name"
                    placeholder="e.g. James Carter"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-background border-border/60 focus:border-accent h-11"
                    data-ocid="customer-name-input"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="cust-contact"
                    className="flex items-center gap-2 text-sm font-medium"
                  >
                    <Phone className="w-4 h-4 text-accent" /> Phone or Email
                  </Label>
                  <Input
                    id="cust-contact"
                    placeholder="e.g. james@email.com or +1 555 0100"
                    value={customerContact}
                    onChange={(e) => setCustomerContact(e.target.value)}
                    className="bg-background border-border/60 focus:border-accent h-11"
                    data-ocid="customer-contact-input"
                  />
                  <p className="text-xs text-muted-foreground">
                    Use this contact on the My Appointments page to manage your
                    booking.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Confirm */}
          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
            >
              <h2 className="font-display text-2xl font-bold mb-6">
                Confirm Booking
              </h2>

              <div className="bg-card border border-accent/30 rounded-sm p-5 mb-6">
                <p className="text-xs uppercase tracking-widest text-accent font-medium mb-3">
                  Booking Summary
                </p>
                <SummaryRow
                  icon={Scissors}
                  label="Service"
                  value={selectedService?.name ?? ""}
                />
                <SummaryRow
                  icon={User}
                  label="Barber"
                  value={selectedBarber?.name ?? ""}
                />
                <SummaryRow icon={Calendar} label="Date" value={selectedDate} />
                <SummaryRow icon={Clock} label="Time" value={selectedSlot} />
                <SummaryRow icon={User} label="Name" value={customerName} />
                <SummaryRow
                  icon={Phone}
                  label="Contact"
                  value={customerContact}
                />
                <div className="flex justify-between pt-3 border-t border-border/40 mt-1">
                  <span className="text-sm text-muted-foreground">Total</span>
                  <span className="font-display font-bold text-accent text-lg">
                    ${selectedService?.price}
                  </span>
                </div>
              </div>

              {conflictError && (
                <div
                  className="flex items-start gap-2 text-destructive bg-destructive/10 border border-destructive/30 rounded-sm p-3 mb-4 text-sm"
                  data-ocid="booking-conflict-error"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium mb-0.5">
                      Slot no longer available
                    </p>
                    <p className="text-destructive/80">{conflictError}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setConflictError(null);
                        setStep(3);
                        setSelectedSlot("");
                      }}
                      className="mt-1 text-destructive underline underline-offset-2 hover:no-underline"
                    >
                      Choose another time →
                    </button>
                  </div>
                </div>
              )}

              <Button
                type="button"
                disabled={bookMutation.isPending}
                onClick={handleConfirm}
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 font-semibold text-base transition-smooth"
                data-ocid="confirm-book-btn"
              >
                {bookMutation.isPending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                    Booking…
                  </span>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-border/40">
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setConflictError(null);
              setStep((s) => s - 1);
            }}
            disabled={step === 1}
            data-ocid="back-btn"
            className={cn(
              "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth",
              step === 1 && "invisible",
            )}
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>

          {step < 5 && (
            <Button
              type="button"
              disabled={!canGoNext}
              onClick={() => setStep((s) => s + 1)}
              data-ocid="next-btn"
              className="bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-8 transition-smooth disabled:opacity-40"
            >
              Continue <ChevronRight className="ml-1 w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Context breadcrumb */}
        {step > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedService && (
              <span className="text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground">
                📋 {selectedService.name} — ${selectedService.price}
              </span>
            )}
            {selectedBarber && (
              <span className="text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground">
                ✂️ {selectedBarber.name}
              </span>
            )}
            {selectedDate && selectedSlot && (
              <span className="text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground">
                📅 {selectedDate} at {selectedSlot}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
