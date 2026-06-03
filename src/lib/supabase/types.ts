/** Matches the `courses` table in Supabase */
export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

/** Supabase query response wrapper */
export interface CoursesResponse {
  data: Course[] | null;
  error: { message: string } | null;
}
