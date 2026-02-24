import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import pool from "./db.js";
import { authenticate, generateToken, requireAdmin } from "./auth.js";

dotenv.config({ path: ".env" });

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

const mapCourse = (row) => ({
  id: String(row.id),
  title: row.title,
  instructor: row.instructor,
  description: row.description,
  category: row.category,
  duration: row.duration,
  lessons: row.lessons,
  enrolled: row.enrolled,
  rating: Number(row.rating),
  progress: row.progress,
  image: row.image,
  level: row.level,
  syllabus: (() => {
    if (!row.syllabus_json) {
      return [];
    }

    if (Array.isArray(row.syllabus_json)) {
      return row.syllabus_json;
    }

    if (typeof row.syllabus_json === "string") {
      try {
        return JSON.parse(row.syllabus_json);
      } catch {
        return [];
      }
    }

    return [];
  })(),
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/auth/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  if (String(password).length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      "INSERT INTO students (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, passwordHash]
    );

    const insertedId = result.insertId;

    await pool.query(
      "INSERT INTO student_stats (student_id, enrolled_courses, hours_learned, certificates) VALUES (?, ?, ?, ?)",
      [insertedId, 0, 0, 0]
    );

    const token = generateToken({ id: insertedId, email });

    return res.status(201).json({
      token,
      user: {
        id: insertedId,
        name,
        email,
      },
    });
  } catch (error) {
    if (error && error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already registered" });
    }

    return res.status(500).json({ message: "Failed to signup", error: error.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, password_hash FROM students WHERE email = ? LIMIT 1",
      [email]
    );

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const student = rows[0];
    const isBcryptHash = typeof student.password_hash === "string" && student.password_hash.startsWith("$2");
    const isValid = isBcryptHash
      ? await bcrypt.compare(password, student.password_hash)
      : student.password_hash === password;

    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken({ id: student.id, email: student.email });

    return res.json({
      token,
      user: {
        id: student.id,
        name: student.name,
        email: student.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to login", error: error.message });
  }
});

app.post("/api/admin/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, password_hash FROM admins WHERE email = ? LIMIT 1",
      [email]
    );

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const admin = rows[0];
    const isBcryptHash = typeof admin.password_hash === "string" && admin.password_hash.startsWith("$2");
    const isValid = isBcryptHash
      ? await bcrypt.compare(password, admin.password_hash)
      : admin.password_hash === password;

    if (!isValid) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const token = generateToken({ id: admin.id, email: admin.email, role: "admin" });

    return res.json({
      token,
      user: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: "admin",
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to login admin", error: error.message });
  }
});

app.post("/api/admin/courses", authenticate, requireAdmin, async (req, res) => {
  const {
    title,
    instructor,
    description,
    category,
    duration,
    lessons,
    image,
    level,
    syllabus,
  } = req.body;

  if (!title || !instructor || !description || !category || !duration || !lessons || !image || !level) {
    return res.status(400).json({ message: "All required course fields must be provided" });
  }

  const normalizedSyllabus = Array.isArray(syllabus)
    ? syllabus
    : [{ title: "Course Introduction", duration: "30m" }];

  try {
    const [result] = await pool.query(
      `INSERT INTO courses
      (title, instructor, description, category, duration, lessons, enrolled, rating, progress, image, level, syllabus_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        instructor,
        description,
        category,
        duration,
        Number(lessons),
        0,
        4.5,
        0,
        image,
        level,
        JSON.stringify(normalizedSyllabus),
      ]
    );

    return res.status(201).json({
      message: "Course created successfully",
      courseId: result.insertId,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create course", error: error.message });
  }
});

app.get("/api/admin/users", authenticate, requireAdmin, async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, email, created_at FROM students ORDER BY id DESC"
    );

    return res.json({ users: Array.isArray(rows) ? rows : [] });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch users", error: error.message });
  }
});

app.get("/api/admin/courses", authenticate, requireAdmin, async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, instructor, category, duration, lessons, level FROM courses ORDER BY id DESC"
    );

    return res.json({ courses: Array.isArray(rows) ? rows : [] });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch admin courses", error: error.message });
  }
});

app.get("/api/dashboard/summary", authenticate, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT enrolled_courses, hours_learned, certificates FROM student_stats WHERE student_id = ? LIMIT 1",
      [req.user.id]
    );

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.json({
        summary: {
          enrolledCourses: 0,
          hoursLearned: 0,
          certificates: 0,
        },
      });
    }

    const stat = rows[0];

    return res.json({
      summary: {
        enrolledCourses: Number(stat.enrolled_courses || 0),
        hoursLearned: Number(stat.hours_learned || 0),
        certificates: Number(stat.certificates || 0),
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch dashboard summary", error: error.message });
  }
});

app.get("/api/courses", authenticate, async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, instructor, description, category, duration, lessons, enrolled, rating, progress, image, level, syllabus_json FROM courses ORDER BY id"
    );

    const courses = Array.isArray(rows) ? rows.map(mapCourse) : [];
    return res.json({ courses });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch courses", error: error.message });
  }
});

app.get("/api/courses/:id", authenticate, async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, title, instructor, description, category, duration, lessons, enrolled, rating, progress, image, level, syllabus_json FROM courses WHERE id = ? LIMIT 1",
      [req.params.id]
    );

    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(404).json({ message: "Course not found" });
    }

    return res.json({ course: mapCourse(rows[0]) });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch course", error: error.message });
  }
});

const ensureAdminSetup = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id INT PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(
    "INSERT IGNORE INTO admins (name, email, password_hash) VALUES (?, ?, ?)",
    ["Admin User", "admin@xyzonlms.com", "admin123"],
  );
};

const startServer = async () => {
  try {
    await ensureAdminSetup();
    app.listen(PORT, () => {
      console.log(`LMS API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to initialize server:", error.message);
    process.exit(1);
  }
};

startServer();
