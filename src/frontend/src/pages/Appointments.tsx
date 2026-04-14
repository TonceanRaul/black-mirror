import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Ban,
  Calendar,
  CheckCircle2,
  Clock,
  Inbox,
  Scissors,
  Search,
  User,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useMyAppointments } from "../hooks/use-appointments";
import { useBarbers } from "../hooks/use-barbers";
import { useCancelAppointment } from "../hooks/use-cancel-appointment";
import { useServices } from "../hooks/use-services";
import { isAppointmentActive } from "../types";
import type { Appointment } from "../types";

interface AppointmentCardProps {
  appt: Appointment;
  barberName: string;
  serviceName: string;
  servicePrice: number;
  onCancel: () => void;
  isCancelling: boolean;
  cancelled?: boolean;
}

function AppointmentCard({
  appt,
  barberName,
  serviceName,
  servicePrice,
  onCancel,
  isCancelling,
  cancelled,
}: AppointmentCardProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22 }}
      className={cn(
        "bg-card border rounded-sm p-5 transition-smooth",
        cancelled
          ? "border-border/40 opacity-60"
          : "border-border/60 hover:border-accent/30",
      )}
      data-ocid={`appointment-${appt.id}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-3 min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display font-bold text-foreground">
              {serviceName}
            </span>
            {cancelled ? (
              <Badge
                variant="secondary"
                className="text-xs text-muted-foreground bg-muted/60 border-border/60 flex items-center gap-1"
              >
                <Ban className="w-3 h-3" /> Cancelled
              </Badge>
            ) : (
              <Badge className="text-xs bg-accent/10 text-accent border border-accent/30 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Confirmed
              </Badge>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-accent/70 shrink-0" />
              <span className="truncate">{barberName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-accent/70 shrink-0" />
              <span>{appt.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-accent/70 shrink-0" />
              <span>{appt.hour}</span>
            </div>
            <div className="flex items-center gap-2">
              <Scissors className="w-3.5 h-3.5 text-accent/70 shrink-0" />
              <span className="text-accent font-medium">${servicePrice}</span>
            </div>
          </div>
        </div>

        {!cancelled && (
          <div className="shrink-0">
            {confirming ? (
              <div className="flex flex-col gap-2 items-end">
                <p className="text-xs text-muted-foreground">
                  Cancel this booking?
                </p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirming(false)}
                    className="h-8 px-3 border-border/60 text-xs"
                    data-ocid={`cancel-no-${appt.id}`}
                  >
                    No
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    disabled={isCancelling}
                    onClick={onCancel}
                    className="h-8 px-3 bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs transition-smooth"
                    data-ocid={`cancel-yes-${appt.id}`}
                  >
                    {isCancelling ? "…" : "Yes, cancel"}
                  </Button>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setConfirming(true)}
                className="text-muted-foreground hover:text-destructive h-8 w-8 p-0"
                aria-label="Cancel appointment"
                data-ocid={`cancel-trigger-${appt.id}`}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Appointments() {
  const [contact, setContact] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const { data: barbers } = useBarbers();
  const { data: services } = useServices();
  const {
    data: appointments,
    isLoading,
    refetch,
  } = useMyAppointments(searchValue);
  const cancelMutation = useCancelAppointment();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!contact.trim()) return;
    setSearchValue(contact.trim());
    setHasSearched(true);
  }

  function getBarberName(id: number) {
    return barbers?.find((b) => b.id === id)?.name ?? `Barber #${id}`;
  }

  function getServiceName(id: number) {
    return services?.find((s) => s.id === id)?.name ?? `Service #${id}`;
  }

  function getServicePrice(id: number) {
    return services?.find((s) => s.id === id)?.price ?? 0;
  }

  async function handleCancel(appt: Appointment) {
    await cancelMutation.mutateAsync(appt.id);
    refetch();
  }

  const activeAppointments = (appointments ?? []).filter((a) =>
    isAppointmentActive(a.status),
  );
  const pastAppointments = (appointments ?? []).filter(
    (a) => !isAppointmentActive(a.status),
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Page header */}
      <section className="bg-card border-b border-border/60 py-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-accent mb-3">
            Your Schedule
          </p>
          <h1 className="font-display text-5xl font-bold">My Appointments</h1>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Enter your contact info to view and manage your bookings.
          </p>
        </motion.div>
      </section>

      <div className="container mx-auto px-6 py-12 max-w-2xl">
        {/* Search form */}
        <form
          onSubmit={handleSearch}
          className="bg-card border border-border/60 rounded-sm p-6 mb-8"
          data-ocid="appointment-lookup-form"
        >
          <div className="space-y-3">
            <Label htmlFor="contact-search" className="text-sm font-medium">
              Phone or Email
            </Label>
            <div className="flex gap-3">
              <Input
                id="contact-search"
                placeholder="Enter the contact you used to book"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="bg-background border-border/60 focus:border-accent h-11 flex-1"
                data-ocid="contact-search-input"
              />
              <Button
                type="submit"
                disabled={!contact.trim() || isLoading}
                className="bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-6 transition-smooth shrink-0"
                data-ocid="search-appointments-btn"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </form>

        {/* Results */}
        <AnimatePresence mode="wait">
          {!hasSearched && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
              data-ocid="lookup-idle-state"
            >
              <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-4">
                <Scissors className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">
                Enter your phone or email above to find your appointments
              </p>
            </motion.div>
          )}

          {hasSearched && isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="space-y-4">
                {["lk1", "lk2"].map((k) => (
                  <div
                    key={k}
                    className="h-32 bg-card rounded-sm animate-pulse"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {hasSearched && !isLoading && (appointments ?? []).length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 flex flex-col items-center gap-4"
              data-ocid="no-appointments"
            >
              <div className="w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center">
                <Inbox className="w-7 h-7 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  No appointments found
                </h3>
                <p className="text-muted-foreground text-sm">
                  No bookings found for{" "}
                  <span className="text-foreground font-medium">
                    {searchValue}
                  </span>
                  .
                </p>
              </div>
              <Button
                type="button"
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90 h-10 px-6 transition-smooth"
                data-ocid="no-appts-book-cta"
              >
                <a href="/book">Book an Appointment</a>
              </Button>
            </motion.div>
          )}

          {hasSearched && !isLoading && (appointments ?? []).length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
              data-ocid="appointments-list"
            >
              {activeAppointments.length > 0 && (
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 flex items-center gap-2">
                    Upcoming
                    <Badge className="bg-accent/20 text-accent border border-accent/30 text-xs">
                      {activeAppointments.length}
                    </Badge>
                  </h2>
                  <div className="space-y-3">
                    <AnimatePresence>
                      {activeAppointments.map((appt) => (
                        <AppointmentCard
                          key={appt.id}
                          appt={appt}
                          barberName={getBarberName(appt.barberId)}
                          serviceName={getServiceName(appt.serviceId)}
                          servicePrice={getServicePrice(appt.serviceId)}
                          onCancel={() => handleCancel(appt)}
                          isCancelling={cancelMutation.isPending}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              )}

              {pastAppointments.length > 0 && (
                <div>
                  <h2 className="font-display text-xl font-bold mb-4 text-muted-foreground">
                    Cancelled
                  </h2>
                  <div className="space-y-3">
                    {pastAppointments.map((appt) => (
                      <AppointmentCard
                        key={appt.id}
                        appt={appt}
                        barberName={getBarberName(appt.barberId)}
                        serviceName={getServiceName(appt.serviceId)}
                        servicePrice={getServicePrice(appt.serviceId)}
                        onCancel={() => {}}
                        isCancelling={false}
                        cancelled
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeAppointments.length === 0 &&
                pastAppointments.length > 0 && (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/40 rounded-sm px-4 py-3 border border-border/40">
                    <AlertCircle className="w-4 h-4 shrink-0 text-accent/60" />
                    All your bookings have been cancelled.{" "}
                    <a
                      href="/book"
                      className="text-accent underline underline-offset-2"
                    >
                      Book again
                    </a>
                  </div>
                )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
