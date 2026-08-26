import type { D1Database, R2Bucket } from '@cloudflare/workers-types';

declare global {
	namespace App {
		interface Platform {
			env?: {
				DB: D1Database;
				MEDIA: R2Bucket;
				JWT_SECRET?: string;
				STREAM_ACCOUNT?: string;
				STREAM_TOKEN?: string;
			};
		}
		interface Locals {
			user: import('$lib/server/session').SessionUser | null;
		}
	}
}

export {};
