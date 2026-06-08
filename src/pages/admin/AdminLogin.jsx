import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaLock, FaUser } from "react-icons/fa";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email === "admin@nextep.com" &&
      password === "admin123"
    ) {
      localStorage.setItem(
        "adminLoggedIn",
        "true"
      );

      navigate("/admin/dashboard");
    } else {
      setError(
        "Invalid Email or Password"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

      <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-xl">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold">
            Nextep Admin
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your dashboard
          </p>

        </div>

        {error && (
          <div className="mb-5 bg-red-100 text-red-700 px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div className="relative">

            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl py-4 pl-12 pr-4"
              required
            />

          </div>

          <div className="relative">

            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl py-4 pl-12 pr-4"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        <div className="mt-6 text-center text-sm text-gray-500">

          <p>
            Demo Email:
            {" "}
            <strong>
              admin@nextep.com
            </strong>
          </p>

          <p>
            Demo Password:
            {" "}
            <strong>
              admin123
            </strong>
          </p>

        </div>

      </div>

    </div>
  );
}