import { defineConfig } from 'drizzle-kit';

export default defineConfig({
	dialect: 'sqlite',
	driver: 'd1-http',
	dbCredentials: {
		accountId: process.env.CF_ACCOUNT_ID ?? 'local',
		databaseId: process.env.CF_DATABASE_ID ?? 'local',
		token: process.env.CF_D1_TOKEN
	},
	schema: './src/lib/server/db/schema.ts',
	out: './migrations',
	verbose: true
});
