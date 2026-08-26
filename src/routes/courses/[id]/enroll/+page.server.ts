import { dbFrom } from '$lib/server/db';
import { enrollments } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ params, locals, platform }) => {
		if (!locals.user) throw redirect(303, '/login');
		const db = dbFrom(platform!.env!);
		const courseId = Number(params.id);
		await db
			.insert(enrollments)
			.values({ studentId: locals.user.id, courseId })
			.onConflictDoNothing();
		// Free courses: redirect straight into the first lesson; paid: back to course page.
		const { courses } = await import('$lib/server/db/schema');
		const [course] = await db.select().from(courses).where(eq(courses.id, courseId));
		if (course?.isFree) throw redirect(303, `/courses/${courseId}`);
		throw redirect(303, `/courses/${courseId}`);
	}
};
