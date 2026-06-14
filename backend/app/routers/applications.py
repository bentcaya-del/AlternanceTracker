from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import auth, models, schemas
from ..database import get_db

router = APIRouter(prefix="/applications", tags=["applications"])


@router.get("", response_model=list[schemas.ApplicationOut])
def list_applications(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    return (
        db.query(models.Application)
        .filter(models.Application.owner_id == current_user.id)
        .order_by(models.Application.created_at.desc())
        .all()
    )


@router.post(
    "", response_model=schemas.ApplicationOut, status_code=status.HTTP_201_CREATED
)
def create_application(
    app_in: schemas.ApplicationCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    if app_in.status not in schemas.ALLOWED_STATUSES:
        raise HTTPException(
            status_code=400, detail=f"Invalid status. Allowed: {schemas.ALLOWED_STATUSES}"
        )

    application = models.Application(**app_in.model_dump(), owner_id=current_user.id)
    db.add(application)
    db.commit()
    db.refresh(application)
    return application


@router.get("/stats", response_model=schemas.StatsOut)
def get_stats(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    applications = (
        db.query(models.Application)
        .filter(models.Application.owner_id == current_user.id)
        .all()
    )

    total = len(applications)

    # je compte combien de candidatures j'ai pour chaque statut
    by_status_counts = {}
    for s in schemas.ALLOWED_STATUSES:
        by_status_counts[s] = 0
    for application in applications:
        by_status_counts[application.status] += 1

    by_status = []
    for s, c in by_status_counts.items():
        by_status.append(schemas.StatusCount(status=s, count=c))

    # candidatures par semaine, sur les 8 dernieres semaines
    # (annee + numero de semaine pour pouvoir regrouper facilement)
    now = datetime.now(timezone.utc)
    weeks = {}
    for i in range(7, -1, -1):
        week_key = (now - timedelta(weeks=i)).strftime("%Y-W%W")
        weeks[week_key] = 0

    for application in applications:
        created = application.created_at
        if created.tzinfo is None:
            created = created.replace(tzinfo=timezone.utc)
        week_key = created.strftime("%Y-W%W")
        if week_key in weeks:
            weeks[week_key] += 1

    per_week = []
    for w, c in weeks.items():
        per_week.append(schemas.WeeklyCount(week=w, count=c))

    # taux de conversion = part des candidatures qui sont au moins arrivees a l'entretien
    interview_or_better = 0
    for application in applications:
        if application.status in ("entretien", "offre"):
            interview_or_better += 1

    if total > 0:
        conversion_rate = interview_or_better / total
    else:
        conversion_rate = 0.0

    return schemas.StatsOut(
        total=total,
        by_status=by_status,
        per_week=per_week,
        conversion_rate=round(conversion_rate, 3),
    )


@router.patch("/{application_id}", response_model=schemas.ApplicationOut)
def update_application(
    application_id: int,
    app_in: schemas.ApplicationUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    application = (
        db.query(models.Application)
        .filter(
            models.Application.id == application_id,
            models.Application.owner_id == current_user.id,
        )
        .first()
    )
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")

    update_data = app_in.model_dump(exclude_unset=True)
    if "status" in update_data and update_data["status"] not in schemas.ALLOWED_STATUSES:
        raise HTTPException(
            status_code=400, detail=f"Invalid status. Allowed: {schemas.ALLOWED_STATUSES}"
        )

    for field, value in update_data.items():
        setattr(application, field, value)

    db.commit()
    db.refresh(application)
    return application


@router.delete("/{application_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_application(
    application_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user),
):
    application = (
        db.query(models.Application)
        .filter(
            models.Application.id == application_id,
            models.Application.owner_id == current_user.id,
        )
        .first()
    )
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")

    db.delete(application)
    db.commit()
