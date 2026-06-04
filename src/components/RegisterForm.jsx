import { useState } from "react";
import { api } from "../api";

function RegisterForm({ onSwitchToLogin, onSuccess }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const inputClass =
    "w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:border-gray-900";

  const isFormValid =
    [firstName, lastName, phone, email, password].every(
      (field) => field !== "",
    ) && password === confirmPassword;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">Register</h1>
      <div className="space-y-4">
        <input
          required
          className={inputClass}
          value={firstName}
          type="text"
          placeholder="First Name"
          onChange={(e) => setFirstName(e.target.value)}
        />
        <input
          required
          className={inputClass}
          value={lastName}
          type="text"
          placeholder="Last Name"
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          required
          className={inputClass}
          value={phone}
          type="tel"
          placeholder="Mobile Number"
          onChange={(e) => setPhone(e.target.value)}
        />
        <input
          required
          className={inputClass}
          value={email}
          type="Email"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          className={inputClass}
          value={password}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          required
          className={inputClass}
          value={confirmPassword}
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        {password !== confirmPassword && confirmPassword !== "" && (
          <p className="text-red-500 text-sm">Passwords do not match</p>
        )}

        <button
          disabled={!isFormValid}
          className={`w-full bg-gray-900 text-white py-3 rounded-full font-medium mt-4 transition-all ${
            isFormValid
              ? "bg-gray-900 hover:bg-gray-700 cursor-pointer"
              : "bg-gray-300 cursor-not-allowed"
          }`}
          onClick={async () => {
            const data = await api.register(
              firstName,
              lastName,
              email,
              phone,
              password,
            );

            if (data.access_token) {
              onSuccess(data.access_token);
            } else {
              setError(data.detail);
            }
          }}
        >
          Submit
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      <h1 className="text-sm text-gray-500 mt-4">
        Already have an account?
        <a
          className="text-gray-900 font-medium cursor-pointer"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onSwitchToLogin();
          }}
        >
          {" "}
          Log in
        </a>
      </h1>
    </div>
  );
}

export default RegisterForm;
