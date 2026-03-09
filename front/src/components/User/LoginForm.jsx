import React, { useState, useContext } from "react";
import { WaterlineContext } from "../../stores/WaterlineContext";
import { useNavigate } from "react-router";

const LoginForm = ({ onClose }) => {
  const { authStore } = useContext(WaterlineContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    error: "",
    loading: false,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
      error: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setForm((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      await authStore.login(form.email, form.password);
      setForm((prev) => ({ ...prev, loading: false }));
      if (onClose) onClose();
      navigate("/play");
    } catch (err) {
      setForm((prev) => ({
        ...prev,
        error: err?.message || "Erreur lors de la connexion",
        loading: false,
      }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="bg-white/95 backdrop-blur-md border border-gray-200 rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm flex flex-col gap-5 animate-fade-in"
      >
        <h2 className="text-2xl font-extrabold mb-2 text-center text-gray-900 tracking-tight">
          Connexion
        </h2>

        <label
          className="text-base font-medium text-gray-700 mb-1"
          htmlFor="login-email"
        >
          Email
          <input
            id="login-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border border-gray-300 rounded-xl p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />
        </label>
        <label
          className="text-base font-medium text-gray-700 mb-1"
          htmlFor="login-password"
        >
          Mot de passe
          <input
            id="login-password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Mot de passe"
            className="border border-gray-300 rounded-xl p-2 mt-2 w-full focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            required
          />
        </label>

        {form.error && (
          <div className="text-red-500 text-sm text-center">{form.error}</div>
        )}

        <div className="flex gap-2 mt-4 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-full font-semibold hover:bg-gray-300 transition"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full font-bold shadow transition"
            disabled={form.loading}
          >
            {form.loading ? "Connexion..." : "Se connecter"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
