function ConfirmBooking({
  selectedService,
  selectedLocation,
  selectedDate,
  selectedSlot,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
        Review and confirm
      </h1>

      {/* mobile-only summary */}
      <div className="md:hidden border border-gray-100 rounded-xl p-4 mb-6 space-y-2">
        {selectedService && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Service</span>
            <span className="text-gray-900 font-medium">
              {selectedService.name}
            </span>
          </div>
        )}
        {selectedLocation && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Location</span>
            <span className="text-gray-900 font-medium">
              {selectedLocation}
            </span>
          </div>
        )}
        {selectedDate && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Date</span>
            <span className="text-gray-900 font-medium">
              {new Date(selectedDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        )}
        {selectedSlot && (
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Time</span>
            <span className="text-gray-900 font-medium">
              {new Date(
                `${selectedDate}T${selectedSlot.time}`,
              ).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              })}
            </span>
          </div>
        )}
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-2">More details</h2>
      <p className="text-sm text-gray-500 mb-6">
        Cancellation policy — cancel for free up to 24 hours ahead, otherwise a
        late cancellation fee applies. No-shows will also be charged.
      </p>

      <h2 className="text-lg font-semibold text-gray-900 mb-2">
        Comments or requests
      </h2>
      <div className="flex flex-row items-center justify-between">
        <p className="text-sm text-gray-500">Anything you'd like us to know?</p>
        <button className="w-fit rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 cursor-pointer hover:border-gray-900 hover:text-gray-900 transition-all">
          Add
        </button>
      </div>
    </div>
  );
}

export default ConfirmBooking;
