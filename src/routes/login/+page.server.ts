import { dbFrom } from '$lib/server/db';
import { students } from '$lib/server/db/schema';
import { eq } from 'drizzle-orm';
import { redirect } from '@sveltejs/kit';
import { verifyPassword } from '$lib/server/auth';
import { createSession } from '$lib/server/session';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request, platform, cookies }) => {
		const db = dbFrom(platform!.env!);
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');
		if (!email || !password) return { error: 'البريد وكلمة المرور مطلوبان' };
		const [student] = await db.select().from(students).where(eq(students.email, email));
		if (!student || !(await verifyPassword(password, student.passwordHash))) {
			return { error: 'بيانات الدخول غير صحيحة' };
		}
		await createSession(cookies, { id: student.id, name: student.name, email: student.email, role: 'student' }, platform?.env);
		throw redirect(303, '/dashboard');
	}
};
