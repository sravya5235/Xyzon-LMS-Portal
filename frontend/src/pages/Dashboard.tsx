import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import CourseCard from "@/components/CourseCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, Clock, Award } from "lucide-react";
import { fetchCourses, fetchDashboardSummary } from "@/lib/api";
import { Course } from "@/types/course";

const Dashboard = () => {
  const { isAuthenticated, isLoading, user, token, logout } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isCoursesLoading, setIsCoursesLoading] = useState(true);
  const [coursesError, setCoursesError] = useState("");
  const [summary, setSummary] = useState({
    enrolledCourses: 0,
    hoursLearned: 0,
    certificates: 0,
  });

  useEffect(() => {
    const loadCourses = async () => {
      if (!token) {
        setIsCoursesLoading(false);
        return;
      }

      try {
        const data = await fetchCourses(token);
        setCourses(data);
      } catch {
        setCoursesError("Unable to fetch courses. Please login again.");
      } finally {
        setIsCoursesLoading(false);
      }
    };

    const loadSummary = async () => {
      if (!token) return;

      try {
        const data = await fetchDashboardSummary(token);
        setSummary(data);
      } catch (err) {
        console.error("Failed to fetch summary:", err);
      }
    };

    loadCourses();
    loadSummary();
  }, [token]);

  if (isLoading) {
    return <div className="min-h-screen grid place-items-center">Loading...</div>;
  }
  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const enrolled = courses.filter((c) => c.progress && c.progress > 0);
  const available = courses.filter((c) => !c.progress || c.progress === 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold font-display text-foreground">
            Welcome back, <span className="text-accent">{user?.name}</span>
          </h1>
          <p className="mt-1 text-muted-foreground">Continue learning and track your progress</p>
        </div>

        {coursesError && (
          <div className="mb-8 rounded-md bg-destructive/10 p-4 text-sm text-destructive">
            <p>{coursesError}</p>
            <button className="mt-2 underline" onClick={logout}>Logout</button>
          </div>
        )}

        {isCoursesLoading ? (
          <div className="text-muted-foreground">Loading courses...</div>
        ) : (
          <>

            {/* Quick stats */}
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { icon: BookOpen, label: "Enrolled Courses", value: summary.enrolledCourses },
                { icon: Clock, label: "Hours Learned", value: summary.hoursLearned },
                { icon: Award, label: "Certificates", value: summary.certificates },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-4 rounded-lg border border-border bg-card p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <s.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-card-foreground">{s.value}</p>
                    <p className="text-sm text-muted-foreground">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* My Courses */}
            {enrolled.length > 0 && (
              <section className="mb-12">
                <h2 className="mb-6 text-2xl font-bold font-display text-foreground">My Courses</h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {enrolled.map((c) => (
                    <CourseCard key={c.id} course={c} />
                  ))}
                </div>
              </section>
            )}

            {/* Browse more */}
            <section>
              <h2 className="mb-6 text-2xl font-bold font-display text-foreground">Browse Courses</h2>
              {available.length === 0 ? (
                <p className="text-muted-foreground">No courses available right now.</p>
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {available.map((c) => (
                    <CourseCard key={c.id} course={c} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
