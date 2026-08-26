-- =========================================================
--  المهندس في الرياضيات — D1 schema (SQLite)
--  Run with: wrangler d1 execute math-engineer-db --local --file=./migrations/0000_init.sql
-- =========================================================

CREATE TABLE IF NOT EXISTS teachers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name_ar TEXT NOT NULL,
  name_en TEXT,
  slug TEXT UNIQUE NOT NULL,
  bio_ar TEXT,
  photo_url TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS grades (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  level TEXT NOT NULL,           -- '1', '2', '3'  (أولى/تانية/تالتة)
  label_ar TEXT NOT NULL,        -- 'الصف الأول الثانوي'
  label_en TEXT,
  track TEXT DEFAULT 'general'   -- general | azhar | palestine
);

CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER REFERENCES teachers(id) ON DELETE CASCADE,
  grade_id INTEGER REFERENCES grades(id) ON DELETE CASCADE,
  title_ar TEXT NOT NULL,
  title_en TEXT,
  description_ar TEXT,
  price_egp INTEGER NOT NULL DEFAULT 0,
  old_price_egp INTEGER,
  is_free INTEGER NOT NULL DEFAULT 0,
  cover_url TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_courses_grade ON courses(grade_id);

CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  title_ar TEXT NOT NULL,
  order_no INTEGER NOT NULL DEFAULT 0,
  stream_uid TEXT,               -- Cloudflare Stream video UID
  duration_sec INTEGER,
  is_sample INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_lessons_course ON lessons(course_id);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS enrollments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(student_id, course_id)
);

CREATE TABLE IF NOT EXISTS progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
  completed INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(student_id, lesson_id)
);

CREATE TABLE IF NOT EXISTS quizzes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
  title_ar TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS quiz_questions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  question_ar TEXT NOT NULL,
  options_json TEXT NOT NULL,    -- JSON array of choice strings
  answer_index INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS honor_board (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_name TEXT NOT NULL,
  tier TEXT NOT NULL,            -- diamond | gold | silver
  grade_id INTEGER REFERENCES grades(id) ON DELETE SET NULL,
  score TEXT,
  year INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS contacts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Seed: the teacher
INSERT INTO teachers (name_ar, name_en, slug, bio_ar) VALUES
  ('أ. رزق العسكري', 'Rezk Elaskary', 'rezk-elaskary',
   '«المهندس في الرياضيات» — خبرة في تدريس رياضيات الثانوية العامة والأزهرية بأسلوب مبسط.');

-- Seed: grades
INSERT INTO grades (level, label_ar, label_en, track) VALUES
  ('1', 'الصف الأول الثانوي', '1st Secondary', 'general'),
  ('2', 'الصف الثاني الثانوي', '2nd Secondary', 'general'),
  ('3', 'الصف الثالث الثانوي', '3rd Secondary', 'general');
