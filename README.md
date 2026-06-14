# AlternanceTracker

Petite app pour suivre mes candidatures d'alternance (j'en avais marre du tableur).

## Ça fait quoi

- Un tableau Kanban : les candidatures sont rangées par colonnes (À postuler, Postulé, Entretien, Refusé, Offre), on change le statut via un menu déroulant sur chaque carte
- Compte + connexion (JWT)

## Stack

- Backend : Python / FastAPI / SQLite
- Frontend : React + Vite

## Lancer en local

Backend :

```bash
cd backend
python -m venv .venv
.venv/Scripts/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Frontend :

```bash
cd frontend
npm install
npm run dev
```

Puis ouvrir http://localhost:5173 (l'API tourne sur le port 8000).

## Structure

```
backend/      # API FastAPI
frontend/     # React + Vite
```

## TODO / idées

- drag & drop pour changer le statut d'une candidature directement entre les colonnes
- page stats (nombre de candidatures, taux d'entretien/offre, candidatures par semaine)
- extension Chrome pour ajouter une offre en un clic depuis LinkedIn/Indeed/etc.
- rappels pour les candidatures sans réponse depuis X jours
- déployer (Render + Vercel ?)
