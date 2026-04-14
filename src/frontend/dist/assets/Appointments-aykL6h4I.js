import { c as createLucideIcon, u as useQueryClient, r as reactExports, j as jsxRuntimeExports, S as Scissors, C as Clock, a as cn } from "./index-CmNAkEvB.js";
import { B as Badge, X } from "./badge-CXJqpIwo.js";
import { b as useActor, c as useQuery, d as createActor, A as AppointmentStatus, u as useBarbers, a as useServices, B as Button } from "./use-services-4OTO3yjY.js";
import { u as useMutation, L as Label, I as Input, b as CircleAlert, C as CircleCheck, U as User, a as Calendar } from "./label-DrP4beH5.js";
import { m as motion } from "./proxy-BAavTr7x.js";
import { A as AnimatePresence } from "./index-ChbXS2Kw.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
];
const Ban = createLucideIcon("ban", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12", key: "o97t9d" }],
  [
    "path",
    {
      d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
      key: "oot6mr"
    }
  ]
];
const Inbox = createLucideIcon("inbox", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function mapStatus(status) {
  return status === AppointmentStatus.active ? { active: null } : { cancelled: null };
}
function useMyAppointments(contact) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["my-appointments", contact],
    queryFn: async () => {
      if (!actor || !contact.trim()) return [];
      const results = await actor.getAppointmentsByCustomer(contact);
      return results.map((a) => ({
        id: Number(a.id),
        barberId: Number(a.barberId),
        serviceId: Number(a.serviceId),
        customerName: a.customerName,
        customerContact: a.customerContact,
        date: a.date,
        hour: a.hour,
        status: mapStatus(a.status),
        createdAt: a.createdAt
      }));
    },
    enabled: !!actor && !isFetching && contact.trim().length > 0,
    staleTime: 0
  });
}
function useCancelAppointment() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not available");
      const result = await actor.cancelAppointment(BigInt(id));
      if (result.__kind__ === "ok") {
        return { ok: null };
      }
      return { notFound: result.notFound };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-appointments"] });
      queryClient.invalidateQueries({ queryKey: ["available-slots"] });
    }
  });
}
function isAppointmentActive(status) {
  return "active" in status;
}
function AppointmentCard({
  appt,
  barberName,
  serviceName,
  servicePrice,
  onCancel,
  isCancelling,
  cancelled
}) {
  const [confirming, setConfirming] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.22 },
      className: cn(
        "bg-card border rounded-sm p-5 transition-smooth",
        cancelled ? "border-border/40 opacity-60" : "border-border/60 hover:border-accent/30"
      ),
      "data-ocid": `appointment-${appt.id}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground", children: serviceName }),
            cancelled ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "secondary",
                className: "text-xs text-muted-foreground bg-muted/60 border-border/60 flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "w-3 h-3" }),
                  " Cancelled"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs bg-accent/10 text-accent border border-accent/30 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
              " Confirmed"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-accent/70 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: barberName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 text-accent/70 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: appt.date })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-accent/70 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: appt.hour })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "w-3.5 h-3.5 text-accent/70 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-accent font-medium", children: [
                "$",
                servicePrice
              ] })
            ] })
          ] })
        ] }),
        !cancelled && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: confirming ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 items-end", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Cancel this booking?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                variant: "outline",
                onClick: () => setConfirming(false),
                className: "h-8 px-3 border-border/60 text-xs",
                "data-ocid": `cancel-no-${appt.id}`,
                children: "No"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                size: "sm",
                disabled: isCancelling,
                onClick: onCancel,
                className: "h-8 px-3 bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs transition-smooth",
                "data-ocid": `cancel-yes-${appt.id}`,
                children: isCancelling ? "…" : "Yes, cancel"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "ghost",
            onClick: () => setConfirming(true),
            className: "text-muted-foreground hover:text-destructive h-8 w-8 p-0",
            "aria-label": "Cancel appointment",
            "data-ocid": `cancel-trigger-${appt.id}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        ) })
      ] })
    }
  );
}
function Appointments() {
  const [contact, setContact] = reactExports.useState("");
  const [searchValue, setSearchValue] = reactExports.useState("");
  const [hasSearched, setHasSearched] = reactExports.useState(false);
  const { data: barbers } = useBarbers();
  const { data: services } = useServices();
  const {
    data: appointments,
    isLoading,
    refetch
  } = useMyAppointments(searchValue);
  const cancelMutation = useCancelAppointment();
  function handleSearch(e) {
    e.preventDefault();
    if (!contact.trim()) return;
    setSearchValue(contact.trim());
    setHasSearched(true);
  }
  function getBarberName(id) {
    var _a;
    return ((_a = barbers == null ? void 0 : barbers.find((b) => b.id === id)) == null ? void 0 : _a.name) ?? `Barber #${id}`;
  }
  function getServiceName(id) {
    var _a;
    return ((_a = services == null ? void 0 : services.find((s) => s.id === id)) == null ? void 0 : _a.name) ?? `Service #${id}`;
  }
  function getServicePrice(id) {
    var _a;
    return ((_a = services == null ? void 0 : services.find((s) => s.id === id)) == null ? void 0 : _a.price) ?? 0;
  }
  async function handleCancel(appt) {
    await cancelMutation.mutateAsync(appt.id);
    refetch();
  }
  const activeAppointments = (appointments ?? []).filter(
    (a) => isAppointmentActive(a.status)
  );
  const pastAppointments = (appointments ?? []).filter(
    (a) => !isAppointmentActive(a.status)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border/60 py-14 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs tracking-[0.3em] uppercase text-accent mb-3", children: "Your Schedule" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold", children: "My Appointments" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-3 max-w-md mx-auto", children: "Enter your contact info to view and manage your bookings." })
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-6 py-12 max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "form",
        {
          onSubmit: handleSearch,
          className: "bg-card border border-border/60 rounded-sm p-6 mb-8",
          "data-ocid": "appointment-lookup-form",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "contact-search", className: "text-sm font-medium", children: "Phone or Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "contact-search",
                  placeholder: "Enter the contact you used to book",
                  value: contact,
                  onChange: (e) => setContact(e.target.value),
                  className: "bg-background border-border/60 focus:border-accent h-11 flex-1",
                  "data-ocid": "contact-search-input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  disabled: !contact.trim() || isLoading,
                  className: "bg-accent text-accent-foreground hover:bg-accent/90 h-11 px-6 transition-smooth shrink-0",
                  "data-ocid": "search-appointments-btn",
                  children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" })
                }
              )
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        !hasSearched && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "text-center py-16",
            "data-ocid": "lookup-idle-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Scissors, { className: "w-7 h-7 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Enter your phone or email above to find your appointments" })
            ]
          },
          "idle"
        ),
        hasSearched && isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["lk1", "lk2"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-32 bg-card rounded-sm animate-pulse"
              },
              k
            )) })
          },
          "loading"
        ),
        hasSearched && !isLoading && (appointments ?? []).length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            className: "text-center py-16 flex flex-col items-center gap-4",
            "data-ocid": "no-appointments",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted/60 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Inbox, { className: "w-7 h-7 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2", children: "No appointments found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
                  "No bookings found for",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: searchValue }),
                  "."
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  asChild: true,
                  className: "bg-accent text-accent-foreground hover:bg-accent/90 h-10 px-6 transition-smooth",
                  "data-ocid": "no-appts-book-cta",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/book", children: "Book an Appointment" })
                }
              )
            ]
          },
          "empty"
        ),
        hasSearched && !isLoading && (appointments ?? []).length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0 },
            className: "space-y-8",
            "data-ocid": "appointments-list",
            children: [
              activeAppointments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl font-bold mb-4 flex items-center gap-2", children: [
                  "Upcoming",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/20 text-accent border border-accent/30 text-xs", children: activeAppointments.length })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: activeAppointments.map((appt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AppointmentCard,
                  {
                    appt,
                    barberName: getBarberName(appt.barberId),
                    serviceName: getServiceName(appt.serviceId),
                    servicePrice: getServicePrice(appt.serviceId),
                    onCancel: () => handleCancel(appt),
                    isCancelling: cancelMutation.isPending
                  },
                  appt.id
                )) }) })
              ] }),
              pastAppointments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-bold mb-4 text-muted-foreground", children: "Cancelled" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pastAppointments.map((appt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  AppointmentCard,
                  {
                    appt,
                    barberName: getBarberName(appt.barberId),
                    serviceName: getServiceName(appt.serviceId),
                    servicePrice: getServicePrice(appt.serviceId),
                    onCancel: () => {
                    },
                    isCancelling: false,
                    cancelled: true
                  },
                  appt.id
                )) })
              ] }),
              activeAppointments.length === 0 && pastAppointments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground bg-muted/40 rounded-sm px-4 py-3 border border-border/40", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 shrink-0 text-accent/60" }),
                "All your bookings have been cancelled.",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "/book",
                    className: "text-accent underline underline-offset-2",
                    children: "Book again"
                  }
                )
              ] })
            ]
          },
          "results"
        )
      ] })
    ] })
  ] });
}
export {
  Appointments as default
};
