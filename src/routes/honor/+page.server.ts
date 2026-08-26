import { dbFrom } from '$lib/server/db';
import { honorBoard } from '$lib/server/db/schema';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	const db = dbFrom(platform!.env!);
	const rows = await db.select().from(honorBoard).orderBy(honorBoard.tier);
	return { honor: rows };
};
