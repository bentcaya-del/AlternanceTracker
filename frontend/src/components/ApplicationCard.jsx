import { STATUSES } from "../api";

export default function ApplicationCard({ application, onDelete, onStatusChange }) {
  return (
    <div className="app-card">
      <div className="app-card-header">
        <strong>{application.company}</strong>
        <button
          className="icon-button"
          title="Supprimer"
          onClick={() => onDelete(application.id)}
        >
          ×
        </button>
      </div>
      <div className="app-card-title">{application.title}</div>
      {application.source && <div className="app-card-source">{application.source}</div>}
      {application.url && (
        <a href={application.url} target="_blank" rel="noreferrer" className="app-card-link">
          Voir l'offre ↗
        </a>
      )}
      {application.notes && <p className="app-card-notes">{application.notes}</p>}

      <select
        className="app-card-status"
        value={application.status}
        onChange={(e) => onStatusChange(application.id, e.target.value)}
      >
        {STATUSES.map((status) => (
          <option key={status.key} value={status.key}>
            {status.label}
          </option>
        ))}
      </select>
    </div>
  );
}
