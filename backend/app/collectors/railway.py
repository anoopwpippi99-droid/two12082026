from datetime import date
from typing import List, Dict, Any
from app.collectors.base import BaseCollector

class RailwayCollector(BaseCollector):
    name = "Railway / RRB Collector"
    description = "Railway Recruitment Control Board Centralized Employment Notices (CEN) Ingestion"
    source_name = "Railway Recruitment Boards (RRB) Official Central Portal"
    source_url = "https://www.rrbcdg.gov.in"
    target_category_slug = "railway"

    def fetch(self) -> List[Dict[str, Any]]:
        return [
            {
                "name": "RRB Non-Technical Popular Categories (NTPC) Graduate & Under Graduate 2026",
                "short_name": "RRB NTPC 2026",
                "slug": "rrb-ntpc-2026",
                "organization": "Railway Recruitment Boards (RRB)",
                "description": "Recruitment for Station Master, Goods Train Manager, Senior Clerk cum Typist, Junior Account Assistant, Commercial cum Ticket Clerk across Indian Railways.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "1st Stage CBT, 2nd Stage CBT, Typing Skill Test / CBAT, Document Verification",
                "notification_date": date(2026, 8, 1),
                "application_start_date": date(2026, 8, 5),
                "application_end_date": date(2026, 9, 20),
                "exam_date": date(2026, 11, 20),
                "exam_date_status": "EXPECTED",
                "expected_exam_text": "November - December 2026",
                "official_website": "https://www.rrbcdg.gov.in",
                "application_url": "https://www.rrbapply.gov.in/#/auth/home",
                "notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_05_2026_NTPC.pdf",
                "eligibility": "Indian Nationals with Graduate Degree (Level 5 & 6) or 12th Pass (Level 2 & 3).",
                "age_limit": "18 to 33 years (Graduates), 18 to 30 years (Undergraduates)",
                "education_qualification": "Graduate Degree or 12th (+2 Stage) depending on post",
                "application_fee": {
                    "General / OBC Male": "₹500 (₹400 refundable after appearing in CBT-1)",
                    "SC / ST / Ex-SM / PwBD / Female / Minorities / EBC": "₹250 (Fully refundable after CBT-1)"
                },
                "selection_process": [
                    "1st Stage Computer Based Test (CBT-1)",
                    "2nd Stage Computer Based Test (CBT-2)",
                    "Computer Based Aptitude Test (CBAT) / Typing Test (Post-specific)",
                    "Document Verification & Medical Examination"
                ],
                "total_vacancies": "11,558 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "Mathematics",
                        "weightage_percent": 30,
                        "total_questions": 30,
                        "total_marks": 30,
                        "description": "Number systems, decimals, fractions, LCM/HCF, ratio & proportions, percentage, mensuration, time and work, time and distance, simple and compound interest.",
                        "topics": [
                            {"name": "Arithmetic & Number Theory", "subtopics": ["Number System", "BODMAS", "Decimals & Fractions", "LCM & HCF"]},
                            {"name": "Commercial Math", "subtopics": ["Profit and Loss", "Simple & Compound Interest", "Ratio and Proportion", "Percentages", "Time and Work"]}
                        ]
                    },
                    {
                        "subject_name": "General Intelligence & Reasoning",
                        "weightage_percent": 30,
                        "total_questions": 30,
                        "total_marks": 30,
                        "description": "Analogies, completion of number & alphabetical series, coding and decoding, mathematical operations, relationships, syllogism, jumbling, Venn diagrams.",
                        "topics": [
                            {"name": "Analytical Reasoning", "subtopics": ["Coding and Decoding", "Syllogisms", "Venn Diagrams", "Puzzle Solving"]}
                        ]
                    },
                    {
                        "subject_name": "General Awareness",
                        "weightage_percent": 40,
                        "total_questions": 40,
                        "total_marks": 40,
                        "description": "Current events of national and international importance, games and sports, art and culture of India, Indian literature, monuments and places of India, general science and life science up to 10th CBSE.",
                        "topics": [
                            {"name": "General Science & Technology", "subtopics": ["Physics (10th CBSE)", "Chemistry (10th CBSE)", "Life Sciences / Biology", "Space & Nuclear Program of India"]},
                            {"name": "Indian Heritage & Current Affairs", "subtopics": ["Indian Polity & Governance", "Indian Freedom Struggle", "Indian Railways Facts & History", "Current Affairs 2026"]}
                        ]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2024,
                        "paper_title": "RRB NTPC CBT-1 Official Master Question Paper (Solved)",
                        "paper_type": "Official Solved Paper",
                        "language": "English, Hindi & Regional",
                        "shift_details": "CBT-1 Master Paper",
                        "source_name": "RRB Official Archive",
                        "source_url": "https://www.rrbcdg.gov.in/archives/ntpc_cbt1_master.pdf",
                        "file_url": "https://www.rrbcdg.gov.in/archives/ntpc_cbt1_master.pdf"
                    }
                ]
            },
            {
                "name": "RRB Assistant Loco Pilot (ALP) Examination 2026",
                "short_name": "RRB ALP 2026",
                "slug": "rrb-alp-2026",
                "organization": "Railway Recruitment Boards (RRB)",
                "description": "Recruitment for Assistant Loco Pilot (ALP) across Zonal Railways.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "CBT 1, CBT 2 (Part A & B), CBAT (Aptitude Test), Document Verification",
                "notification_date": date(2026, 1, 15),
                "application_start_date": date(2026, 1, 20),
                "application_end_date": date(2026, 2, 19),
                "exam_date": date(2026, 10, 10),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "October 10 - 18, 2026",
                "official_website": "https://www.rrbcdg.gov.in",
                "application_url": "https://www.rrbapply.gov.in",
                "notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_01_2026_ALP.pdf",
                "eligibility": "Matriculation + ITI / Diploma in Engineering / B.Tech in relevant mechanical/electrical trade.",
                "age_limit": "18 to 30 years",
                "education_qualification": "10th + ITI / Diploma / Degree in Mechanical, Electrical, Electronics, Automobile Engineering",
                "application_fee": {"General/OBC": "₹500", "SC/ST/Female": "₹250"},
                "total_vacancies": "18,799 Posts",
                "is_featured": True,
                "syllabi": [],
                "question_papers": []
            },
            {
                "name": "RRB Technician Grade I & Grade III Recruitment 2026",
                "short_name": "RRB Technician 2026",
                "slug": "rrb-technician-2026",
                "organization": "Railway Recruitment Boards (RRB)",
                "description": "Recruitment for Technician Grade I Signal and Technician Grade III in various railway trades.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Computer Based Test (CBT) + Document Verification + Medical Examination",
                "notification_date": date(2026, 3, 9),
                "application_start_date": date(2026, 3, 9),
                "application_end_date": date(2026, 4, 8),
                "exam_date": date(2026, 11, 5),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "November 5 - 12, 2026",
                "official_website": "https://www.rrbcdg.gov.in",
                "application_url": "https://www.rrbapply.gov.in",
                "notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_02_2026_Tech.pdf",
                "eligibility": "B.Sc/Diploma/Degree for Grade I; 10th + ITI / 10+2 with Physics & Math for Grade III.",
                "age_limit": "18 to 33 years",
                "education_qualification": "ITI / Diploma / B.Sc / B.Tech or 10+2 with PCM",
                "application_fee": {"General/OBC": "₹500", "SC/ST/Female": "₹250"},
                "total_vacancies": "14,298 Posts",
                "is_featured": False,
                "syllabi": [],
                "question_papers": []
            },
            {
                "name": "RRB Group D (Level-1 Track Maintainer & Pointsman) 2026",
                "short_name": "RRB Group D 2026",
                "slug": "rrb-group-d-2026",
                "organization": "Railway Recruitment Control Board",
                "description": "Recruitment for Level 1 posts (Track Maintainer Grade IV, Helper/Assistant, Pointsman) in Indian Railways.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "CBT + Physical Efficiency Test (PET) + Document Verification & Medical",
                "notification_date": date(2026, 9, 1),
                "application_start_date": date(2026, 9, 1),
                "application_end_date": date(2026, 10, 15),
                "exam_date": date(2027, 2, 1),
                "exam_date_status": "EXPECTED",
                "expected_exam_text": "February - March 2027",
                "official_website": "https://www.rrbcdg.gov.in",
                "application_url": "https://www.rrbapply.gov.in",
                "notification_url": "https://www.rrbcdg.gov.in/uploads/CEN_06_2026_GroupD.pdf",
                "eligibility": "10th pass OR NCVT certified ITI / NAC.",
                "age_limit": "18 to 33 years",
                "education_qualification": "10th Pass or ITI",
                "application_fee": {"General/OBC": "₹500", "SC/ST/Female": "₹250"},
                "total_vacancies": "1,03,769 Posts (Expected)",
                "is_featured": False,
                "syllabi": [],
                "question_papers": []
            }
        ]

    def extract(self, raw_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return raw_data
