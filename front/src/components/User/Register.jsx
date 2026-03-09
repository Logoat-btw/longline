import React, { useState, useContext } from "react";
import { useNavigate } from "react-router";
import { WaterlineContext } from "../../stores/WaterlineContext";

const RegisterModal = ({ onClose }) => {
  const { authStore } = useContext(WaterlineContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    error: "",
    success: false,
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
      await authStore.register(form.name, form.email, form.password);
      setForm((prev) => ({
        ...prev,
        loading: false,
        success: true,
      }));
      setTimeout(() => navigate("/play"), 1250);
    } catch (err) {
      setForm((prev) => ({
        ...prev,
        error: err?.message || "Erreur lors de l'inscription",
        loading: false,
      }));
    }
  };

  if (form.success) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="bg-yellow-50 rounded-3xl shadow-2xl p-8 w-full max-w-sm flex flex-col items-center border border-yellow-100">
          <p className="mb-4 text-yellow-600 font-bold text-xl text-center">
            Inscription réussie!
          </p>
          <div className="w-12 h-12 mb-2 flex items-center justify-center rounded-full bg-green-100 shadow-inner">
            <svg
              viewBox="0 0 20 20"
              className="w-7 h-7 text-green-500"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M16.707 6.293a1 1 0 010 1.414l-7.414 7.414a1 1 0 01-1.414 0l-3.414-3.414a1 1 0 011.414-1.414l2.707 2.707 6.707-6.707a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <form
        onSubmit={handleSubmit}
        className="bg-white/95 backdrop-blur-md border border-gray-200 rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-sm flex flex-col gap-5 animate-fade-in"
      >
        <h2 className="text-2xl font-extrabold mb-2 text-center text-gray-900 tracking-tight">
          Créer un compte
        </h2>

        <label
          className="text-base font-medium text-gray-700 mb-1"
          htmlFor="register-name"
        >
          Nom
          <input
            id="register-name"
            type="text"
            name="name"
            placeholder="Nom"
            value={form.name}
            onChange={handleChange}
            className="..."
            required
            minLength={2}
          />
        </label>
        <label
          className="text-base font-medium text-gray-700 mb-1"
          htmlFor="register-email"
        >
          Email
          <input
            id="register-email"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="..."
            required
            pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
            title="Adresse email invalide"
          />
        </label>
        <label
          className="text-base font-medium text-gray-700 mb-1"
          htmlFor="register-password"
        >
          Mot de passe
          <input
            id="register-password"
            type="password"
            name="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={handleChange}
            className="..."
            required
            minLength={8}
            pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$"
            title="Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre"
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
            {form.loading ? "Création..." : "Créer"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterModal;
