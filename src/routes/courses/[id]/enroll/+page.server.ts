import { dbFrom } from '$lib/server/db';
import { enrollments, courses } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	if (!locals.user) throw redirect(303, '/login');
	const db = dbFrom(platform!.env!);
	const courseId = Number(params.id);
	const [course] = await db.select().from(courses).where(eq(courses.id, courseId));
	if (!course) throw redirect(303, '/courses');
	return { course };
};

export const actions: Actions = {
	default: async ({ params, locals, platform }) => {
		if (!locals.user) throw redirect(303, '/login');
		const db = dbFrom(platform!.env!);
		const courseId = Number(params.id);
		await db
			.insert(enrollments)
			.values({ studentId: locals.user.id, courseId })
			.onConflictDoNothing();
		return { ok: true };
	}
};
