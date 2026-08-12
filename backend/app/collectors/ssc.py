from datetime import date
from typing import List, Dict, Any
from app.collectors.base import BaseCollector

class SSCCollector(BaseCollector):
    name = "SSC Collector"
    description = "Staff Selection Commission Examination Notices & Annual Calendar Ingestion"
    source_name = "Staff Selection Commission (SSC) Official Portal"
    source_url = "https://ssc.gov.in"
    target_category_slug = "ssc"

    def fetch(self) -> List[Dict[str, Any]]:
        # In production, this can perform an HTTP request with httpx/BeautifulSoup to ssc.gov.in notices
        # Returns structured raw feed items from the official SSC 2026 Examination Calendar
        return [
            {
                "name": "SSC Combined Graduate Level (CGL) Examination 2026",
                "short_name": "SSC CGL 2026",
                "slug": "ssc-cgl-2026",
                "organization": "Staff Selection Commission",
                "description": "National recruitment examination for Group B and C Gazetted/Non-Gazetted government posts across ministries, departments, and organizations of the Government of India.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Computer Based Test (CBT) - Tier 1 & Tier 2",
                "notification_date": date(2026, 6, 24),
                "application_start_date": date(2026, 6, 24),
                "application_end_date": date(2026, 9, 10),
                "exam_date": date(2026, 10, 15),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "October 15 - 28, 2026",
                "admit_card_date": date(2026, 10, 5),
                "result_date": date(2026, 12, 15),
                "official_website": "https://ssc.gov.in",
                "application_url": "https://ssc.gov.in/apply-cgl-2026",
                "notification_url": "https://ssc.gov.in/files/portal/latest/cgl_notification_2026.pdf",
                "eligibility": "Must be an Indian Citizen, Nepal/Bhutan subject, or Tibetan refugee.",
                "age_limit": "18 to 32 years (Post-wise variation, relaxation for OBC/SC/ST)",
                "education_qualification": "Bachelor's Degree from a recognized University or equivalent institute.",
                "application_fee": {
                    "General / OBC / EWS": "₹100",
                    "SC / ST / PwD / Ex-Servicemen": "Exempted (₹0)",
                    "All Category Women": "Exempted (₹0)"
                },
                "selection_process": [
                    "Tier 1: Computer Based Examination (Objective MCQ)",
                    "Tier 2: Paper I (Compulsory) & Paper II/III for specific posts",
                    "Data Entry Speed Test (DEST) & Computer Proficiency",
                    "Document Verification & Medical Examination"
                ],
                "total_vacancies": "17,727 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "Quantitative Aptitude",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "description": "Tests numerical ability, problem-solving, and arithmetic/advanced mathematical acumen.",
                        "tier": "Tier 1",
                        "topics": [
                            {"name": "Arithmetic", "subtopics": ["Percentages", "Profit & Loss", "Ratio & Proportion", "Time & Work", "Speed, Time & Distance", "Simple & Compound Interest"]},
                            {"name": "Algebra", "subtopics": ["Basic algebraic identities", "Linear equations", "Polynomial graphs"]},
                            {"name": "Geometry & Mensuration", "subtopics": ["Triangles, Circles, Quadrilaterals", "Chords and Tangents", "Cylinders, Spheres, Cones"]},
                            {"name": "Trigonometry & Data Interpretation", "subtopics": ["Trigonometric ratios", "Heights and Distances", "Histograms, Bar diagrams, Pie charts"]}
                        ]
                    },
                    {
                        "subject_name": "General Intelligence & Reasoning",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "description": "Verbal and non-verbal reasoning, pattern matching, and analytical thinking.",
                        "tier": "Tier 1",
                        "topics": [
                            {"name": "Analogies & Classification", "subtopics": ["Semantic Analogy", "Symbolic/Number Analogy", "Figural Classification"]},
                            {"name": "Logic & Coding", "subtopics": ["Coding-Decoding", "Blood Relations", "Syllogisms", "Venn Diagrams"]},
                            {"name": "Non-Verbal", "subtopics": ["Paper folding", "Mirror & Water images", "Embedded figures", "Series completion"]}
                        ]
                    },
                    {
                        "subject_name": "English Language & Comprehension",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "description": "Grammar, vocabulary, sentence structuring, and comprehension passages.",
                        "tier": "Tier 1",
                        "topics": [
                            {"name": "Grammar", "subtopics": ["Spot the Error", "Fill in the Blanks", "Active/Passive Voice", "Direct/Indirect Speech"]},
                            {"name": "Vocabulary", "subtopics": ["Synonyms & Antonyms", "Idioms & Phrases", "One Word Substitutions", "Spelling corrections"]},
                            {"name": "Comprehension", "subtopics": ["Reading passages", "Cloze Test"]}
                        ]
                    },
                    {
                        "subject_name": "General Awareness",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "description": "Current affairs, static GK, history, polity, geography, and general science.",
                        "tier": "Tier 1",
                        "topics": [
                            {"name": "Current Affairs", "subtopics": ["National & International events", "Summits, Awards & Honours", "Sports & Defence"]},
                            {"name": "Static GK", "subtopics": ["Indian Polity & Constitution", "Indian History & Culture", "Geography & Environment", "Economy & General Science"]}
                        ]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2025,
                        "paper_title": "SSC CGL 2025 Tier 1 Official Question Paper (All Shifts)",
                        "paper_type": "Official Paper with Answer Key",
                        "language": "English & Hindi",
                        "shift_details": "Tier 1 All Shifts Consolidated",
                        "source_name": "SSC Official Archive",
                        "source_url": "https://ssc.gov.in/archives/cgl-2025-tier1-master-key.pdf",
                        "file_url": "https://ssc.gov.in/archives/cgl-2025-tier1-master-key.pdf"
                    },
                    {
                        "year": 2024,
                        "paper_title": "SSC CGL 2024 Tier 1 & Tier 2 Solved Master Question Paper",
                        "paper_type": "Solved Paper",
                        "language": "English & Hindi",
                        "shift_details": "Tier 1 & Tier 2 Master Papers",
                        "source_name": "SSC Official Archive",
                        "source_url": "https://ssc.gov.in/archives/cgl-2024-solved-papers.pdf",
                        "file_url": "https://ssc.gov.in/archives/cgl-2024-solved-papers.pdf"
                    },
                    {
                        "year": 2023,
                        "paper_title": "SSC CGL 2023 Tier 1 Official Question Paper with Solutions",
                        "paper_type": "Official Paper",
                        "language": "English & Hindi",
                        "shift_details": "Tier 1 Shift 1 & Shift 2",
                        "source_name": "SSC Official Archive",
                        "source_url": "https://ssc.gov.in/archives/cgl-2023-tier1.pdf",
                        "file_url": "https://ssc.gov.in/archives/cgl-2023-tier1.pdf"
                    }
                ]
            },
            {
                "name": "SSC Combined Higher Secondary Level (CHSL) Examination 2026",
                "short_name": "SSC CHSL 2026",
                "slug": "ssc-chsl-2026",
                "organization": "Staff Selection Commission",
                "description": "Recruitment for Lower Divisional Clerk (LDC), Junior Secretariat Assistant (JSA), and Data Entry Operator (DEO) across Central Government ministries.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Computer Based Test (Tier 1 & Tier 2)",
                "notification_date": date(2026, 4, 8),
                "application_start_date": date(2026, 4, 8),
                "application_end_date": date(2026, 8, 18),  # Closing in 6 days relative to Aug 12, 2026 (Urgent alert!)
                "exam_date": date(2026, 9, 20),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "September 20 - 30, 2026",
                "official_website": "https://ssc.gov.in",
                "application_url": "https://ssc.gov.in/apply-chsl-2026",
                "notification_url": "https://ssc.gov.in/files/portal/latest/chsl_notification_2026.pdf",
                "eligibility": "Must have passed 12th Standard or equivalent from a recognized board.",
                "age_limit": "18 to 27 years",
                "education_qualification": "12th Standard / Higher Secondary from recognized board",
                "application_fee": {
                    "General / OBC / EWS": "₹100",
                    "SC / ST / PwD / Female": "Exempted (₹0)"
                },
                "total_vacancies": "3,712 Posts",
                "is_featured": True,
                "syllabi": [
                    {
                        "subject_name": "Basic Mathematics & Quantitative Aptitude",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "topics": [{"name": "Number Systems & Arithmetic", "subtopics": ["Decimals, Fractions", "Percentage, Ratio", "Time and Work"]}]
                    },
                    {
                        "subject_name": "General Intelligence",
                        "weightage_percent": 25,
                        "total_questions": 25,
                        "total_marks": 50,
                        "topics": [{"name": "Reasoning", "subtopics": ["Series, Analogies, Puzzles", "Venn Diagrams"]}]
                    }
                ],
                "question_papers": [
                    {
                        "year": 2025,
                        "paper_title": "SSC CHSL 2025 Tier 1 Official Question Paper",
                        "paper_type": "Official Paper",
                        "language": "English & Hindi",
                        "source_name": "SSC Portal",
                        "source_url": "https://ssc.gov.in/archives/chsl-2025.pdf"
                    }
                ]
            },
            {
                "name": "SSC Multi-Tasking Staff (MTS) & Havaldar Examination 2026",
                "short_name": "SSC MTS 2026",
                "slug": "ssc-mts-2026",
                "organization": "Staff Selection Commission",
                "description": "Recruitment of Multi-Tasking (Non-Technical) Staff in Pay Level-1 and Havaldar in CBIC & CBN.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "Computer Based Examination (Session I & II) + PET/PST for Havaldar",
                "notification_date": date(2026, 7, 10),
                "application_start_date": date(2026, 7, 10),
                "application_end_date": date(2026, 8, 14),  # Closing in 2 days (Red Alert!)
                "exam_date": date(2026, 10, 25),
                "exam_date_status": "ANNOUNCED",
                "expected_exam_text": "October - November 2026",
                "official_website": "https://ssc.gov.in",
                "application_url": "https://ssc.gov.in/apply-mts-2026",
                "notification_url": "https://ssc.gov.in/files/portal/latest/mts_notification_2026.pdf",
                "eligibility": "Must have passed Matriculation (10th) examination.",
                "age_limit": "18 to 25 / 18 to 27 years depending on post",
                "education_qualification": "10th Standard / Matriculation Pass",
                "application_fee": {
                    "General / OBC": "₹100",
                    "SC / ST / PwD / Female": "₹0"
                },
                "total_vacancies": "9,583 Posts",
                "is_featured": True,
                "syllabi": [],
                "question_papers": []
            },
            {
                "name": "SSC GD Constable Examination 2026",
                "short_name": "SSC GD 2026",
                "slug": "ssc-gd-constable-2026",
                "organization": "Staff Selection Commission",
                "description": "Recruitment for Constable (General Duty) in BSF, CISF, CRPF, SSB, ITBP, AR, and SSF.",
                "exam_level": "National",
                "exam_type": "Recruitment",
                "selection_mode": "CBT + Physical Efficiency Test (PET) + Physical Standard Test (PST)",
                "notification_date": date(2026, 8, 27),
                "application_start_date": date(2026, 8, 27),  # Starting soon
                "application_end_date": date(2026, 10, 5),
                "exam_date": date(2027, 1, 15),
                "exam_date_status": "EXPECTED",
                "expected_exam_text": "January - February 2027",
                "official_website": "https://ssc.gov.in",
                "application_url": "https://ssc.gov.in/apply-gd-2026",
                "notification_url": "https://ssc.gov.in/files/portal/latest/gd_notification_2026.pdf",
                "eligibility": "10th Class pass from recognized Board/University.",
                "age_limit": "18 to 23 years",
                "education_qualification": "Matriculation (10th) Pass",
                "application_fee": {"General/OBC": "₹100", "Reserved Categories": "₹0"},
                "total_vacancies": "39,481 Posts",
                "is_featured": False,
                "syllabi": [],
                "question_papers": []
            }
        ]

    def extract(self, raw_data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        return raw_data
