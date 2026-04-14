import { c as createLucideIcon, u as useQueryClient, r as reactExports, j as jsxRuntimeExports, S as Scissors, C as Clock, P as Phone, a as cn } from "./index-CmNAkEvB.js";
import { b as useActor, c as useQuery, d as createActor, A as AppointmentStatus, u as useBarbers, a as useServices, B as Button } from "./use-services-4OTO3yjY.js";
import { u as useMutation, C as CircleCheck, U as User, a as Calendar, L as Label, I as Input, b as CircleAlert } from "./label-DrP4beH5.js";
import { m as motion } from "./proxy-BAavTr7x.js";
import { A as AnimatePresence } from "./index-ChbXS2Kw.js";
import { C as ChevronLeft, a as ChevronRight } from "./chevron-right-CFtiT_4j.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode);
function useAvailableSlots(barberId, date) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["available-slots", barberId, date],
    queryFn: async () => {
      if (!actor || !barberId || !date) return [];
      return actor.getAvailableSlots(BigInt(barberId), date);
    },
    enabled: !!actor && !isFetching && !!barberId && !!date,
    staleTime: 0
  });
}
function useBookAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Backend not available");
      const result = await actor.bookAppointment({
        customerName: req.customerName,
        customerContact: req.customerContact,
        date: req.date,
        hour: req.hour,
        serviceId: BigInt(req.serviceId),
        barberId: BigInt(req.barberId)
      });
      if (result.__kind__ === "ok") {
        const a = result.ok;
        const appt = {
          id: Number(a.id),
          barberId: Number(a.barberId),
          serviceId: Number(a.serviceId),
          customerName: a.customerName,
          customerContact: a.customerContact,
          date: a.date,
          hour: a.hour,
          status: a.status === AppointmentStatus.active ? { active: null } : { cancelled: null },
          createdAt: a.createdAt
        };
        return { ok: appt };
      }
      if (result.__kind__ === "conflict") {
        return { conflict: result.conflict };
      }
      if (result.__kind__ === "invalidBarber") {
        return { invalidBarber: result.invalidBarber };
      }
      return { invalidService: result.invalidService };
    },
    onSuccess: (_, req) => {
      queryClient.invalidateQueries({
        queryKey: ["available-slots", req.barberId, req.date]
      });
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
    }
  });
}
const STEP_LABELS = [
  "Service",
  "Barber",
  "Date & Time",
  "Your Details",
  "Confirm"
];
function ProgressBar({ step }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-10", "data-ocid": "booking-progress", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: STEP_LABELS.map((label, i) => {
    const n = i + 1;
    const done = step > n;
    const active = step === n;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center flex-1 last:flex-none",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "w-8 h-8 rounded-sm flex items-center justify-center text-xs font-bold border transition-smooth",
                  done ? "bg-accent border-accent text-accent-foreground" : active ? "border-accent text-accent bg-accent/10" : "border-border/60 text-muted-foreground"
                ),
                children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : n
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-xs hidden sm:inline transition-smooth",
                  active ? "text-accent" : "text-muted-foreground"
                ),
                children: label
              }
            )
          ] }),
          i < STEP_LABELS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px mx-2 mb-4 sm:mb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "h-full transition-smooth",
                step > n ? "bg-accent" : "bg-border/60"
              )
            }
          ) })
        ]
      },
      label
    );
  }) }) });
}
function ServiceCard({
  service,
  selected,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `service-card-${service.id}`,
      className: cn(
        "w-full text-left bg-card border rounded-sm p-5 transition-smooth hover:border-accent/40 group",
        selected ? "border-accent bg-accent/5" : "border-border/60"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: service.name }),
            selected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-accent" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            service.durationMinutes,
            " min session"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "text-2xl font-bold font-display transition-smooth",
              selected ? "text-accent" : "text-muted-foreground"
            ),
            children: [
              "$",
              service.price
            ]
          }
        )
      ] })
    }
  );
}
function BarberCard({
  barber,
  selected,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": `barber-card-${barber.id}`,
      className: cn(
        "w-full text-left bg-card border rounded-sm p-5 transition-smooth hover:border-accent/40 group",
        selected ? "border-accent bg-accent/5" : "border-border/60"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "w-12 h-12 rounded-sm flex items-center justify-center shrink-0 border transition-smooth",
              selected ? "bg-accent/20 border-accent text-accent" : "bg-muted/60 border-border/40 text-muted-foreground group-hover:border-accent/30"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold", children: barber.name.split(" ").map((n) => n[0]).join("") })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground", children: barber.name }),
            selected && /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-accent shrink-0" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-accent/80 uppercase tracking-wider mt-0.5", children: barber.specialty }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: barber.bio })
        ] })
      ] })
    }
  );
}
function SummaryRow({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between py-2.5 border-b border-border/40 last:border-none", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-accent/70" }),
      label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: value })
  ] });
}
function Book() {
  const { data: barbers, isLoading: loadingBarbers } = useBarbers();
  const { data: services, isLoading: loadingServices } = useServices();
  const [step, setStep] = reactExports.useState(1);
  const [selectedService, setSelectedService] = reactExports.useState(null);
  const [selectedBarber, setSelectedBarber] = reactExports.useState(null);
  const [selectedDate, setSelectedDate] = reactExports.useState("");
  const [selectedSlot, setSelectedSlot] = reactExports.useState("");
  const [customerName, setCustomerName] = reactExports.useState("");
  const [customerContact, setCustomerContact] = reactExports.useState("");
  const [bookedAppointment, setBookedAppointment] = reactExports.useState(null);
  const [conflictError, setConflictError] = reactExports.useState(null);
  const { data: slots, isLoading: loadingSlots } = useAvailableSlots(
    (selectedBarber == null ? void 0 : selectedBarber.id) ?? null,
    selectedDate || null
  );
  const bookMutation = useBookAppointment();
  const minDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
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
    "18:00"
  ];
  const canGoNext = (() => {
    if (step === 1) return !!selectedService;
    if (step === 2) return !!selectedBarber;
    if (step === 3) return !!selectedDate && !!selectedSlot;
    if (step === 4)
      return customerName.trim().length > 1 && customerContact.trim().length > 3;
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
      hour: selectedSlot
    });
    if ("ok" in result) {
      setBookedAppointment(result.ok);
    } else if ("conflict" in result) {
      setConflictError(
        `That slot was just taken by someone else. Please go back and choose a different time for ${selectedBarber.name}.`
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
  if (bookedAppointment && selectedService && selectedBarber) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border/60 py-14 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-accent mb-3", children: "Schedule" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold", children: "Book an Appointment" })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-6 py-12 max-w-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.95 },
          animate: { opacity: 1, scale: 1 },
          className: "text-center py-12",
          "data-ocid": "booking-success",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-3", children: "You're booked!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-8 max-w-sm mx-auto", children: [
              "Your appointment is confirmed. Use your contact info on the",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "/appointments",
                  className: "text-accent underline underline-offset-2",
                  children: "My Appointments"
                }
              ),
              " ",
              "page to manage it."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-accent/30 rounded-sm p-5 max-w-sm mx-auto mb-8 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  icon: Scissors,
                  label: "Service",
                  value: selectedService.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  icon: User,
                  label: "Barber",
                  value: selectedBarber.name
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { icon: Calendar, label: "Date", value: selectedDate }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { icon: Clock, label: "Time", value: selectedSlot }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SummaryRow,
                {
                  icon: Phone,
                  label: "Contact",
                  value: customerContact
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  onClick: resetForm,
                  className: "bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-8 transition-smooth",
                  "data-ocid": "book-another-btn",
                  children: "Book Another"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  asChild: true,
                  variant: "outline",
                  className: "border-border/60 hover:border-accent hover:text-accent h-11 px-8 transition-smooth",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/appointments", children: "View My Appointments" })
                }
              )
            ] })
          ]
        }
      ) })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border/60 py-14 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-accent mb-3", children: "Schedule" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold", children: "Book an Appointment" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-md mx-auto", children: "Select your service, barber, and preferred time slot." })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-12 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProgressBar, { step }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            className: "space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-6", children: "Choose a Service" }),
              loadingServices ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["sv1", "sv2", "sv3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-20 bg-card rounded-sm animate-pulse"
                },
                k
              )) }) : (services ?? []).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ServiceCard,
                {
                  service: s,
                  selected: (selectedService == null ? void 0 : selectedService.id) === s.id,
                  onClick: () => setSelectedService(s)
                },
                s.id
              ))
            ]
          },
          "step-1"
        ),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            className: "space-y-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-6", children: "Choose Your Barber" }),
              loadingBarbers ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["br1", "br2", "br3", "br4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-28 bg-card rounded-sm animate-pulse"
                },
                k
              )) }) : (barbers ?? []).map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                BarberCard,
                {
                  barber: b,
                  selected: (selectedBarber == null ? void 0 : selectedBarber.id) === b.id,
                  onClick: () => setSelectedBarber(b)
                },
                b.id
              ))
            ]
          },
          "step-2"
        ),
        step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl font-bold mb-6", children: [
                "Pick Date & Time",
                selectedBarber && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent text-xl font-normal ml-2", children: [
                  "— ",
                  selectedBarber.name
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border/60 rounded-sm p-6 space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "date",
                      className: "flex items-center gap-2 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-accent" }),
                        " Select Date"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "date",
                      type: "date",
                      min: minDate,
                      value: selectedDate,
                      onChange: (e) => {
                        setSelectedDate(e.target.value);
                        setSelectedSlot("");
                      },
                      className: "bg-background border-border/60 focus:border-accent h-11 [color-scheme:dark]",
                      "data-ocid": "date-input"
                    }
                  )
                ] }),
                selectedDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "flex items-center gap-2 text-sm font-medium", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent" }),
                    " Available Time Slots"
                  ] }),
                  loadingSlots ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: [
                    "sl1",
                    "sl2",
                    "sl3",
                    "sl4",
                    "sl5",
                    "sl6",
                    "sl7",
                    "sl8"
                  ].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-10 bg-muted/60 rounded-sm animate-pulse"
                    },
                    k
                  )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "grid grid-cols-4 gap-2",
                        "data-ocid": "time-slots",
                        children: ALL_SLOTS.map((slot) => {
                          const available = (slots == null ? void 0 : slots.includes(slot)) ?? false;
                          const selected = selectedSlot === slot;
                          return /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              disabled: !available,
                              onClick: () => setSelectedSlot(slot),
                              "data-ocid": `slot-${slot}`,
                              className: cn(
                                "h-10 text-sm rounded-sm border font-medium transition-smooth",
                                selected ? "bg-accent border-accent text-accent-foreground" : available ? "bg-background border-border/60 text-foreground hover:border-accent/60 hover:text-accent" : "bg-muted/30 border-border/40 text-muted-foreground/40 cursor-not-allowed line-through"
                              ),
                              children: slot
                            },
                            slot
                          );
                        })
                      }
                    ),
                    (slots ?? []).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-2 text-muted-foreground py-2",
                        "data-ocid": "no-slots",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "No slots available. Please try another day." })
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          },
          "step-3"
        ),
        step === 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-2", children: "Your Details" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "We'll use this to look up your appointment later" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border/60 rounded-sm p-6 space-y-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "cust-name",
                      className: "flex items-center gap-2 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-accent" }),
                        " Full Name"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cust-name",
                      placeholder: "e.g. James Carter",
                      value: customerName,
                      onChange: (e) => setCustomerName(e.target.value),
                      className: "bg-background border-border/60 focus:border-accent h-11",
                      "data-ocid": "customer-name-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "cust-contact",
                      className: "flex items-center gap-2 text-sm font-medium",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-accent" }),
                        " Phone or Email"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cust-contact",
                      placeholder: "e.g. james@email.com or +1 555 0100",
                      value: customerContact,
                      onChange: (e) => setCustomerContact(e.target.value),
                      className: "bg-background border-border/60 focus:border-accent h-11",
                      "data-ocid": "customer-contact-input"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Use this contact on the My Appointments page to manage your booking." })
                ] })
              ] })
            ]
          },
          "step-4"
        ),
        step === 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 30 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -30 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mb-6", children: "Confirm Booking" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-accent/30 rounded-sm p-5 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs uppercase tracking-widest text-accent font-medium mb-3", children: "Booking Summary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SummaryRow,
                  {
                    icon: Scissors,
                    label: "Service",
                    value: (selectedService == null ? void 0 : selectedService.name) ?? ""
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SummaryRow,
                  {
                    icon: User,
                    label: "Barber",
                    value: (selectedBarber == null ? void 0 : selectedBarber.name) ?? ""
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { icon: Calendar, label: "Date", value: selectedDate }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { icon: Clock, label: "Time", value: selectedSlot }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SummaryRow, { icon: User, label: "Name", value: customerName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SummaryRow,
                  {
                    icon: Phone,
                    label: "Contact",
                    value: customerContact
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-3 border-t border-border/40 mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Total" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-accent text-lg", children: [
                    "$",
                    selectedService == null ? void 0 : selectedService.price
                  ] })
                ] })
              ] }),
              conflictError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2 text-destructive bg-destructive/10 border border-destructive/30 rounded-sm p-3 mb-4 text-sm",
                  "data-ocid": "booking-conflict-error",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 shrink-0 mt-0.5" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium mb-0.5", children: "Slot no longer available" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-destructive/80", children: conflictError }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setConflictError(null);
                            setStep(3);
                            setSelectedSlot("");
                          },
                          className: "mt-1 text-destructive underline underline-offset-2 hover:no-underline",
                          children: "Choose another time →"
                        }
                      )
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  disabled: bookMutation.isPending,
                  onClick: handleConfirm,
                  className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 h-12 font-semibold text-base transition-smooth",
                  "data-ocid": "confirm-book-btn",
                  children: bookMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" }),
                    "Booking…"
                  ] }) : "Confirm Booking"
                }
              )
            ]
          },
          "step-5"
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-8 pt-4 border-t border-border/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "ghost",
            onClick: () => {
              setConflictError(null);
              setStep((s) => s - 1);
            },
            disabled: step === 1,
            "data-ocid": "back-btn",
            className: cn(
              "flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth",
              step === 1 && "invisible"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
              "Back"
            ]
          }
        ),
        step < 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            disabled: !canGoNext,
            onClick: () => setStep((s) => s + 1),
            "data-ocid": "next-btn",
            className: "bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-8 transition-smooth disabled:opacity-40",
            children: [
              "Continue ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "ml-1 w-4 h-4" })
            ]
          }
        )
      ] }),
      step > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex flex-wrap gap-2", children: [
        selectedService && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground", children: [
          "📋 ",
          selectedService.name,
          " — $",
          selectedService.price
        ] }),
        selectedBarber && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground", children: [
          "✂️ ",
          selectedBarber.name
        ] }),
        selectedDate && selectedSlot && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs bg-muted rounded-sm px-2 py-1 text-muted-foreground", children: [
          "📅 ",
          selectedDate,
          " at ",
          selectedSlot
        ] })
      ] })
    ] })
  ] });
}
export {
  Book as default
};
