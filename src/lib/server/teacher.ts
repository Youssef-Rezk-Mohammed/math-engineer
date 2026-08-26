import type { SessionUser } from '$lib/server/session';

/** Teacher-only guard. Swap the check for a real teacher role column when you add it. */
export function requireTeacher(user: SessionUser | null): SessionUser {
	if (!user || user.role !== 'teacher') {
		throw new Response('Forbidden', { status: 403 });
	}
	return user;
}
