import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

// contexte pour partager le token et l'utilisateur connecte a toute l'app
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      delete api.defaults.headers.common.Authorization;
      setUser(null);
      setLoading(false);
      return;
    }

    // on ajoute le token a toutes les requetes envoyees par axios
    api.defaults.headers.common.Authorization = `Bearer ${token}`;

    api
      .get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => {
        // token invalide ou expire -> on deconnecte
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  async function login(email, password) {
    // l'API attend un formulaire (pas du JSON) pour /auth/token
    const form = new URLSearchParams();
    form.set("username", email);
    form.set("password", password);
    const res = await api.post("/auth/token", form, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    localStorage.setItem("token", res.data.access_token);
    setToken(res.data.access_token);
  }

  async function register(email, password) {
    await api.post("/auth/register", { email, password });
    await login(email, password);
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
