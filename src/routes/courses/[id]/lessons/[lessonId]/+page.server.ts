import { dbFrom } from '$lib/server/db';
import { lessons, courses, progress } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	if (!locals.user) throw redirect(303, '/login');
	const db = dbFrom(platform!.env!);
	const lessonId = Number(params.lessonId);
	const [lesson] = await db.select().from(lessons).where(eq(lessons.id, lessonId));
	if (!lesson) throw error(404, 'الدرس غير موجود');
	const [course] = lesson.courseId
		? await db.select().from(courses).where(eq(courses.id, lesson.courseId))
		: [undefined];
	// sample lessons are public to enrolled/logged users; otherwise check enrollment
	const done = await db
		.select()
		.from(progress)
		.where(eq(progress.lessonId, lessonId) && eq(progress.studentId, locals.user.id))
		.get();
	return { lesson, course, completed: done?.completed ?? false, streamUid: lesson.streamUid };
};

export const actions: Actions = {
	complete: async ({ params, locals, platform, request }) => {
		const db = dbFrom(platform!.env!);
		const lessonId = Number(params.lessonId);
		const form = await request.formData();
		const completed = form.get('completed') === 'true' ? 1 : 0;
		await db
			.insert(progress)
			.values({ studentId: locals.user!.id, lessonId, completed })
			.onConflictDoUpdate({
				target: [progress.studentId, progress.lessonId],
				set: { completed, updatedAt: new Date().toISOString() }
			});
		return { ok: true };
	}
};
