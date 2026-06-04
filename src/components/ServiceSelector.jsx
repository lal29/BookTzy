function ServiceSelector({ services, selectedService, onServiceSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Select a service
      </h2>
      <p className="mb-4">Choose the service you'd like to book</p>
      <div className="space-y-3">
        {services.map((service) => (
          <div
            key={service.id}
            onClick={() => {
              onServiceSelect(service);
            }}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              selectedService?.id === service.id
                ? "border-gray-900 bg-gray-50"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <p>{service.name}</p>
            <p className="text-sm text-gray-500">
              {service.duration_minutes} min
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceSelector;
