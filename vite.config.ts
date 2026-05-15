import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const _host = process.env.TAURI_DEV_HOST;

export default defineConfig({
	publicDir: "public",
	plugins: [react(), tailwindcss()],
	envDir: fileURLToPath(new URL(".", import.meta.url)),
	envPrefix: ["VITE_", "TAURI_ENV_"],
	resolve: {
		alias: [
			{
				find: "@",
				replacement: fileURLToPath(new URL("./src", import.meta.url)),
			},
		],
	},
	build: {
		rollupOptions: {
			input: {
				main: fileURLToPath(new URL("./index.html", import.meta.url)),
			},
		},
	},
	clearScreen: false,
	server: {
		port: 1420,
		strictPort: true,
		host: "0.0.0.0",
		allowedHosts: ["macbook-pro.tailec1ed.ts.net"],
		watch: {
			ignored: ["**/src-tauri/**"],
		},
	},
});
