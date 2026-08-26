import { redirect } from '@sveltejs/kit';
import { destroySession } from '$lib/server/session';
import type { Actions } from './$types';

export const actions: Actions = {
	logout: async ({ cookies }) => {
		destroySession(cookies);
		throw redirect(303, '/');
	}
};
