import { useState } from "react";
import { STATUSES } from "../api";

export default function AddApplicationForm({ onAdd, onClose }) {
  const [form, setForm] = useState({
    company: "",
    title: "",
    url: "",
    source: "",
    status: "a_postuler",
    notes: "",
  });
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onAdd(form);
      onClose();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>Nouvelle candidature</h2>

        <label>
          Entreprise
          <input
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            required
          />
        </label>

        <label>
          Poste
          <input value={form.title} onChange={(e) => update("title", e.target.value)} required />
        </label>

        <label>
          Lien de l'offre
          <input value={form.url} onChange={(e) => update("url", e.target.value)} />
        </label>

        <label>
          Source
          <input
            value={form.source}
            onChange={(e) => update("source", e.target.value)}
            placeholder="LinkedIn, Indeed, HelloWork..."
          />
        </label>

        <label>
          Statut
          <select value={form.status} onChange={(e) => update("status", e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Notes
          <textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} rows={3} />
        </label>

        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onClose}>
            Annuler
          </button>
          <button type="submit" disabled={submitting}>
            Ajouter
          </button>
        </div>
      </form>
    </div>
  );
}
