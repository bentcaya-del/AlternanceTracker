import { useEffect, useState } from "react";
import api, { STATUSES } from "../api";
import ApplicationCard from "../components/ApplicationCard";
import AddApplicationForm from "../components/AddApplicationForm";

export default function BoardPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications() {
    setLoading(true);
    try {
      const res = await api.get("/applications");
      setApplications(res.data);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(form) {
    const payload = { ...form };
    if (!payload.url) delete payload.url;
    if (!payload.source) delete payload.source;
    if (!payload.notes) delete payload.notes;
    const res = await api.post("/applications", payload);
    setApplications((apps) => [res.data, ...apps]);
  }

  async function handleDelete(id) {
    await api.delete(`/applications/${id}`);
    setApplications((apps) => apps.filter((a) => a.id !== id));
  }

  // appele quand on choisit un nouveau statut dans le menu deroulant d'une carte
  async function handleStatusChange(id, newStatus) {
    setApplications((apps) =>
      apps.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
    );

    try {
      await api.patch(`/applications/${id}`, { status: newStatus });
    } catch {
      // si la requete echoue, on recharge pour revenir au bon etat
      loadApplications();
    }
  }

  if (loading) return <div className="page-loading">Chargement...</div>;

  return (
    <div className="board-page">
      <div className="board-header">
        <h1>Mes candidatures</h1>
        <button onClick={() => setShowForm(true)}>+ Ajouter une candidature</button>
      </div>

      <div className="board">
        {STATUSES.map((status) => {
          const items = applications.filter((a) => a.status === status.key);
          return (
            <div
              key={status.key}
              className="board-column"
              style={{ borderTopColor: status.color }}
            >
              <div className="board-column-header">
                <span>{status.label}</span>
                <span className="badge">{items.length}</span>
              </div>
              <div className="board-column-body">
                {items.map((application) => (
                  <ApplicationCard
                    key={application.id}
                    application={application}
                    onDelete={handleDelete}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {showForm && <AddApplicationForm onAdd={handleAdd} onClose={() => setShowForm(false)} />}
    </div>
  );
}
