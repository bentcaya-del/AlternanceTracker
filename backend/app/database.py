from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# base SQLite locale, le fichier se cree tout seul au premier lancement
SQLALCHEMY_DATABASE_URL = "sqlite:///./alternance_tracker.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    # une session de DB par requete, fermee une fois la requete finie
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
