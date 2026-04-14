import Types "../types/barbershop";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  let BUSINESS_HOURS : [Text] = ["9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

  let SEED_BARBERS : [Types.Barber] = [
    { id = 1; name = "Marcus"; specialty = "Classic Cuts"; bio = "Master of timeless cuts with over 10 years of experience." },
    { id = 2; name = "DeShawn"; specialty = "Fade Specialist"; bio = "Precision fades and sharp lines are his signature." },
    { id = 3; name = "Valentina"; specialty = "Beard Artistry"; bio = "Transforms beards into works of art." },
    { id = 4; name = "Kai"; specialty = "Modern Styles"; bio = "Cutting-edge techniques for the contemporary look." },
  ];

  let SEED_SERVICES : [Types.Service] = [
    { id = 1; name = "Classic Haircut"; price = 25; durationMinutes = 30 },
    { id = 2; name = "Beard Trim & Shape"; price = 20; durationMinutes = 20 },
    { id = 3; name = "Wash + Cut"; price = 40; durationMinutes = 50 },
    { id = 4; name = "Specialty Style"; price = 55; durationMinutes = 60 },
  ];

  public func seedBarbers(barbers : List.List<Types.Barber>) {
    if (barbers.size() == 0) {
      for (b in SEED_BARBERS.values()) {
        barbers.add(b);
      };
    };
  };

  public func seedServices(services : List.List<Types.Service>) {
    if (services.size() == 0) {
      for (s in SEED_SERVICES.values()) {
        services.add(s);
      };
    };
  };

  public func getBarbers(barbers : List.List<Types.Barber>) : [Types.Barber] {
    barbers.toArray();
  };

  public func getBarber(
    barbers : List.List<Types.Barber>,
    id : Types.BarberId,
  ) : ?Types.Barber {
    barbers.find(func(b) { b.id == id });
  };

  public func getServices(services : List.List<Types.Service>) : [Types.Service] {
    services.toArray();
  };

  public func getService(
    services : List.List<Types.Service>,
    id : Types.ServiceId,
  ) : ?Types.Service {
    services.find(func(s) { s.id == id });
  };

  public func isSlotTaken(
    appointments : List.List<Types.Appointment>,
    barberId : Types.BarberId,
    date : Text,
    hour : Text,
  ) : Bool {
    switch (appointments.find(func(a) {
      a.barberId == barberId and a.date == date and a.hour == hour and a.status == #active
    })) {
      case (?_) true;
      case null false;
    };
  };

  public func getAvailableSlots(
    appointments : List.List<Types.Appointment>,
    barberId : Types.BarberId,
    date : Text,
  ) : [Text] {
    BUSINESS_HOURS.filter(func(h) {
      not isSlotTaken(appointments, barberId, date, h)
    });
  };

  public func bookAppointment(
    appointments : List.List<Types.Appointment>,
    nextId : Nat,
    req : Types.BookRequest,
    barbers : List.List<Types.Barber>,
    services : List.List<Types.Service>,
  ) : Types.BookResult {
    switch (getBarber(barbers, req.barberId)) {
      case null { return #invalidBarber("Barber not found with id " # req.barberId.toText()) };
      case (?_) {};
    };
    switch (getService(services, req.serviceId)) {
      case null { return #invalidService("Service not found with id " # req.serviceId.toText()) };
      case (?_) {};
    };
    if (isSlotTaken(appointments, req.barberId, req.date, req.hour)) {
      return #conflict("Barber is already booked on " # req.date # " at " # req.hour);
    };
    let appointment : Types.Appointment = {
      id = nextId;
      barberId = req.barberId;
      serviceId = req.serviceId;
      customerName = req.customerName;
      customerContact = req.customerContact;
      date = req.date;
      hour = req.hour;
      status = #active;
      createdAt = Time.now();
    };
    appointments.add(appointment);
    #ok(appointment);
  };

  public func cancelAppointment(
    appointments : List.List<Types.Appointment>,
    id : Types.AppointmentId,
  ) : Types.CancelResult {
    switch (appointments.findIndex(func(a) { a.id == id })) {
      case null { #notFound("Appointment not found with id " # id.toText()) };
      case (?idx) {
        let appt = appointments.at(idx);
        appointments.put(idx, { appt with status = #cancelled });
        #ok;
      };
    };
  };

  public func getAppointmentsByCustomer(
    appointments : List.List<Types.Appointment>,
    customerContact : Text,
  ) : [Types.Appointment] {
    appointments.filter(func(a) { a.customerContact == customerContact }).toArray();
  };
};
