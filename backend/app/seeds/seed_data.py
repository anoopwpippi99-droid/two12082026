import logging
from datetime import date, datetime
from sqlalchemy.orm import Session
from app.database import SessionLocal, Base, engine
from app.models.category import Category
from app.models.user import User
from app.models.exam import Exam
from app.models.syllabus import Syllabus
from app.models.question_paper import QuestionPaper
from app.models.bookmark import Bookmark
from app.security.auth import get_password_hash
from app.collectors import REGISTERED_COLLECTORS

logger = logging.getLogger(__name__)

INITIAL_CATEGORIES = [
    {"name": "SSC", "slug": "ssc", "icon": "Layers", "description": "Staff Selection Commission Central Government Posts", "display_order": 1},
    {"name": "Railway", "slug": "railway", "icon": "Train", "description": "Railway Recruitment Boards (RRB) Technical & Non-Technical", "display_order": 2},
    {"name": "Banking", "slug": "banking", "icon": "Building2", "description": "IBPS, SBI, RBI & Public Sector Banks Recruitment", "display_order": 3},
    {"name": "UPSC", "slug": "upsc", "icon": "Landmark", "description": "Union Public Service Commission Civil Services, NDA & CDS", "display_order": 4},
    {"name": "State PSC", "slug": "state-psc", "icon": "Compass", "description": "State Public Service Commissions (TNPSC, UPPSC, BPSC, etc.)", "display_order": 5},
    {"name": "Defence", "slug": "defence", "icon": "Shield", "description": "Indian Army, Navy, Air Force, AFCAT & Coast Guard", "display_order": 6},
    {"name": "Police", "slug": "police", "icon": "BadgeCheck", "description": "State Police SI, Constables & Paramilitary Central Police", "display_order": 7},
    {"name": "Teaching", "slug": "teaching", "icon": "GraduationCap", "description": "CTET, State TET, UGC NET & KVS/NVS Recruitment", "display_order": 8},
    {"name": "Engineering", "slug": "engineering", "icon": "Cpu", "description": "GATE, ESE (IES), State AE/JE & PSU Recruitment", "display_order": 9},
    {"name": "Medical", "slug": "medical", "icon": "HeartPulse", "description": "NEET PG, AIIMS NORCET & State Medical Officers", "display_order": 10},
    {"name": "Other", "slug": "other", "icon": "Briefcase", "description": "Other National & State Level Competitive Examinations", "display_order": 11},
]

