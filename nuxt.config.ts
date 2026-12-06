// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devServer: {port: 4000},
	app: {
		baseURL: '/',
		head: {
			htmlAttrs: {lang: 'en'},
			link: [
				{rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'},
				{rel: 'preconnect', href: 'https://fonts.googleapis.com'},
				{rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: ''},
				{rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap'}
			]
		}
	},
	css: ['~/assets/css/main.css'],
	nitro: {preset: 'github_pages'},
	devtools: {enabled: true},
	compatibilityDate: '2024-04-03'
});
