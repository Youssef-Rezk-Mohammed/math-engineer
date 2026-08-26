import { dbFrom } from '$lib/server/db';
import { contacts } from '$lib/server/db/schema';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, platform }) => {
		const db = dbFrom(platform!.env!);
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const phone = String(form.get('phone') ?? '').trim();
		const message = String(form.get('msg') ?? '').trim();
		if (!name) return { success: false, error: 'الاسم مطلوب' };
		await db.insert(contacts).values({ name, phone, message });
		return { success: true };
	}
};
