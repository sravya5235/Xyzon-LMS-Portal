import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { createCourseByAdmin, fetchAdminCourses, fetchAdminUsers } from "@/lib/api";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AdminUser {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

interface AdminCourse {
  id: number;
  title: string;
  instructor: string;
  category: string;
  duration: string;
  lessons: number;
  level: "Beginner" | "Intermediate" | "Advanced";
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const adminToken = localStorage.getItem("admin_token");
  const adminUser = localStorage.getItem("admin_user");

  const [title, setTitle] = useState("");
  const [instructor, setInstructor] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");
  const [lessons, setLessons] = useState(1);
  const [image, setImage] = useState("");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [syllabusInput, setSyllabusInput] = useState("Introduction|45m");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [courses, setCourses] = useState<AdminCourse[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [userSearch, setUserSearch] = useState("");
  const [courseSearch, setCourseSearch] = useState("");
  const [courseLevelFilter, setCourseLevelFilter] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");

  if (!adminToken || !adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const loadAdminData = async () => {
    try {
      const [usersData, coursesData] = await Promise.all([
        fetchAdminUsers(adminToken),
        fetchAdminCourses(adminToken),
      ]);

      setUsers(usersData);
      setCourses(coursesData);
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "Failed to load admin data");
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [adminToken]);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    navigate("/admin/login");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!title || !instructor || !description || !category || !duration || !image) {
      setError("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);
    setError("");
    setMessage("");

    const syllabus = syllabusInput
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [itemTitle, itemDuration] = line.split("|");
        return {
          title: (itemTitle || "Module").trim(),
          duration: (itemDuration || "30m").trim(),
        };
      });

    try {
      const response = await createCourseByAdmin(adminToken, {
        title,
        instructor,
        description,
        category,
        duration,
        lessons,
        image,
        level,
        syllabus,
      });

      setMessage(`Successfully added course (ID: ${response.courseId})`);
      setTitle("");
      setInstructor("");
      setDescription("");
      setCategory("");
      setDuration("");
      setLessons(1);
      setImage("");
      setLevel("Beginner");
      setSyllabusInput("Introduction|45m");
      await loadAdminData();
    } catch (apiError) {
      setError(apiError instanceof Error ? apiError.message : "Failed to create course");
    } finally {
      setIsSubmitting(false);
    }
  };

  const normalizedUserSearch = userSearch.trim().toLowerCase();
  const normalizedCourseSearch = courseSearch.trim().toLowerCase();

  const filteredUsers = users.filter((user) => {
    if (!normalizedUserSearch) {
      return true;
    }

    return (
      user.name.toLowerCase().includes(normalizedUserSearch)
      || user.email.toLowerCase().includes(normalizedUserSearch)
    );
  });

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = !normalizedCourseSearch
      || course.title.toLowerCase().includes(normalizedCourseSearch)
      || course.instructor.toLowerCase().includes(normalizedCourseSearch)
      || course.category.toLowerCase().includes(normalizedCourseSearch);

    const matchesLevel = courseLevelFilter === "All" || course.level === courseLevelFilter;

    return matchesSearch && matchesLevel;
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto max-w-7xl px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold font-display text-foreground">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-muted-foreground">Manage users, review courses, and add new courses</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>Admin Logout</Button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Registered Users</p>
            <p className="mt-2 text-3xl font-bold text-card-foreground">{users.length}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Courses Present</p>
            <p className="mt-2 text-3xl font-bold text-card-foreground">{courses.length}</p>
          </div>
        </div>

        {isLoadingData ? (
          <div className="mb-6 text-muted-foreground">Loading users and courses...</div>
        ) : (
          <div className="mb-8 space-y-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-xl font-semibold font-display text-card-foreground">Users Accessing Platform</h2>
              <div className="mt-4">
                <Input
                  placeholder="Search users by name or email"
                  value={userSearch}
                  onChange={(event) => setUserSearch(event.target.value)}
                />
              </div>
              <div className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
                {filteredUsers.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No users found.</p>
                ) : (
                  filteredUsers.map((user) => (
                    <div key={user.id} className="rounded-lg border border-border bg-background p-3">
                      <p className="font-medium text-card-foreground">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-xl font-semibold font-display text-card-foreground">Courses Present</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Input
                  placeholder="Search title, instructor, category"
                  value={courseSearch}
                  onChange={(event) => setCourseSearch(event.target.value)}
                />
                <select
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={courseLevelFilter}
                  onChange={(event) => setCourseLevelFilter(event.target.value as "All" | "Beginner" | "Intermediate" | "Advanced")}
                >
                  <option value="All">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
              <div className="mt-4 max-h-96 space-y-2 overflow-y-auto pr-1">
                {filteredCourses.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No courses found.</p>
                ) : (
                  filteredCourses.map((course) => (
                    <div key={course.id} className="rounded-lg border border-border bg-background p-3">
                      <p className="font-medium text-card-foreground">{course.title}</p>
                      <p className="text-sm text-muted-foreground">{course.instructor} • {course.level}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="text-xl font-semibold font-display text-card-foreground">Add New Course</h2>
          <p className="mt-1 text-sm text-muted-foreground">Fill course details to publish a new learning module</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
            {message && <div className="rounded-md bg-success/10 p-3 text-sm text-success">{message}</div>}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input id="title" value={title} onChange={(event) => setTitle(event.target.value)} disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instructor">Instructor</Label>
                <Input id="instructor" value={instructor} onChange={(event) => setInstructor(event.target.value)} disabled={isSubmitting} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={description} onChange={(event) => setDescription(event.target.value)} disabled={isSubmitting} />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" value={category} onChange={(event) => setCategory(event.target.value)} disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" value={duration} onChange={(event) => setDuration(event.target.value)} placeholder="6 weeks" disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lessons">Lessons</Label>
                <Input id="lessons" type="number" min={1} value={lessons} onChange={(event) => setLessons(Number(event.target.value))} disabled={isSubmitting} />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input id="image" value={image} onChange={(event) => setImage(event.target.value)} disabled={isSubmitting} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="level">Level</Label>
                <select
                  id="level"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={level}
                  onChange={(event) => setLevel(event.target.value as "Beginner" | "Intermediate" | "Advanced")}
                  disabled={isSubmitting}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="syllabus">Syllabus (one per line: title|duration)</Label>
              <Textarea
                id="syllabus"
                value={syllabusInput}
                onChange={(event) => setSyllabusInput(event.target.value)}
                disabled={isSubmitting}
                rows={5}
              />
            </div>

            <Button type="submit" className="bg-accent text-accent-foreground hover:bg-gold-light" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Add Course"}
            </Button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AdminDashboard;
