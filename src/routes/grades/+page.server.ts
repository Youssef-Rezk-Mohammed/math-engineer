import { dbFrom } from '$lib/server/db';
import { grades } from '$lib/server/db/schema';
import { asc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	const db = dbFrom(platform!.env!);
	const rows = await db.select().from(grades).orderBy(asc(grades.level));
	return { grades: rows };
};
