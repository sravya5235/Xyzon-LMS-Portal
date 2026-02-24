import { Course } from "@/types/course";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

interface LoginResponse {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
}

interface AdminLoginResponse extends LoginResponse {
  user: LoginResponse["user"] & {
    role: "admin";
  };
}

interface CoursesResponse {
  courses: Course[];
}

interface CourseResponse {
  course: Course;
}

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

const readErrorMessage = async (response: Response, fallback: string) => {
  try {
    const payload = await response.json();
    if (payload?.message) {
      return payload.message;
    }
    return fallback;
  } catch {
    return fallback;
  }
};

const buildHeaders = (token?: string) => {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

export const loginStudent = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Invalid credentials"));
  }

  return response.json();
};

export const signupStudent = async (
  name: string,
  email: string,
  password: string,
): Promise<LoginResponse> => {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify({ name, email, password }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Failed to signup"));
  }

  return response.json();
};

export const fetchCourses = async (token: string): Promise<Course[]> => {
  const response = await fetch(`${API_BASE_URL}/courses`, {
    method: "GET",
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Failed to load courses");
  }

  const data: CoursesResponse = await response.json();
  return data.courses;
};

export const fetchCourseById = async (courseId: string, token: string): Promise<Course> => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
    method: "GET",
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw new Error("Failed to load course details");
  }

  const data: CourseResponse = await response.json();
  return data.course;
};

export const loginAdmin = async (email: string, password: string): Promise<AdminLoginResponse> => {
  const response = await fetch(`${API_BASE_URL}/admin/login`, {
    method: "POST",
    headers: buildHeaders(),
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Invalid admin credentials"));
  }

  return response.json();
};

export const createCourseByAdmin = async (
  token: string,
  payload: {
    title: string;
    instructor: string;
    description: string;
    category: string;
    duration: string;
    lessons: number;
    image: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    syllabus: { title: string; duration: string }[];
  },
) => {
  const response = await fetch(`${API_BASE_URL}/admin/courses`, {
    method: "POST",
    headers: buildHeaders(token),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Failed to create course"));
  }

  return response.json();
};

export const fetchAdminUsers = async (token: string): Promise<AdminUser[]> => {
  const response = await fetch(`${API_BASE_URL}/admin/users`, {
    method: "GET",
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Failed to fetch users"));
  }

  const data = await response.json();
  return data.users || [];
};

export const fetchAdminCourses = async (token: string): Promise<AdminCourse[]> => {
  const response = await fetch(`${API_BASE_URL}/admin/courses`, {
    method: "GET",
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Failed to fetch courses"));
  }

  const data = await response.json();
  return data.courses || [];
};

export const fetchDashboardSummary = async (token: string) => {
  const response = await fetch(`${API_BASE_URL}/dashboard/summary`, {
    method: "GET",
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw new Error(await readErrorMessage(response, "Failed to fetch summary"));
  }

  const data = await response.json();
  return data.summary || { enrolledCourses: 0, hoursLearned: 0, certificates: 0 };
};
