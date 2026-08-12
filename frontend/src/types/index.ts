export interface User {
  id: number;
  email: string;
  full_name: string;
  is_active: boolean;
  is_admin: boolean;
  created_at: string;
  bookmarks_count?: number;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  icon?: string;
  description?: string;
  display_order?: number;
  created_at: string;
  exam_count?: number;
}

export interface SyllabusTopic {
  name: string;
  weightage?: string;
  subtopics?: string[];
}

export interface Syllabus {
  id: number;
  exam_id: number;
  subject_name: string;
  weightage_percent?: number;
  total_questions?: number;
  total_marks?: number;
  description?: string;
  topics: SyllabusTopic[] | string[];
  tier?: string;
  created_at: string;
}

export interface QuestionPaper {
  id: number;
  exam_id: number;
  year: number;
  paper_title: string;
  paper_type?: string;
  language?: string;
  shift_details?: string;
  source_name?: string;
  source_url: string;
  file_url?: string;
  created_at: string;
}

export interface Exam {
  id: number;
  name: string;
  short_name: string;
  slug: string;
  organization: string;
  category_id: number;
  description?: string;
  exam_level?: string;
  exam_type?: string;
  selection_mode?: string;

  notification_date?: string;
  application_start_date?: string;
  application_end_date?: string;
  
  exam_date?: string;
  exam_date_status?: 'ANNOUNCED' | 'EXPECTED' | 'TENTATIVE' | 'NOT_AVAILABLE';
  
  expected_exam_start_date?: string;
  expected_exam_end_date?: string;
  expected_exam_text?: string;

  admit_card_date?: string;
  result_date?: string;

  official_website?: string;
  application_url?: string;
  notification_url?: string;

  eligibility?: string;
  age_limit?: string;
  education_qualification?: string;
  application_fee?: Record<string, string>;
  selection_process?: string[];

  source_url: string;
  source_name: string;
  source_type: 'OFFICIAL' | 'EXPECTED' | 'TENTATIVE' | 'AGGREGATOR';
  last_verified_at?: string;
  is_verified?: boolean;
  verified_by?: string;
  is_featured?: boolean;
  total_vacancies?: string;

  created_at: string;
  updated_at: string;

  // Calculated Status & Urgency fields from backend
  status: 'APPLICATION_OPEN' | 'APPLICATION_CLOSING_SOON' | 'APPLICATION_NOT_STARTED' | 'APPLICATION_CLOSED' | 'EXAM_DATE_ANNOUNCED' | 'EXAM_COMPLETED' | 'RESULT_AVAILABLE' | 'UPCOMING';
  status_label: string;
  status_color: 'green' | 'yellow' | 'orange' | 'red' | 'indigo' | 'gray' | 'slate';
  days_left_application?: number | null;
  days_left_exam?: number | null;
  is_urgent: boolean;
  is_bookmarked: boolean;

  category?: Category;
  syllabi?: Syllabus[];
  question_papers?: QuestionPaper[];
}

export interface TimelineMilestone {
  id: string;
  exam_id: number;
  exam_name: string;
  exam_short_name: string;
  organization: string;
  category_name: string;
  event_type: 'NOTIFICATION' | 'APP_OPEN' | 'APP_CLOSE' | 'EXAM_DATE' | 'RESULT';
  event_label: string;
  date: string;
  is_official: boolean;
  confidence: string;
  days_until: number;
}

export interface ExamStats {
  total_exams: number;
  applications_open: number;
  applications_closing_soon: number;
  exam_dates_announced: number;
  categories_count: number;
}

export interface PaginationMeta {
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMeta;
  message: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
}

export interface CollectorLog {
  id: number;
  collector_name: string;
  status: 'SUCCESS' | 'WARNING' | 'FAILED';
  items_found: number;
  items_updated: number;
  error_message?: string;
  executed_at: string;
}

export interface CollectorInfo {
  key: string;
  name: string;
  description: string;
  source_name: string;
  source_url: string;
  target_category: string;
  last_run?: string;
  last_status?: string;
  last_items_found: number;
  last_items_updated: number;
}
