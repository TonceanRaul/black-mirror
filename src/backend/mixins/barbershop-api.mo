import Types "../types/barbershop";
import BarbershopLib "../lib/barbershop";
import List "mo:core/List";

mixin (
  barbers : List.List<Types.Barber>,
  services : List.List<Types.Service>,
  appointments : List.List<Types.Appointment>,
  nextAppointmentId : { var value : Nat },
) {
  public query func getBarbers() : async [Types.Barber] {
    BarbershopLib.getBarbers(barbers);
  };

  public query func getServices() : async [Types.Service] {
    BarbershopLib.getServices(services);
  };

  public query func getAvailableSlots(barberId : Types.BarberId, date : Text) : async [Text] {
    BarbershopLib.getAvailableSlots(appointments, barberId, date);
  };

  public func bookAppointment(req : Types.BookRequest) : async Types.BookResult {
    nextAppointmentId.value += 1;
    BarbershopLib.bookAppointment(appointments, nextAppointmentId.value, req, barbers, services);
  };

  public func cancelAppointment(id : Types.AppointmentId) : async Types.CancelResult {
    BarbershopLib.cancelAppointment(appointments, id);
  };

  public query func getAppointmentsByCustomer(customerContact : Text) : async [Types.Appointment] {
    BarbershopLib.getAppointmentsByCustomer(appointments, customerContact);
  };
};
