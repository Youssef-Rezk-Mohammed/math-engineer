import { redirect } from '@sveltejs/kit';
import { dbFrom } from '$lib/server/db';
import { courses, grades } from '$lib/server/db/schema';
import { desc } from 'drizzle-orm';
import type { PageServerLoad } from './$types';
import type { Actions } from './$types';

export const load: PageServerLoad = async ({ locals, platform }) => {
	if (!locals.user) throw redirect(303, '/login');
	const db = dbFrom(platform!.env!);
	const [rows, gradeRows] = await Promise.all([
		db.select().from(courses).orderBy(desc(courses.createdAt)),
		db.select().from(grades).orderBy(grades.level)
	]);
	return { courses: rows, grades: gradeRows };
};

export const actions: Actions = {
	create: async ({ request, locals, platform }) => {
		if (!locals.user) throw redirect(303, '/login');
		const db = dbFrom(platform!.env!);
		const form = await request.formData();
		const titleAr = String(form.get('titleAr') ?? '').trim();
		const gradeId = Number(form.get('gradeId'));
		const priceEgp = Number(form.get('priceEgp') ?? 0);
		const oldPriceEgp = form.get('oldPriceEgp') ? Number(form.get('oldPriceEgp')) : null;
		const descriptionAr = String(form.get('descriptionAr') ?? '').trim();
		const isFree = form.get('isFree') === 'on' ? 1 : 0;
		if (!titleAr || !gradeId) return { error: 'العنوان والسنة مطلوبان' };
		await db.insert(courses).values({
			teacherId: 1,
			gradeId,
			titleAr,
			descriptionAr,
			priceEgp: isFree ? 0 : priceEgp,
			oldPriceEgp,
			isFree
		});
		return { success: true };
	}
};
