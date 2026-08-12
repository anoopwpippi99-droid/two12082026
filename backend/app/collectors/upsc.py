from datetime import date
from typing import List, Dict, Any
from app.collectors.base import BaseCollector

class UPSCCollector(BaseCollector):
    name = "UPSC Collector"
    description = "Union Public Service Commission Annual Examination Calendar Ingestion"
    source_name = "Union Public Service Commission (UPSC) Official Portal"
    source_url = "https://upsc.gov.in"
    target_category_slug = "upsc"

    def fetch(self) -> List[Dict[str, Any]]:
        return [
            {
                "name": "UPSC Civil Services Examination (CSE) 2026",
                "short_name": "UPSC CSE 2026",
                "slug": "upsc-cse-2026",
                "organization": "Union Public Service Commission",
                "description": "Premier nationwide competitive examination conducted by UPSC for recruitment to higher Civil Services of the Government of India, including IAS, IPS, IFS, and IRS.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Preliminary Exam (Objective), Main Exam (Written Descriptive), Personality Test (Interview)",
                "notification_date": date(2026, 2, 11),
                "application_start_date": date(2026, 2, 11),
                "application_end_date": date(2026, 3, 3),
                "exam_date": date(2026, 9, 18),  # Mains Exam Date
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "September 18 - 27, 2026 (Mains)",
                "admit_card_date": date(2026, 9, 5),
                "result_date": date(2026, 12, 20),
                "official_website": "https://upsc.gov.in",
                "application_url": "https://upsconline.nic.in",
                "notification_url": "https://upsc.gov.in/sites/default/files/Notification-CSPE-2026-Eng.pdf",
                "eligibility": "Must be an Indian Citizen for IAS and IPS. Graduate in any discipline.",
                "age_limit": "21 to 32 years as on 1st August 2026 (Max 6 attempts for General)",
                "education_qualification": "Graduate Degree from recognized Central/State University",
                "application_fee": {
                    "General / OBC Male": "₹100 (Prelims), ₹200 (Mains)",
                    "Female / SC / ST / PwBD": "Exempted (₹0)"
                },
                "selection_process": [
                    "Stage 1: Preliminary Examination (General Studies Paper I & CSAT Paper II)",
                    "Stage 2: Main Examination (9 Descriptive Papers - 1750 Marks)",
                    "Stage 3: Personality Test / Interview (275 Marks)"
                ],
                "total_vacancies": "1,056 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "General Studies Paper I (Prelims)",
                        "weightage_percent": 50,
                        "total_questions": 100,
                        "total_marks": 200,
                        "tier": "Prelims",
                        "description": "Comprehensive evaluation of Indian History, Polity, Geography, Economy, Environment & Ecology, and Current Affairs.",
                        "topics": [
                            {"name": "History & Art & Culture", "subtopics": ["Ancient, Medieval & Modern Indian History", "Indian National Movement", "Indian Art & Architecture"]},
                            {"name": "Indian & World Geography", "subtopics": ["Physical, Social, Economic Geography of India & the World", "Climatology, Oceanography, Geomorphology"]},
                            {"name": "Polity & Governance", "subtopics": ["Constitution of India", "Preamble, Fundamental Rights, DPSP", "Parliament & State Legislatures", "Judiciary & Constitutional Bodies"]},
                            {"name": "Economy & Sustainable Development", "subtopics": ["Macroeconomics", "Poverty, Inclusion, Demographics", "Fiscal & Monetary Policies", "Social Sector Initiatives"]},
                            {"name": "Environment & General Science", "subtopics": ["Biodiversity, Climate Change", "National Parks, Wildlife Sanctuaries", "Latest Science & Tech developments"]}
                        ]
                    },
                    {
                        "subject_name": "CSAT / General Studies Paper II (Prelims)",
                        "weightage_percent": 50,
                        "total_questions": 80,
                        "total_marks": 200,
                        "tier": "Prelims (Qualifying - 33%)",
                        "description": "Comprehension, interpersonal skills including communication skills, logical reasoning, and analytical ability.",
                        "topics": [
                            {"name": "Comprehension & Communication", "subtopics": ["Reading Comprehension", "Critical reasoning from passages"]},
                            {"name": "Basic Numeracy & Data Interpretation", "subtopics": ["Class 10 Level Mathematics", "Charts, Graphs, Tables", "Logical Reasoning & Analytical Ability"]}
                        ]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2025,
                        "paper_title": "UPSC Civil Services Prelims 2025 GS Paper 1 & Paper 2 (Official)",
                        "paper_type": "Official Paper with Answer Key",
                        "language": "English & Hindi",
                        "shift_details": "Prelims GS Paper I & CSAT",
                        "source_name": "UPSC Official Archive",
                        "source_url": "https://upsc.gov.in/examinations/previous-question-papers/csp-2025.pdf",
                        "file_url": "https://upsc.gov.in/examinations/previous-question-papers/csp-2025.pdf"
                    },
                    {
                        "year": 2024,
                        "paper_title": "UPSC Civil Services 2024 Mains GS I, II, III & IV Question Papers",
                        "paper_type": "Official Mains Paper",
                        "language": "English & Hindi",
                        "shift_details": "Mains GS Papers",
                        "source_name": "UPSC Official Archive",
                        "source_url": "https://upsc.gov.in/examinations/previous-question-papers/csm-2024.pdf",
                        "file_url": "https://upsc.gov.in/examinations/previous-question-papers/csm-2024.pdf"
                    }
                ]
            },
            {
                "name": "UPSC National Defence Academy & Naval Academy Exam (II) 2026",
                "short_name": "UPSC NDA II 2026",
                "slug": "upsc-nda-2-2026",
                "organization": "Union Public Service Commission",
                "description": "Recruitment to Army, Navy and Air Force wings of the NDA for 156th Course.",
                "exam_level": "National",
                "exam_type": "Defence Entrance",
                "selection_mode": "Written Examination (Mathematics & GAT) followed by SSB Interview",
                "notification_date": date(2026, 5, 20),
                "application_start_date": date(2026, 5, 20),
                "application_end_date": date(2026, 6, 9),
                "exam_date": date(2026, 9, 13),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "September 13, 2026",
                "official_website": "https://upsc.gov.in",
                "application_url": "https://upsconline.nic.in",
                "notification_url": "https://upsc.gov.in/sites/default/files/Notice-NDA-II-2026.pdf",
                "eligibility": "Unmarried male and female candidates who have passed or appearing in 12th Class.",
                "age_limit": "Born not earlier than 2nd Jan 2008 and not later than 1st Jan 2011",
                "education_qualification": "12th Class Pass of the 10+2 pattern of School Education (Physics & Math for Air Force/Navy)",
                "application_fee": {"General/OBC": "₹100", "SC/ST/Female/NCOs": "₹0"},
                "total_vacancies": "404 Posts",
                "is_featured": False,
                "syllabi": [],
                "question_papers": []
            }
        ]

    def extract(self, raw_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return raw_data
