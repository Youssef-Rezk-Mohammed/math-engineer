import {
	sqliteTable,
	integer,
	text,
	index,
	uniqueIndex
} from 'drizzle-orm/sqlite-core';

export const teachers = sqliteTable('teachers', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	nameAr: text('name_ar').notNull(),
	nameEn: text('name_en'),
	slug: text('slug').notNull().unique(),
	bioAr: text('bio_ar'),
	photoUrl: text('photo_url'),
	createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
});

export const grades = sqliteTable('grades', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	level: text('level').notNull(),
	labelAr: text('label_ar').notNull(),
	labelEn: text('label_en'),
	track: text('track').notNull().default('general')
});

export const courses = sqliteTable(
	'courses',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		teacherId: integer('teacher_id').references(() => teachers.id),
		gradeId: integer('grade_id').references(() => grades.id),
		titleAr: text('title_ar').notNull(),
		titleEn: text('title_en'),
		descriptionAr: text('description_ar'),
		priceEgp: integer('price_egp').notNull().default(0),
		oldPriceEgp: integer('old_price_egp'),
		isFree: integer('is_free').notNull().default(0),
		coverUrl: text('cover_url'),
		createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
	},
	(t) => [index('idx_courses_grade').on(t.gradeId)]
);

export const lessons = sqliteTable(
	'lessons',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		courseId: integer('course_id').references(() => courses.id),
		titleAr: text('title_ar').notNull(),
		orderNo: integer('order_no').notNull().default(0),
		streamUid: text('stream_uid'),
		durationSec: integer('duration_sec'),
		isSample: integer('is_sample').notNull().default(0),
		createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
	},
	(t) => [index('idx_lessons_course').on(t.courseId)]
);

export const students = sqliteTable('students', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	email: text('email').unique(),
	phone: text('phone'),
	passwordHash: text('password_hash').notNull(),
	createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
});

export const enrollments = sqliteTable(
	'enrollments',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		studentId: integer('student_id').references(() => students.id),
		courseId: integer('course_id').references(() => courses.id),
		enrolledAt: text('enrolled_at').notNull().default('CURRENT_TIMESTAMP')
	},
	(t) => [uniqueIndex('uniq_enroll').on(t.studentId, t.courseId)]
);

export const progress = sqliteTable(
	'progress',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		studentId: integer('student_id').references(() => students.id),
		lessonId: integer('lesson_id').references(() => lessons.id),
		completed: integer('completed').notNull().default(0),
		updatedAt: text('updated_at').notNull().default('CURRENT_TIMESTAMP')
	},
	(t) => [uniqueIndex('uniq_progress').on(t.studentId, t.lessonId)]
);

export const quizzes = sqliteTable('quizzes', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	lessonId: integer('lesson_id').references(() => lessons.id),
	titleAr: text('title_ar').notNull(),
	createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
});

export const quizQuestions = sqliteTable('quiz_questions', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	quizId: integer('quiz_id').references(() => quizzes.id),
	questionAr: text('question_ar').notNull(),
	optionsJson: text('options_json').notNull(),
	answerIndex: integer('answer_index').notNull()
});

export const honorBoard = sqliteTable('honor_board', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	studentName: text('student_name').notNull(),
	tier: text('tier').notNull(),
	gradeId: integer('grade_id').references(() => grades.id),
	score: text('score'),
	year: integer('year'),
	createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
});

export const contacts = sqliteTable('contacts', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	name: text('name').notNull(),
	phone: text('phone'),
	message: text('message'),
	createdAt: text('created_at').notNull().default('CURRENT_TIMESTAMP')
});
