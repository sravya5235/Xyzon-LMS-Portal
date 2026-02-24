import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Star, Clock, Users, BookOpen, PlayCircle } from "lucide-react";
import { Course } from "@/types/course";
import { fetchCourseById } from "@/lib/api";

const CourseDetail = () => {
  const { id } = useParams();
  const { isAuthenticated, isLoading, token, logout } = useAuth();
  const [course, setCourse] = useState<Course | null>(null);
  const [isCourseLoading, setIsCourseLoading] = useState(true);
  const [courseError, setCourseError] = useState("");

  useEffect(() => {
    const loadCourse = async () => {
      if (!id || !token) {
        setIsCourseLoading(false);
        return;
      }

      try {
        const data = await fetchCourseById(id, token);
        setCourse(data);
      } catch {
        setCourseError("Unable to fetch course details. Please login again.");
      } finally {
        setIsCourseLoading(false);
      }
    };

    loadCourse();
  }, [id, token]);

  if (isLoading) {
    return <div className="min-h-screen grid place-items-center">Loading...</div>;
  }
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (isCourseLoading) return <div className="min-h-screen grid place-items-center">Loading course...</div>;
  if (courseError) {
    return (
      <div className="min-h-screen grid place-items-center p-4">
        <div className="rounded-md bg-destructive/10 p-4 text-sm text-destructive">
          <p>{courseError}</p>
          <button className="mt-2 underline" onClick={logout}>Logout</button>
        </div>
      </div>
    );
  }
  if (!course) return <Navigate to="/dashboard" replace />;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* Header */}
        <div className="hero-gradient">
          <div className="container mx-auto px-4 py-12">
            <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-primary-foreground/70 hover:text-accent transition-colors mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Dashboard
            </Link>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1">
                <Badge className="bg-accent/20 text-accent border-accent/30 mb-3">{course.category}</Badge>
                <h1 className="text-3xl md:text-4xl font-bold font-display text-primary-foreground">
                  {course.title}
                </h1>
                <p className="mt-3 text-primary-foreground/75">{course.instructor}</p>
                <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-primary-foreground/70">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-accent text-accent" />{course.rating}</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{course.duration}</span>
                  <span className="flex items-center gap-1"><Users className="h-4 w-4" />{course.enrolled} students</span>
                  <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" />{course.lessons} lessons</span>
                </div>

                {course.progress !== undefined && course.progress > 0 && (
                  <div className="mt-6 max-w-md">
                    <div className="flex justify-between text-sm text-primary-foreground/70 mb-1">
                      <span>Your Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-primary-foreground/20">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="shrink-0">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full lg:w-80 h-48 lg:h-52 rounded-lg object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold font-display text-foreground">About This Course</h2>
                <p className="mt-3 text-muted-foreground leading-relaxed">{course.description}</p>
              </section>

              <section>
                <h2 className="text-2xl font-bold font-display text-foreground">Syllabus</h2>
                <div className="mt-4 space-y-3">
                  {course.syllabus.map((item, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-card p-4 card-hover">
                      <div className="flex items-center gap-3">
                        <PlayCircle className="h-5 w-5 text-accent" />
                        <span className="font-medium text-card-foreground">{item.title}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{item.duration}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div>
              <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
                <h3 className="font-display text-xl font-bold text-card-foreground">Course Info</h3>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Level</dt>
                    <dd className="font-medium text-card-foreground">{course.level}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Duration</dt>
                    <dd className="font-medium text-card-foreground">{course.duration}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Lessons</dt>
                    <dd className="font-medium text-card-foreground">{course.lessons}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Enrolled</dt>
                    <dd className="font-medium text-card-foreground">{course.enrolled}</dd>
                  </div>
                </dl>
                <Button className="mt-6 w-full bg-accent text-accent-foreground hover:bg-gold-light font-semibold" size="lg">
                  {course.progress && course.progress > 0 ? "Continue Learning" : "Enroll Now"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default CourseDetail;
