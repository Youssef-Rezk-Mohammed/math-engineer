import { dbFrom } from '$lib/server/db';
import { grades, courses } from '$lib/server/db/schema';
import { eq, desc } from 'drizzle-orm';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, platform }) => {
	const db = dbFrom(platform!.env!);
	const gradeId = Number(params.id);
	const [grade] = await db.select().from(grades).where(eq(grades.id, gradeId));
	if (!grade) throw error(404, 'السنة غير موجودة');
	const courseRows = await db.select().from(courses).where(eq(courses.gradeId, gradeId)).orderBy(desc(courses.createdAt));
	return { grade, courses: courseRows };
};
