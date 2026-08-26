import { dbFrom } from '$lib/server/db';
import { courses, lessons, enrollments, grades } from '$lib/server/db/schema';
import { eq, asc } from 'drizzle-orm';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	const db = dbFrom(platform!.env!);
	const courseId = Number(params.id);
	const [course] = await db.select().from(courses).where(eq(courses.id, courseId));
	if (!course) throw error(404, 'الكورس غير موجود');

	const [lessonRows, grade] = await Promise.all([
		db.select().from(lessons).where(eq(lessons.courseId, courseId)).orderBy(asc(lessons.orderNo)),
		course.gradeId ? db.select().from(grades).where(eq(grades.id, course.gradeId)).get() : Promise.resolve(undefined)
	]);

	let enrolled = false;
	if (locals.user) {
		const e = await db
			.select()
			.from(enrollments)
			.where(eq(enrollments.courseId, courseId) && eq(enrollments.studentId, locals.user.id))
			.get();
		enrolled = !!e;
	}

	return { course, lessons: lessonRows, grade: grade ?? null, enrolled, isLoggedIn: !!locals.user };
};
