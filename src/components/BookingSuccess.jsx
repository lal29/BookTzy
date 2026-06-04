function BookingSuccess({ bookingResult, onDone }) {
  const formattedDate = new Date(bookingResult.datetime).toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );
  const formattedTime = new Date(bookingResult.datetime).toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    },
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl mx-auto">
      <div className="w-12 h-12 rounded-full bg-gray-900 flex items-center justify-center mb-4">
        <span className="text-white text-xl">✓</span>
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-1">
        You're all booked, {bookingResult.patient}!
      </h1>

      <p className="text-gray-500 text-sm mb-6">
        A confirmation has been sent to your account.
      </p>
      <div className="border-t border-gray-100 pt-4 space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Service</span>
          <span className="text-gray-900 font-medium">
            {bookingResult.service}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Location</span>
          <span className="text-gray-900 font-medium">
            {bookingResult.location}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Date</span>
          <span className="text-gray-900 font-medium">{formattedDate}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Time</span>
          <span className="text-gray-900 font-medium">{formattedTime}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Status</span>
          <span className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full capitalize">
            {bookingResult.status}
          </span>
        </div>
      </div>
      <button
        onClick={onDone}
        className="w-full mt-6 py-3 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition-all cursor-pointer"
      >
        Done
      </button>
    </div>
  );
}

export default BookingSuccess;
