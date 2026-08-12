from datetime import date
from typing import List, Dict, Any
from app.collectors.base import BaseCollector

class StatePSCCollector(BaseCollector):
    name = "State PSC Collector"
    description = "State Public Service Commissions (TNPSC, UPPSC, BPSC, KPSC) Examination Notifications"
    source_name = "Tamil Nadu Public Service Commission (TNPSC) & State PSCs"
    source_url = "https://www.tnpsc.gov.in"
    target_category_slug = "state-psc"

    def fetch(self) -> List[Dict[str, Any]]:
        return [
            {
                "name": "TNPSC Combined Civil Services Examination - I (Group 1 Services) 2026",
                "short_name": "TNPSC Group 1 2026",
                "slug": "tnpsc-group-1-2026",
                "organization": "Tamil Nadu Public Service Commission (TNPSC)",
                "description": "Recruitment to Deputy Collector, DSP, Assistant Commissioner (Commercial Taxes), and District Registrar posts in Tamil Nadu State Civil Services.",
                "exam_level": "State",
                "exam_type": "Recruitment",
                "selection_mode": "Preliminary Exam (Objective), Main Written Exam (Descriptive), Oral Test (Interview)",
                "notification_date": date(2026, 3, 28),
                "application_start_date": date(2026, 3, 28),
                "application_end_date": date(2026, 4, 27),
                "exam_date": date(2026, 11, 14),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "November 14 - 17, 2026 (Mains)",
                "official_website": "https://www.tnpsc.gov.in",
                "application_url": "https://apply.tnpscexams.in",
                "notification_url": "https://www.tnpsc.gov.in/document/notifications/2026_01_Group1_Eng.pdf",
                "eligibility": "Degree of any University recognized by UGC. Adequate knowledge in Tamil.",
                "age_limit": "21 to 34 years (44 years for SC/ST/MBC/BC)",
                "education_qualification": "Any Bachelor's Degree from a recognized University",
                "application_fee": {
                    "One Time Registration": "₹150",
                    "Preliminary Exam": "₹100",
                    "Main Exam": "₹200 (Full fee exemption for SC/ST/Differently Abled)"
                },
                "selection_process": [
                    "Preliminary Examination (Single Paper - 300 Marks)",
                    "Main Written Examination (Paper I, II, III & IV - 750 Marks)",
                    "Oral Test / Interview (100 Marks)"
                ],
                "total_vacancies": "90 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "General Studies & Aptitude (Prelims)",
                        "weightage_percent": 100,
                        "total_questions": 200,
                        "total_marks": 300,
                        "description": "General Science, Current Events, Geography of India, History and Culture of India and Tamil Nadu, Indian Polity, Indian Economy, Aptitude & Mental Ability.",
                        "topics": [
                            {"name": "History, Culture & Heritage of Tamil Nadu", "subtopics": ["History of Tamil Society, Archaeological discoveries", "Thirukkural literature", "Role of Tamil Nadu in Freedom Struggle"]},
                            {"name": "General Studies & Mental Ability", "subtopics": ["Indian Polity", "Geography of India", "Logical Reasoning, Simplification, Percentages"]}
                        ]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2024,
                        "paper_title": "TNPSC Group 1 Prelims 2024 Official Question Paper with Keys",
                        "paper_type": "Official Paper with Answer Key",
                        "language": "English & Tamil",
                        "source_name": "TNPSC Archives",
                        "source_url": "https://www.tnpsc.gov.in/archives/group1-2024.pdf"
                    }
                ]
            },
            {
                "name": "TNPSC Group 4 Combined Civil Services Examination - IV 2026",
                "short_name": "TNPSC Group 4 2026",
                "slug": "tnpsc-group-4-2026",
                "organization": "Tamil Nadu Public Service Commission (TNPSC)",
                "description": "Recruitment for Village Administrative Officer (VAO), Junior Assistant, Typist, and Steno-Typist in Tamil Nadu.",
                "exam_level": "State",
                "exam_type": "Recruitment",
                "selection_mode": "Single Paper OMR Based Examination (No Interview)",
                "notification_date": date(2026, 8, 10),
                "application_start_date": date(2026, 8, 10),
                "application_end_date": date(2026, 9, 8),  # 27 days left
                "exam_date": date(2026, 12, 6),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "December 6, 2026",
                "official_website": "https://www.tnpsc.gov.in",
                "application_url": "https://apply.tnpscexams.in",
                "notification_url": "https://www.tnpsc.gov.in/document/notifications/2026_06_Group4_Eng.pdf",
                "eligibility": "Minimum General Educational Qualification (SSLC / 10th Pass).",
                "age_limit": "18 to 32 years (Relaxation up to 37 years for BC/MBC/SC/ST)",
                "education_qualification": "10th Standard / SSLC Pass from recognized board",
                "application_fee": {"One Time Registration": "₹150", "Exam Fee": "₹100"},
                "total_vacancies": "6,244 Posts",
                "is_featured": True,
                "syllabi": [],
                "question_papers": []
            }
        ]

    def extract(self, raw_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return raw_data
