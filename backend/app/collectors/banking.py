from datetime import date
from typing import List, Dict, Any
from app.collectors.base import BaseCollector

class BankingCollector(BaseCollector):
    name = "Banking / IBPS / SBI Collector"
    description = "Institute of Banking Personnel Selection & SBI Recruitment Feeds"
    source_name = "Institute of Banking Personnel Selection (IBPS) & SBI Careers"
    source_url = "https://www.ibps.in"
    target_category_slug = "banking"

    def fetch(self) -> List[Dict[str, Any]]:
        return [
            {
                "name": "IBPS Probationary Officer (CRP PO/MT-XIV) 2026",
                "short_name": "IBPS PO 2026",
                "slug": "ibps-po-2026",
                "organization": "Institute of Banking Personnel Selection",
                "description": "Common Recruitment Process for Selection of Probationary Officers / Management Trainees in 11 Participating Public Sector Banks across India.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Online Preliminary Examination, Online Main Examination, Common Interview",
                "notification_date": date(2026, 7, 31),
                "application_start_date": date(2026, 8, 1),
                "application_end_date": date(2026, 8, 28),  # 16 days left relative to Aug 12, 2026
                "exam_date": date(2026, 10, 19),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "October 19 & 20, 2026 (Prelims)",
                "admit_card_date": date(2026, 10, 8),
                "result_date": date(2026, 11, 10),
                "official_website": "https://www.ibps.in",
                "application_url": "https://ibpsonline.ibps.in/crppoaug26/",
                "notification_url": "https://www.ibps.in/wp-content/uploads/Detailed_Advt_CRP_PO_XIV.pdf",
                "eligibility": "Citizen of India. A Degree (Graduation) in any discipline from a recognized university.",
                "age_limit": "20 to 30 years (as on 01.08.2026)",
                "education_qualification": "Graduation Degree in any stream with valid marksheet/certificate.",
                "application_fee": {
                    "General / EWS / OBC": "₹850 (inclusive of GST)",
                    "SC / ST / PwBD": "₹175 (inclusive of GST)"
                },
                "selection_process": [
                    "Phase 1: Online Preliminary Exam (100 Marks - 1 Hour)",
                    "Phase 2: Online Main Exam (225 Marks - Objective + Descriptive)",
                    "Phase 3: Personality Interview (100 Marks)",
                    "Final Merit List & Provisional Allotment"
                ],
                "total_vacancies": "4,455 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "Quantitative Aptitude (Data Analysis & Interpretation)",
                        "weightage_percent": 35,
                        "total_questions": 35,
                        "total_marks": 35,
                        "description": "Simplification, Approximation, Number Series, Quadratic Equations, Data Interpretation (Table, Pie, Line, Bar, Caselet).",
                        "topics": [
                            {"name": "Data Interpretation", "subtopics": ["Tabular DI", "Pie Charts", "Radar/Spider DI", "Missing DI", "Caselet Analysis"]},
                            {"name": "Arithmetic Word Problems", "subtopics": ["Averages, Ratio & Proportion", "Profit & Loss", "Time & Work, Pipes & Cisterns", "Mixture & Alligation", "Probability & Mensuration"]}
                        ]
                    },
                    {
                        "subject_name": "Reasoning Ability & Computer Aptitude",
                        "weightage_percent": 35,
                        "total_questions": 35,
                        "total_marks": 35,
                        "description": "High-level Seating Arrangements, Floor & Box Puzzles, Input-Output, Critical Reasoning, Syllogisms, Coded Inequalities.",
                        "topics": [
                            {"name": "Puzzles & Seating Arrangement", "subtopics": ["Circular & Linear Seating", "Floor & Flat Puzzles", "Matrix/Grid Puzzles", "Direction Sense & Blood Relations"]},
                            {"name": "Logical & Critical Reasoning", "subtopics": ["Statement & Assumptions", "Cause & Effect", "Course of Action"]}
                        ]
                    },
                    {
                        "subject_name": "English Language",
                        "weightage_percent": 30,
                        "total_questions": 30,
                        "total_marks": 30,
                        "description": "Reading comprehension, cloze test, error detection, sentence rearrangement, word swap, phrase replacement.",
                        "topics": [
                            {"name": "Reading & Vocabulary", "subtopics": ["Economic Reading Comprehension", "Cloze Test", "Fillers & Sentence Completion"]},
                            {"name": "Grammar & Structure", "subtopics": ["Error Spotting", "Sentence Correction", "Para Jumbles"]}
                        ]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2025,
                        "paper_title": "IBPS PO Prelims 2025 Memory Based Master Question Paper with Explanations",
                        "paper_type": "Memory-Based Solved Paper",
                        "language": "English & Hindi",
                        "source_name": "IBPS Preparation Archive",
                        "source_url": "https://www.ibps.in/archives/po-2025-paper.pdf"
                    }
                ]
            },
            {
                "name": "SBI Probationary Officer (SBI PO) Examination 2026",
                "short_name": "SBI PO 2026",
                "slug": "sbi-po-2026",
                "organization": "State Bank of India (SBI)",
                "description": "Recruitment of Probationary Officers in State Bank of India branches across the nation.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Phase I: Prelims, Phase II: Mains, Phase III: Psychometric Test, Group Discussion & Interview",
                "notification_date": date(2026, 9, 15),
                "application_start_date": date(2026, 9, 15),
                "application_end_date": date(2026, 10, 6),
                "exam_date": date(2026, 11, 28),
                "exam_date_status": "EXPECTED",
                "expected_exam_text": "November - December 2026",
                "official_website": "https://sbi.co.in/careers",
                "application_url": "https://ibpsonline.ibps.in/sbiposaug26/",
                "notification_url": "https://sbi.co.in/documents/crpd-po-2026.pdf",
                "eligibility": "Graduation in any discipline from a recognized University.",
                "age_limit": "21 to 30 years",
                "education_qualification": "Graduate Degree in any discipline",
                "application_fee": {"General / EWS / OBC": "₹750", "SC / ST / PwD": "₹0"},
                "total_vacancies": "2,000 Posts (Expected)",
                "is_featured": True,
                "syllabi": [],
                "question_papers": []
            },
            {
                "name": "IBPS Clerk (CRP Clerical-XIV) 2026",
                "short_name": "IBPS Clerk 2026",
                "slug": "ibps-clerk-2026",
                "organization": "Institute of Banking Personnel Selection",
                "description": "Recruitment of Clerks / Customer Support Associates in 11 Public Sector Participating Banks.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Online Preliminary Exam & Online Main Exam (No Interview)",
                "notification_date": date(2026, 6, 30),
                "application_start_date": date(2026, 7, 1),
                "application_end_date": date(2026, 7, 28),
                "exam_date": date(2026, 8, 24),  # Starting in 12 days!
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "August 24, 25 & 31, 2026",
                "admit_card_date": date(2026, 8, 13),
                "official_website": "https://www.ibps.in",
                "application_url": "https://ibpsonline.ibps.in/crpclkjun26/",
                "notification_url": "https://www.ibps.in/wp-content/uploads/Advt_CRP_Clerks_XIV.pdf",
                "eligibility": "Degree (Graduation) in any discipline and operating/working knowledge in computer systems.",
                "age_limit": "20 to 28 years",
                "education_qualification": "Graduation in any discipline with Computer Literacy certification",
                "application_fee": {"General/OBC": "₹850", "SC/ST/PwBD": "₹175"},
                "total_vacancies": "6,128 Posts",
                "is_featured": False,
                "syllabi": [],
                "question_papers": []
            }
        ]

    def extract(self, raw_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return raw_data
