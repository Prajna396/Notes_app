export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  created_at: string;
}

export interface Semester {
  id: string;
  name: string;
  display_order: number;
  created_at: string;
}

export interface Subject {
  id: string;
  semester_id: string;
  name: string;
  code: string | null;
  created_at: string;
}

export interface Note {
  id: string;
  title: string;
  description: string | null;
  subject_id: string;
  uploaded_by: string;
  file_path: string;
  file_name: string;
  file_type: string;
  file_size: number;
  download_count: number;
  created_at: string;
  updated_at: string;
}

export interface NoteWithDetails extends Note {
  subjects?: Subject;
  user_profiles?: UserProfile;
}
