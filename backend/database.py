# Location: backend/database.py
import os
from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

# This fetches the URL you defined in your docker-compose.yml
SQLALCHEMY_DATABASE_URL = os.getenv(
    "DATABASE_URL", 
    "postgresql://myuser:mypassword@db:5432/marketplace_db"
)

# Create the engine that talks to the database
engine = create_engine(SQLALCHEMY_DATABASE_URL)

# Create a session maker to talk to the database in our API routes
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# This is the base class all our database models will inherit from
Base = declarative_base()

# A helper function we will use later to get database access
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()