import type { Handle } from '@sveltejs/kit';
import { getSession } from '$lib/server/session';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.user = await getSession(event.cookies, event.platform?.env);
	return resolve(event);
};
