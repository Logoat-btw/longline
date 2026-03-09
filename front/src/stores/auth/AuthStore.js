import {
  makeAutoObservable,
  runInAction
} from "mobx";
import Auth from "./Auth";

const API_URL = "http://localhost:8000/api/login_check";
const API_ME_URL = "http://localhost:8000/api/users/me";

export default class AuthStore {
  _auth = new Auth();
  _guest = false;
  _loaded = false;

  constructor() {
    makeAutoObservable(this);

    const token = sessionStorage.getItem("jwt_token");

    const guest = sessionStorage.getItem("guest_mode") === "true";
    if (token) {
      this._auth.token = token;
      this.fetchUser();
    } else if (guest) {
      runInAction(() => {
        this._guest = true;
        this._auth.user = {
          name: "Visiteur",
          email: "guest@longline.app",
          roles: ["ROLE_VISITOR"]
        };
      });
    }
  }

  get isLoggedIn() {
    return !!this._auth.token || this._guest;
  }

  get isGuest() {
    return this._guest;
  }

  get loaded() {
    return this._loaded;
  }

  get token() {
    return this._auth.token;
  }

  get user() {
    return this._auth.user;
  }

  async login(email, password) {
    this._loaded = true;
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        }),
      });
      if (!response.ok) throw new Error("Erreur de connexion");
      const data = await response.json();

      runInAction(() => {
        this._auth.token = data.token;
        this._guest = false;
        sessionStorage.setItem("jwt_token", data.token);
        sessionStorage.removeItem("guest_mode");
      });

      await this.fetchUser();

      return true;
    } catch (e) {
      throw e;
    } finally {
      runInAction(() => {
        this._loaded = false;
      });
    }
  }

  async fetchUser() {
    const token = this._auth.token || sessionStorage.getItem("jwt_token");
    if (!token) return;

    const response = await fetch(API_ME_URL, {
      headers: {
        Authorization: "Bearer " + token
      },
    });

    if (response.ok) {
      const user = await response.json();
      runInAction(() => {
        this._auth.user = user;
        sessionStorage.setItem("user_info", JSON.stringify(user));
      });
    } else {
      this.logout();
    }
  }
  async register(name, email, password) {
    const response = await fetch("http://localhost:8000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      }),
    });
    if (!response.ok) {
      let error = "Erreur lors de l'inscription";
      try {
        const data = await response.json();
        if (data && data.error) error = data.error;
      } catch {}
      throw new Error(error);
    }
    await this.login(email, password);
    return true;
  }

  async updateProfile({
    name,
    email,
    password
  }) {
    this._loaded = true;
    try {
      const response = await fetch("http://localhost:8000/api/users/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + this.token,
        },
        body: JSON.stringify({
          name,
          email,
          password: password || undefined,
        }),
      });
      if (!response.ok) throw new Error("Erreur lors de la modification");
      await this.fetchUser();
      return true;
    } catch (e) {
      throw e;
    } finally {
      this._loaded = false;
    }
  }

  async deleteAccount() {
    this._loaded = true;
    try {
      const response = await fetch("http://localhost:8000/api/users/me", {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + this.token,
        },
      });
      if (!response.ok) throw new Error("Erreur lors de la suppression");
      this.logout();
      return true;
    } catch (e) {
      throw e;
    } finally {
      this._loaded = false;
    }
  }

  hydrateFromSession() {
    const token = sessionStorage.getItem("jwt_token");
    if (token) {
      this._auth.token = token;
      const userStr = sessionStorage.getItem("user_info");
      if (userStr) {
        this._auth.user = JSON.parse(userStr);
      }
      this.fetchUser();
    }
  }


  loginAsGuest() {
    this._guest = true;
    this._auth = new Auth({
      user: {
        name: "Visiteur",
        email: "guest@longline.app",
        roles: ["ROLE_VISITOR"]
      },
    });
    sessionStorage.setItem("guest_mode", "true");
    sessionStorage.removeItem("jwt_token");
    sessionStorage.removeItem("user_info");
  }

  logout() {
    this._auth = new Auth({});
    this._guest = false;
    sessionStorage.removeItem("jwt_token");
    sessionStorage.removeItem("user_info");
    sessionStorage.removeItem("guest_mode");
  }
}