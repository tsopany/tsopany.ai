// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	devServer: {port: 4000},
	app: {
		baseURL: '/',
		head: {
			htmlAttrs: {lang: 'en'},
			link: [{rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'}]
		}
	},
	nitro: {preset: 'github_pages'},
	devtools: {enabled: true},
	compatibilityDate: '2024-04-03'
});
