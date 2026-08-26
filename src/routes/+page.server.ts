import { dbFrom } from '$lib/server/db';
import { courses, grades, honorBoard } from '$lib/server/db/schema';
import { desc, eq } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	const db = dbFrom(platform!.env!);
	const [courseRows, gradeRows, honorRows] = await Promise.all([
		db.select().from(courses).orderBy(desc(courses.createdAt)).limit(6),
		db.select().from(grades).orderBy(grades.level),
		db.select().from(honorBoard).orderBy(honorBoard.tier)
	]);
	return { courses: courseRows, grades: gradeRows, honor: honorRows };
};
