import Types "types/barbershop";
import BarbershopLib "lib/barbershop";
import BarbershopApi "mixins/barbershop-api";
import List "mo:core/List";

actor {
  let barbers = List.empty<Types.Barber>();
  let services = List.empty<Types.Service>();
  let appointments = List.empty<Types.Appointment>();
  var nextAppointmentIdValue : Nat = 0;
  let nextAppointmentId = { var value = nextAppointmentIdValue };

  BarbershopLib.seedBarbers(barbers);
  BarbershopLib.seedServices(services);

  include BarbershopApi(barbers, services, appointments, nextAppointmentId);
};
