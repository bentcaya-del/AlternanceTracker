import axios from "axios";

// l'URL de l'API : en local par defaut, sinon celle definie dans .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
});

// les statuts possibles pour une candidature (utilises dans le board et le formulaire)
export const STATUSES = [
  { key: "a_postuler", label: "À postuler", color: "#64748b" },
  { key: "postule", label: "Postulé", color: "#2563eb" },
  { key: "entretien", label: "Entretien", color: "#d97706" },
  { key: "offre", label: "Offre", color: "#16a34a" },
  { key: "refuse", label: "Refusé", color: "#dc2626" },
];

export default api;
