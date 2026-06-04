import { useState } from "react";
import { api } from "../api";

function LoginForm({ onSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const inputClass =
    "w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:outline-none focus:border-gray-900";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 w-full max-w-xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Login</h1>
      <div className="space-y-4">
        <input
          required
          className={inputClass}
          value={email}
          type="email"
          placeholder="Email"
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
        <button
          className="w-full bg-gray-900 text-white py-3 rounded-full font-medium hover:bg-gray-700 transition-all mt-2 cursor-pointer"
          onClick={async () => {
            const data = await api.login(email, password);
            if (data.access_token) {
              onSuccess(data.access_token);
            } else {
              setError(data.detail);
            }
          }}
        >
          Login
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>
      <p className="text-sm text-gray-500 mt-4">
        Don't have an account?{" "}
        <a
          href="#"
          className="text-gray-900 font-medium cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onSwitchToRegister();
          }}
        >
          Register
        </a>
      </p>
    </div>
  );
}

export default LoginForm;
