import { drizzle } from 'drizzle-orm/d1';
import * as schema from './schema';

/** Returns a Drizzle client bound to the Cloudflare D1 instance. */
export function dbFrom(env: App.Platform['env']) {
	if (!env?.DB) throw new Error('D1 binding (DB) is not configured');
	return drizzle(env.DB, { schema });
}

export type DB = ReturnType<typeof dbFrom>;
