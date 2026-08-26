import type { Cookies } from '@sveltejs/kit';
import { verifyToken, signToken } from '$lib/server/auth';

const COOKIE = 'me_session';
const SECRET = (env?: App.Platform['env']) => env?.JWT_SECRET ?? 'dev_only_local_secret_change_me';

export interface SessionUser {
	id: number;
	name: string;
	email: string | null;
	role: 'student' | 'teacher';
}

export async function createSession(cookies: Cookies, user: SessionUser, env?: App.Platform['env']) {
	const token = await signToken({ ...user }, SECRET(env));
	cookies.set(COOKIE, token, {
		path: '/',
		httpOnly: true,
		sameSite: 'lax',
		secure: true,
		maxAge: 60 * 60 * 24 * 30
	});
}

export async function getSession(cookies: Cookies, env?: App.Platform['env']): Promise<SessionUser | null> {
	const token = cookies.get(COOKIE);
	if (!token) return null;
	const payload = await verifyToken(token, SECRET(env));
	if (!payload) return null;
	return {
		id: Number(payload.id),
		name: String(payload.name),
		email: payload.email ? String(payload.email) : null,
		role: (payload.role as SessionUser['role']) ?? 'student'
	};
}

export function destroySession(cookies: Cookies) {
	cookies.delete(COOKIE, { path: '/' });
}
