import { defineConfig } from "drizzle-kit";

export default defineConfig({
	schema: "./database/schema/index.ts",
	out: "./drizzle",
	dialect: "sqlite",
	dbCredentials: {
		url: "./sqlite.db",
	},
});
