import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models.category import Category
from app.models.user import User
from app.models.exam import Exam
from app.collectors import REGISTERED_COLLECTORS
from app.security.auth import get_password_hash
from app.seeds.seed_data import INITIAL_CATEGORIES

# In-memory SQLite with StaticPool so all connections share the same memory database
TEST_DATABASE_URL = "sqlite://"

engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="session", autouse=True)
def setup_test_db():
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        # Seed categories
        for cat_data in INITIAL_CATEGORIES:
            db.add(Category(**cat_data))
        db.commit()

        # Seed admin & student
        admin = User(
            email="admin@examhub.in",
            hashed_password=get_password_hash("Admin@12345"),
            full_name="ExamHub Administrator",
            is_active=True,
            is_admin=True
        )
        student = User(
            email="student@examhub.in",
            hashed_password=get_password_hash("Student@12345"),
            full_name="Aarav Sharma",
            is_active=True,
            is_admin=False
        )
        db.add(admin)
        db.add(student)
        db.commit()

        # Run collectors into test DB
        for key, collector in REGISTERED_COLLECTORS.items():
            collector.sync_to_db(db)

    finally:
        db.close()
    yield
    Base.metadata.drop_all(bind=engine)

@pytest.fixture
def db_session():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

@pytest.fixture
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()
