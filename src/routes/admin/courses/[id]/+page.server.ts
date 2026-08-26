import { redirect } from '@sveltejs/kit';
import { dbFrom } from '$lib/server/db';
import { courses, lessons } from '$lib/server/db/schema';
import { eq, asc } from 'drizzle-orm';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async ({ params, locals, platform }) => {
	if (!locals.user) throw redirect(303, '/login');
	const db = dbFrom(platform!.env!);
	const courseId = Number(params.id);
	const [course] = await db.select().from(courses).where(eq(courses.id, courseId));
	if (!course) throw redirect(303, '/admin');
	const rows = await db.select().from(lessons).where(eq(lessons.courseId, courseId)).orderBy(asc(lessons.orderNo));
	return { course, lessons: rows };
};

export const actions: Actions = {
	addLesson: async ({ params, request, locals, platform }) => {
		if (!locals.user) throw redirect(303, '/login');
		const db = dbFrom(platform!.env!);
		const courseId = Number(params.id);
		const form = await request.formData();
		const titleAr = String(form.get('titleAr') ?? '').trim();
		const orderNo = Number(form.get('orderNo') ?? 0);
		const isSample = form.get('isSample') === 'on' ? 1 : 0;
		const file = form.get('video');
		let streamUid: string | null = null;
		if (file && file instanceof File && file.size > 0) {
			// Upload raw file to R2, then hand off to Cloudflare Stream for transcoding.
			const env = platform!.env!;
			const key = `courses/${courseId}/${Date.now()}-${file.name}`;
			await env.MEDIA.put(key, new Uint8Array(await file.arrayBuffer()), {
				httpMetadata: { contentType: file.type }
			});
			const res = await fetch(
				`https://api.cloudflare.com/client/v4/accounts/${env.STREAM_ACCOUNT}/stream/copy`,
				{
					method: 'POST',
					headers: { Authorization: `Bearer ${env.STREAM_TOKEN}` },
					body: JSON.stringify({
						url: `https://media.math-engineer.pages.dev/${key}`,
						meta: { name: titleAr }
					})
				}
			);
			const json = await res.json();
			streamUid = json?.result?.uid ?? null;
		}
		await db.insert(lessons).values({ courseId, titleAr, orderNo, isSample, streamUid });
		return { success: true };
	}
};
