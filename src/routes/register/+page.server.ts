import { dbFrom } from '$lib/server/db';
import { students } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from '@sveltejs/kit';
import { hashPassword } from '$lib/server/auth';
import { createSession } from '$lib/server/session';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, platform, cookies }) => {
		const db = dbFrom(platform!.env!);
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim();
		const phone = String(form.get('phone') ?? '').trim();
		const password = String(form.get('password') ?? '');
		if (!name || !email || !password) return { error: 'كل الحقول مطلوبة' };
		const exists = await db.select({ id: students.id }).from(students).where(eq(students.email, email)).get();
		if (exists) return { error: 'البريد مسجّل مسبقاً' };
		const [row] = await db
			.insert(students)
			.values({ name, email, phone, passwordHash: await hashPassword(password) })
			.returning({ id: students.id });
		await createSession(cookies, { id: row.id, name, email, role: 'student' }, platform?.env);
		throw redirect(303, '/dashboard');
	}
};