def seed_database():
    """Create all database tables and seed with initial data"""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        print("[*] Seeding Categories...")
        for cat_data in INITIAL_CATEGORIES:
            existing = db.query(Category).filter(Category.slug == cat_data["slug"]).first()
            if not existing:
                cat = Category(**cat_data)
                db.add(cat)
        db.commit()

        print("[*] Seeding Demo Users...")
        # Admin User
        admin = db.query(User).filter(User.email == "admin@examhub.in").first()
        if not admin:
            admin = User(
                email="admin@examhub.in",
                hashed_password=get_password_hash("Admin@12345"),
                full_name="ExamHub Administrator",
                is_active=True,
                is_admin=True
            )
            db.add(admin)

        # Student Demo User
        student = db.query(User).filter(User.email == "student@examhub.in").first()
        if not student:
            student = User(
                email="student@examhub.in",
                hashed_password=get_password_hash("Student@12345"),
                full_name="Aarav Sharma (Aspirant)",
                is_active=True,
                is_admin=False
            )
            db.add(student)
        db.commit()
        db.refresh(student)

        print("[*] Running Registered Ingestion Collectors...")
        for key, collector in REGISTERED_COLLECTORS.items():
            print(f"  -> Running {collector.name}...")
            res = collector.sync_to_db(db)
            print(f"    [OK] {res['message']} (Found: {res['items_found']}, Updated: {res['items_updated']})")

        # Add additional Defence and Teaching sample examinations
        defence_cat = db.query(Category).filter(Category.slug == "defence").first()
        if defence_cat:
            afcat = db.query(Exam).filter(Exam.slug == "afcat-2-2026").first()
            if not afcat:
                afcat = Exam(
                    name="Air Force Common Admission Test (AFCAT 02/2026)",
                    short_name="AFCAT 2 2026",
                    slug="afcat-2-2026",
                    organization="Indian Air Force (IAF)",
                    category_id=defence_cat.id,
                    description="Admission Test for Flying Branch and Ground Duty (Technical and Non-Technical) Branches in Indian Air Force.",
                    exam_level="National",
                    exam_type="Recruitment",
                    notification_date=date(2026, 5, 25),
                    application_start_date=date(2026, 5, 30),
                    application_end_date=date(2026, 6, 28),
                    exam_date=date(2026, 8, 23), # 11 days away relative to Aug 12, 2026
                    exam_date_status="ANNOUNCED",
                    expected_exam_text="August 23 & 24, 2026",
                    admit_card_date=date(2026, 8, 10),
                    official_website="https://afcat.cdac.in",
                    application_url="https://afcat.cdac.in/afcatreg/",
                    notification_url="https://afcat.cdac.in/AFCAT/assets/images/news/Detailed_Advt_AFCAT_02_2026.pdf",
                    eligibility="Graduates (minimum 3-year degree) with 60% marks and 50% in Math & Physics at 10+2 level.",
                    age_limit="20 to 24 years (Flying), 20 to 26 years (Ground Duty)",
                    education_qualification="Graduate Degree in any discipline with Math & Physics in 10+2",
                    application_fee={"All Candidates": "₹550 + GST"},
                    source_url="https://afcat.cdac.in",
                    source_name="Indian Air Force Official Portal",
                    source_type="OFFICIAL",
                    is_featured=True,
                    total_vacancies="304 Posts"
                )
                db.add(afcat)

        teaching_cat = db.query(Category).filter(Category.slug == "teaching").first()
        if teaching_cat:
            ctet = db.query(Exam).filter(Exam.slug == "ctet-dec-2026").first()
            if not ctet:
                ctet = Exam(
                    name="Central Teacher Eligibility Test (CTET December 2026)",
                    short_name="CTET Dec 2026",
                    slug="ctet-dec-2026",
                    organization="Central Board of Secondary Education (CBSE)",
                    category_id=teaching_cat.id,
                    description="National eligibility test for appointment as teachers in Central Government schools (KVS, NVS, Central Tibetan Schools, etc.).",
                    exam_level="National",
                    exam_type="Eligibility",
                    notification_date=date(2026, 9, 5),
                    application_start_date=date(2026, 9, 10),
                    application_end_date=date(2026, 10, 12),
                    exam_date=date(2026, 12, 13),
                    exam_date_status="EXPECTED",
                    expected_exam_text="December 13, 2026",
                    official_website="https://ctet.nic.in",
                    application_url="https://ctet.nic.in/apply",
                    notification_url="https://ctet.nic.in/document/information-bulletin-dec-2026.pdf",
                    eligibility="Senior Secondary with at least 50% marks and 2-year Diploma in Elementary Education / B.Ed.",
                    age_limit="No Upper Age Limit",
                    education_qualification="12th with D.El.Ed or Graduation with B.Ed",
                    application_fee={"General/OBC (One Paper)": "₹1,000", "General/OBC (Both)": "₹1,200", "SC/ST/Diff Abled (Both)": "₹600"},
                    source_url="https://ctet.nic.in",
                    source_name="CBSE CTET Official Portal",
                    source_type="OFFICIAL",
                    is_featured=False,
                    total_vacancies="Eligibility Certificate (7 Years Validity)"
                )
                db.add(ctet)

        db.commit()

        # Seed sample bookmark for student demo user
        ssc_cgl = db.query(Exam).filter(Exam.slug == "ssc-cgl-2026").first()
        rrb_ntpc = db.query(Exam).filter(Exam.slug == "rrb-ntpc-2026").first()
        if student and ssc_cgl:
            if not db.query(Bookmark).filter(Bookmark.user_id == student.id, Bookmark.exam_id == ssc_cgl.id).first():
                db.add(Bookmark(user_id=student.id, exam_id=ssc_cgl.id))
        if student and rrb_ntpc:
            if not db.query(Bookmark).filter(Bookmark.user_id == student.id, Bookmark.exam_id == rrb_ntpc.id).first():
                db.add(Bookmark(user_id=student.id, exam_id=rrb_ntpc.id))
        db.commit()

        print("[OK] Database seeding completed successfully!")

    except Exception as e:
        db.rollback()
        print(f"[ERROR] Database seeding failed: {e}")
        raise e
        raise e
    finally:
        db.close()

if __name__ == "__main__":
    seed_database()
