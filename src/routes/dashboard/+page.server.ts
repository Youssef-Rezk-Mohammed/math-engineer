import { redirect } from '@sveltejs/kit';
import { dbFrom } from '$lib/server/db';
import { enrollments, courses, lessons, progress } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals, platform }) => {
	if (!locals.user) throw redirect(303, '/login');
	const db = dbFrom(platform!.env!);
	const studentId = locals.user.id;

	const rows = await db
		.select({ courseId: courses.id, course: courses })
		.from(enrollments)
		.innerJoin(courses, eq(enrollments.courseId, courses.id))
		.where(eq(enrollments.studentId, studentId))
		.orderBy(desc(enrollments.enrolledAt));

	const myCourses: { course: (typeof courses.$inferSelect); total: number; pct: number }[] = [];
	for (const { course } of rows) {
		const total = await db.$count(lessons, eq(lessons.courseId, course.id));
		const doneRows = await db
			.select({ id: progress.id })
			.from(progress)
			.innerJoin(lessons, eq(progress.lessonId, lessons.id))
			.where(eq(progress.studentId, studentId) && eq(progress.completed, 1) && eq(lessons.courseId, course.id));
		const pct = total ? Math.round((doneRows.length / total) * 100) : 0;
		myCourses.push({ course, total, pct });
	}

	return { name: locals.user.name, myCourses };
};
