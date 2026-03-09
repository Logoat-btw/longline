import React, { useContext, useEffect, useCallback } from "react";
import { observer } from "mobx-react-lite";
import { WaterlineContext } from "../../stores/WaterlineContext";
import { useNavigate } from "react-router";

const UserProfile = observer(() => {
  const { authStore } = useContext(WaterlineContext);
  const navigate = useNavigate();

  const [state, setState] = React.useState({
    editing: false,
    form: { name: "", email: "", password: "" },
    error: "",
    success: "",
    loading: false,
  });

  useEffect(() => {
    if (authStore.user) {
      setState((s) => ({
        ...s,
        form: {
          name: authStore.user.name || "",
          email: authStore.user.email || "",
          password: "",
        },
      }));
    }
  }, [authStore.user]);

  useEffect(() => {
    if (!authStore.isLoggedIn) {
      navigate("/auth");
    }
  }, [authStore.isLoggedIn, navigate]);

  useEffect(() => {
    if (!authStore.user && !authStore.isGuest) {
      authStore.hydrateFromSession?.();
    }
  }, [authStore, authStore.user]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setState((s) => ({
      ...s,
      form: { ...s.form, [name]: value },
      error: "",
      success: "",
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setState((s) => ({ ...s, loading: true, error: "", success: "" }));
    try {
      await authStore.updateProfile(state.form);
      setState((s) => ({
        ...s,
        success: "Profil modifié !",
        editing: false,
        loading: false,
        form: { ...s.form, password: "" },
      }));
    } catch (err) {
      setState((s) => ({
        ...s,
        error: "Erreur : " + (err?.message || "Modification impossible"),
        loading: false,
      }));
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer votre compte ?"))
      return;
    setState((s) => ({ ...s, loading: true, error: "", success: "" }));
    try {
      await authStore.deleteAccount();
      navigate("/auth");
    } catch (err) {
      setState((s) => ({
        ...s,
        error: "Erreur : " + (err?.message || "Suppression impossible"),
        loading: false,
      }));
    }
  };

  if (!authStore.user) return null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-gray-200 py-10 px-2">
      <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl border border-yellow-100 flex flex-col items-center gap-8 relative overflow-hidden">
        {/* Header Avatar */}
        <div className="w-full h-32 bg-gradient-to-tr from-yellow-400 to-yellow-300 rounded-t-[2.5rem] flex flex-col items-center justify-end relative">
          <button
            onClick={() => navigate("/play")}
            className="absolute top-6 left-6 bg-gray-100 text-gray-700 px-4 py-2 rounded-full shadow hover:bg-gray-200 transition"
          >
            ← Retour
          </button>
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 z-10">
            <div className="rounded-full bg-white p-2 shadow-xl ring-4 ring-yellow-300">
              <div className="rounded-full bg-yellow-400 w-24 h-24 flex items-center justify-center text-5xl font-extrabold text-white select-none">
                {authStore.user.name
                  ? authStore.user.name[0].toUpperCase()
                  : authStore.user.email[0].toUpperCase()}
              </div>
            </div>
          </div>
        </div>
        <div className="h-16"></div>

        {/* Infos principales */}
        <div className="flex flex-col items-center w-full gap-1 mt-2">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">
            {authStore.user.name}
          </h2>
          <span className="text-gray-600 font-medium text-base">
            {authStore.user.email}
          </span>
        </div>

        {/* Alertes */}
        <div className="w-full px-4">
          {state.error && (
            <div className="mb-2 bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg text-center text-sm">
              {state.error}
            </div>
          )}
          {state.success && (
            <div className="mb-2 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-lg text-center text-sm">
              {state.success}
            </div>
          )}
        </div>

        {/* Formulaire */}
        {state.editing ? (
          <form
            className="flex flex-col gap-4 w-full px-4 animate-fadeIn"
            onSubmit={handleUpdate}
          >
            <label
              className="text-sm font-semibold text-gray-700"
              htmlFor="profile-name"
            >
              Nom
              <input
                id="profile-name"
                className="..."
                value={state.form.name}
                name="name"
                placeholder="Nom"
                onChange={handleFormChange}
                required
                minLength={2}
              />
            </label>
            <label
              className="text-sm font-semibold text-gray-700"
              htmlFor="profile-email"
            >
              Email
              <input
                id="profile-email"
                className="..."
                value={state.form.email}
                name="email"
                placeholder="Email"
                type="email"
                onChange={handleFormChange}
                required
                pattern="^[^\s@]+@[^\s@]+\.[^\s@]+$"
                title="Adresse email invalide"
              />
            </label>
            <label
              className="text-sm font-semibold text-gray-700"
              htmlFor="profile-password"
            >
              Mot de passe
              <span className="ml-2 text-gray-400 text-xs">
                (laisser vide pour ne pas changer)
              </span>
              <input
                id="profile-password"
                className="..."
                value={state.form.password}
                name="password"
                placeholder="Mot de passe"
                type="password"
                onChange={handleFormChange}
                minLength={8}
                pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$"
                title="8+ caractères avec majuscule, minuscule et chiffre"
              />
            </label>
            <div className="flex flex-col sm:flex-row gap-2 mt-2 justify-end">
              <button
                type="button"
                className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded-xl font-semibold hover:bg-gray-300 transition"
                onClick={() =>
                  setState((s) => ({
                    ...s,
                    editing: false,
                    error: "",
                    success: "",
                    form: {
                      name: authStore.user.name || "",
                      email: authStore.user.email || "",
                      password: "",
                    },
                  }))
                }
                disabled={state.loading}
              >
                Annuler
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto px-4 py-2 bg-yellow-500 text-white font-semibold rounded-xl hover:bg-yellow-600 transition"
                disabled={state.loading}
              >
                {state.loading ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-3 w-full px-4 animate-fadeIn">
            <button
              className="w-full px-6 py-2 bg-yellow-500 text-white font-bold rounded-2xl shadow hover:bg-yellow-600 transition text-base"
              onClick={() =>
                setState((s) => ({
                  ...s,
                  editing: true,
                  error: "",
                  success: "",
                }))
              }
              disabled={state.loading}
            >
              Modifier mon profil
            </button>
            <button
              className="w-full px-6 py-2 bg-red-500 text-white font-bold rounded-2xl shadow hover:bg-red-600 transition text-base"
              onClick={handleDelete}
              disabled={state.loading}
            >
              Supprimer mon compte
            </button>
            <button
              className="w-full px-6 py-2 bg-gray-500 text-white font-bold rounded-2xl shadow hover:bg-gray-600 transition text-base"
              onClick={() => {
                authStore.logout();
                navigate("/");
              }}
              disabled={state.loading}
            >
              Se déconnecter
            </button>
          </div>
        )}
        <div className="h-8" />
      </div>
    </main>
  );
});

export default UserProfile;
