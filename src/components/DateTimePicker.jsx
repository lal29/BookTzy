function DateTimePicker({
  selectedService,
  selectedLocation,
  selectedDate,
  selectedSlot,
  locations,
  slots,
  isloading,
  onLocationSelect,
  onDateSelect,
  onSlotSelect,
  onBack,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Select a Date & Time
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <select
          value={selectedLocation}
          onChange={(e) => onLocationSelect(e.target.value)}
          className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:border-gray-900"
        >
          <option value="">Select a location</option>
          {locations.map((loc) => (
            <option key={loc.name} value={loc.name}>
              {loc.name} - {loc.address}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => onDateSelect(e.target.value)}
          className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focust:outline-none focus:border-gray-900"
        />

        {isloading && <p>Loading slots...</p>}

        {selectedLocation &&
          selectedDate &&
          slots
            .filter((slot) => slot.available)
            .map((slot) => (
              <div
                key={slot.time}
                onClick={() => {
                  onSlotSelect(slot);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedSlot?.time === slot.time
                    ? "border-gray-900 bg-gray-50"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <p>{slot.time}</p>
              </div>
            ))}
      </div>
    </div>
  );
}

export default DateTimePicker;
