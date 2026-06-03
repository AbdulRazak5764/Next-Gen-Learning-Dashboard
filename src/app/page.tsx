import { Suspense } from "react";
import type { Course } from "@/lib/supabase/types";
import BentoGrid from "@/components/dashboard/BentoGrid";
import DashboardLoading from "./loading";

/**
 * DashboardPage — Next.js Server Component (RSC).
 * Fetches course data from Supabase on the server before rendering.
 * Falls back to mock data if Supabase credentials are not configured.
 * Uses React Suspense for streaming skeleton fallback.
 */

/** Mock data shown when Supabase is not yet configured */
const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Atom",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "TypeScript Mastery",
    progress: 48,
    icon_name: "Code2",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "System Design Fundamentals",
    progress: 30,
    icon_name: "Network",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "UI/UX Principles",
    progress: 92,
    icon_name: "Palette",
    created_at: new Date().toISOString(),
  },
];

const hasSupabaseConfig =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  process.env.NEXT_PUBLIC_SUPABASE_URL !== "your_supabase_project_url_here";

async function fetchCourses(): Promise<{ courses: Course[]; error: string | null }> {
  // Return mock data immediately if Supabase is not configured
  if (!hasSupabaseConfig) {
    console.info("[LearnSpace] Supabase not configured — using demo data. Add .env.local to connect your database.");
    return { courses: MOCK_COURSES, error: null };
  }

  try {
    const { createServerClient } = await import("@/lib/supabase/server");
    const supabase = await createServerClient();
    const { data, error } = await supabase
      .from("courses")
      .select("id, title, progress, icon_name, created_at")
      .order("created_at", { ascending: true });

    if (error) {
      console.error("[Supabase] Failed to fetch courses:", error.message);
      // Graceful degradation: show mock data with a warning
      return { courses: MOCK_COURSES, error: null };
    }

    return { courses: data ?? MOCK_COURSES, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error occurred";
    console.error("[Supabase] Unexpected error:", message);
    // Graceful degradation: show mock data instead of blank screen
    return { courses: MOCK_COURSES, error: null };
  }
}

async function CourseDashboard() {
  const { courses, error } = await fetchCourses();
  return <BentoGrid courses={courses} error={error} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <CourseDashboard />
    </Suspense>
  );
}
