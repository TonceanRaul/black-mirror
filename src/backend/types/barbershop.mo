import Common "common";

module {
  public type BarberId = Common.BarberId;
  public type ServiceId = Common.ServiceId;
  public type AppointmentId = Common.AppointmentId;
  public type Timestamp = Common.Timestamp;

  public type Barber = {
    id : BarberId;
    name : Text;
    specialty : Text;
    bio : Text;
  };

  public type Service = {
    id : ServiceId;
    name : Text;
    price : Nat;
    durationMinutes : Nat;
  };

  public type AppointmentStatus = {
    #active;
    #cancelled;
  };

  public type Appointment = {
    id : AppointmentId;
    barberId : BarberId;
    serviceId : ServiceId;
    customerName : Text;
    customerContact : Text;
    date : Text;
    hour : Text;
    status : AppointmentStatus;
    createdAt : Timestamp;
  };

  public type BookRequest = {
    barberId : BarberId;
    serviceId : ServiceId;
    customerName : Text;
    customerContact : Text;
    date : Text;
    hour : Text;
  };

  public type BookResult = {
    #ok : Appointment;
    #conflict : Text;
    #invalidBarber : Text;
    #invalidService : Text;
  };

  public type CancelResult = {
    #ok;
    #notFound : Text;
  };
};
