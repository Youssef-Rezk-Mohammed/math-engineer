import { dbFrom } from '$lib/server/db';
import { courses, grades } from '$lib/server/db/schema';
import { desc, like, or } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, platform }) => {
	const db = dbFrom(platform!.env!);
	const q = (url.searchParams.get('q') ?? '').trim();
	const rows = q
		? await db
				.select()
				.from(courses)
				.where(or(like(courses.titleAr, `%${q}%`), like(courses.descriptionAr, `%${q}%`)))
				.orderBy(desc(courses.createdAt))
		: await db.select().from(courses).orderBy(desc(courses.createdAt));
	const gradeRows = await db.select().from(grades).orderBy(grades.level);
	return { courses: rows, grades: gradeRows, q };
};
