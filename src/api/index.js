const API_URL =
  import.meta.env.VITE_API_URL || "https://booktzy-api.onrender.com";

export const api = {
  baseUrl: API_URL,

  getServices: async () => {
    const services = await fetch(`${API_URL}/api/services`);
    const data = await services.json();

    return data;
  },

  getSlots: async (location, date, serviceId) => {
    const slots = await fetch(
      `${API_URL}/api/appointments/slots?location=${location}&date=${date}&service_id=${serviceId}`,
    );
    const data = await slots.json();

    return data;
  },

  login: async (email, password) => {
    const login = await fetch(`${API_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await login.json();
    return data;
  },

  register: async (first_name, last_name, email, phone, password) => {
    const register = await fetch(`${API_URL}/api/auth/register`, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ first_name, last_name, email, phone, password }),
    });
    const data = await register.json();

    return data;
  },

  bookAppointment: async (service_id, location, appointmentDatetime, token) => {
    const appointment = await fetch(`${API_URL}/api/appointments/book`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        service_id,
        location,
        appointment_datetime: appointmentDatetime,
      }),
    });
    const data = await appointment.json();
    return data;
  },

  getProfile: async (token) => {
    const profile = await fetch(`${API_URL}/api/patients/me`, {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await profile.json();
    return data;
  },

  getLocation: async () => {
    const location = await fetch(`${API_URL}/api/locations`);
    const data = await location.json();
    return data;
  },
};
