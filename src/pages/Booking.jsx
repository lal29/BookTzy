import { useState, useEffect } from "react";
import { api } from "../api";
import ServiceSelector from "../components/ServiceSelector";
import DateTimePicker from "../components/DateTimePicker";
import RegisterForm from "../components/RegisterForm";
import LoginForm from "../components/LoginForm";
import ConfirmBooking from "../components/ConfirmBooking";
import BookingSuccess from "../components/BookingSuccess";

import { BUSINESS_NAME, BUSINESS_TAGLINE, TOTAL_STEPS } from "../config";

function Booking() {
  const [profile, setProfile] = useState(null);
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [token, setToken] = useState(null);
  const [isloading, setIsloading] = useState(false);
  const locationDetails = locations.find(
    (loc) => loc.name === selectedLocation,
  );
  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      const data = await api.getServices();
      setServices(data.services);
    };
    fetchServices();
  }, []);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await api.getLocation();
      setLocations(data.locations);
    };
    fetchLocations();
  }, []);

  useEffect(() => {
    if (!selectedLocation || !selectedDate || !selectedService) return;
    const fetchSlots = async () => {
      setIsloading(true);
      const data = await api.getSlots(
        selectedLocation,
        selectedDate,
        selectedService.id,
      );
      setSlots(data.slots);
      setIsloading(false);
    };
    fetchSlots();
  }, [selectedLocation, selectedDate, selectedService]);

  useEffect(() => {
    if (!token) return;
    const fetchProfile = async () => {
      const res = await api.getProfile(token);
      setProfile(res);
    };
    fetchProfile();
  }, [token]);

  useEffect(() => {
    if (step === 3 && token) setStep(4);
  }, [step, token]);

  const handleConfirm = async () => {
    const appointmentDatetime = `${selectedDate}T${selectedSlot.time}`;
    const data = await api.bookAppointment(
      selectedService.id,
      selectedLocation,
      appointmentDatetime,
      token,
    );
    if (data.appointment_id) setBookingResult(data);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/*Top Nav*/}
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex items-center gap-2 text-base">
          <span
            onClick={() => {
              if (!bookingResult && step > 1) {
                setSelectedLocation("");
                setSelectedDate("");
                setSelectedSlot(null);
                setSlots([]);
                setStep(1);
              }
            }}
            className={
              bookingResult
                ? "text-gray-300"
                : step === 1
                  ? "font-semibold text-gray-900 cursor-pointer"
                  : "text-gray-400 cursor-pointer hover:text-gray-900 font-semibold"
            }
          >
            Services ›
          </span>
          <span
            onClick={() => {
              if (
                !bookingResult &&
                (step === 3 || step === "3b" || step === 4)
              ) {
                setSelectedSlot(null);
                setStep(2);
              }
            }}
            className={
              bookingResult
                ? "text-gray-300"
                : step === 2
                  ? "font-semibold text-gray-900 cursor-pointer"
                  : step === 3 || step === "3b" || step === 4
                    ? "text-gray-400 cursor-pointer hover:text-gray-900 font-semibold"
                    : "text-gray-300"
            }
          >
            Time ›
          </span>
          <span
            onClick={() => {
              if (step === 3 || step === "3b") setStep(3);
            }}
            className={
              !bookingResult && (step === 3 || step === "3b")
                ? "font-semibold text-gray-900 cursor-pointer"
                : "text-gray-300"
            }
          >
            Account ›
          </span>
          <span
            className={
              !bookingResult && step === 4
                ? "font-semibold text-gray-900 cursor-pointer"
                : "text-gray-300"
            }
          >
            Confirm
          </span>
        </div>
      </div>
      {/*Main Content*/}
      <div
        className="flex flex-col md:flex-row gap-6 px-6 max-w-5xl mx-auto"
        style={{ height: "calc(100vh - 80px" }}
      >
        {/* left - steps */}
        <div className="flex-1 overflow-y-auto pb-6 [&::-webkit-scrollbar]:hidden">
          {bookingResult && (
            <div className="flex items-center justify-center h-full">
              <BookingSuccess
                bookingResult={bookingResult}
                onDone={() => {
                  setBookingResult(null);
                  setSelectedService(null);
                  setSelectedLocation("");
                  setSelectedDate("");
                  setSelectedSlot(null);
                  setSlots([]);
                  setStep(1);
                }}
              />
            </div>
          )}
          {step === 1 && (
            <ServiceSelector
              services={services}
              selectedService={selectedService}
              onServiceSelect={(service) => {
                setSelectedService(service);
              }}
            />
          )}
          {step === 2 && (
            <DateTimePicker
              selectedService={selectedService}
              selectedLocation={selectedLocation}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              locations={locations}
              slots={slots}
              isloading={isloading}
              onLocationSelect={setSelectedLocation}
              onDateSelect={setSelectedDate}
              onSlotSelect={(slot) => {
                setSelectedSlot(slot);
              }}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && !token && (
            <RegisterForm
              onSwitchToLogin={() => setStep("3b")}
              onSuccess={(token) => {
                localStorage.setItem("token", token);
                setToken(token);
                setStep(4);
              }}
            />
          )}
          {step === "3b" && !token && (
            <LoginForm
              onSuccess={(token) => {
                localStorage.setItem("token", token);
                setToken(token);
                setStep(4);
              }}
              onSwitchToRegister={() => setStep(3)}
            />
          )}
          {!bookingResult && step === 4 && (
            <div>
              <ConfirmBooking
                selectedService={selectedService}
                selectedLocation={selectedLocation}
                selectedDate={selectedDate}
                selectedSlot={selectedSlot}
              />
            </div>
          )}
        </div>

        {/* mobile continue button */}
        {!bookingResult && step !== 3 && step !== "3b" && (
          <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
            <button
              onClick={() => (step === 4 ? handleConfirm() : setStep(step + 1))}
              disabled={
                (step === 1 && !selectedService) ||
                (step === 2 && !selectedSlot)
              }
              className={`w-full py-3 rounded-full text-white text-sm font-medium transition-all ${
                (step === 1 && selectedService) ||
                (step === 2 && selectedSlot) ||
                step === 4
                  ? "bg-gray-900"
                  : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              {step === 4 ? "Confirm" : "Continue →"}
            </button>
          </div>
        )}

        {/* right - summary card */}
        {!bookingResult && (
          <div
            className="hidden md:flex md:flex-col w-full md:w-100 bg-white rounded-2xl shadow-sm p-6 top-6 sticky flex flex-col"
            style={{ height: "calc(100vh - 80px" }}
          >
            <h1 className="text-gray-900 font-bold mb-1">{BUSINESS_NAME}</h1>
            <p className="text-gray-900 text-sm mb-4">{BUSINESS_TAGLINE}</p>
            {!selectedService ? (
              <p className="text-gray-400 text-sm">No services selected</p>
            ) : (
              <div className="border-t border-gray-100 pt-4 space-y-2">
                {selectedService && (
                  <p className="text-white text-sm">
                    <span className="text-gray-400">✓ Service: </span>
                    <span className="text-gray-900">
                      {selectedService.name} -{" "}
                      {selectedService.duration_minutes} min.
                    </span>
                  </p>
                )}
                {selectedLocation && (
                  <p className="text-white text-sm">
                    <span className="text-gray-400">✓ Location: </span>
                    <span className="text-gray-900">
                      {selectedLocation} - {locationDetails?.address}
                    </span>
                  </p>
                )}
                {selectedDate && (
                  <p className="text-white text-sm">
                    <span className="text-gray-400">✓ Date: </span>
                    <span className="text-gray-900">
                      {new Date(selectedDate).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </p>
                )}
                {selectedSlot && selectedDate && (
                  <p className="text-white text-sm">
                    <span className="text-gray-400">✓ Time: </span>
                    <span className="text-gray-900">
                      {new Date(
                        `${selectedDate}T${selectedSlot.time}`,
                      ).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </span>
                  </p>
                )}
              </div>
            )}
            {step !== 3 && step !== "3b" && (
              <div className="mt-auto">
                <button
                  onClick={() =>
                    step === 4 ? handleConfirm() : setStep(step + 1)
                  }
                  className={`w-full mt-6 py-3 rounded-full text-white text-sm font-medium transition-all ${
                    (step === 1 && selectedService) ||
                    (step === 2 && selectedSlot) ||
                    step === 4
                      ? "bg-gray-900 hover:bg-gray-700 cursor-pointer"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  {step === 4 ? "Confirm" : "Continue"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Booking;
