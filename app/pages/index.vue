<script setup lang="ts">
useSeoMeta({
	title: 'TsopanyAI — Approve the plan. Vibe code with confidence.',
	description: 'Vibe coding, with a plan you approve. TsopanyAI plans the work with you, waits for your OK, then vibe codes exactly that, and nothing else, on your own machine.'
});

// Installers are attached to the latest published release of tsopany/ai under fixed names (its electron-builder.yml artifactName).
const releases = 'https://github.com/tsopany/ai/releases/latest/download';
const downloads = [
	{name: 'macOS', href: `${releases}/TsopanyAI-mac.dmg`},
	{name: 'Windows', href: `${releases}/TsopanyAI-win.exe`},
	{name: 'Linux', href: `${releases}/TsopanyAI-linux.AppImage`}
];

// Asked in the browser, so a new release shows without rebuilding the site. No release yet, or rate-limited: no version shown.
const version = ref('');
onMounted(async () => {
	try {
		const latest = await $fetch<{tag_name: string}>('https://api.github.com/repos/tsopany/ai/releases/latest');
		version.value = latest.tag_name.replace(/^v/, '');
	} catch { /* keep the line without a version */ }
});

const steps = [
	{title: 'Plan', text: 'Say what you want in plain words, or start from a saved plan template. TsopanyAI turns it into a clear, step-by-step plan.'},
	{title: 'Approve', text: 'Read the plan, change what you don\'t like, and approve it. Nothing gets built until you say so.'},
	{title: 'Vibe code', text: 'TsopanyAI builds the approved plan, step by step, and hands you a pull request with proof of every change.'}
];

const points = ['Your code stays on your machine', 'Optional sandbox (NVIDIA OpenShell)', 'Evidence on every change'];
</script>

<template>
	<div>
		<header class="wrap nav">
			<a href="#top" class="brand">
				<RobotMark width="36" height="36" aria-hidden="true" />
				<span class="brand-name">Tsopany<span>AI</span></span>
			</a>
			<nav>
				<a href="#how">How it works</a>
				<a href="https://tsopany.com" target="_blank" rel="noopener">by Tsopany ↗</a>
				<a href="#download" class="nav-cta">Download</a>
			</nav>
		</header>

		<section id="top" class="wrap hero">
			<div class="hero-text">
				<h1>Approve the plan.<br>Vibe code with confidence.</h1>
				<p class="lead">Vibe coding, with a plan you approve. TsopanyAI plans the work with you, waits for your OK, then vibe codes exactly that, and nothing else, on your own machine.</p>
				<div class="hero-cta">
					<a href="#download" class="btn btn-primary">
						<svg viewBox="0 0 24 24" width="20" height="20" class="icon" aria-hidden="true"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
						Download TsopanyAI
					</a>
					<span class="platforms">macOS · Windows · Linux</span>
				</div>
			</div>
			<div class="hero-art">
				<RobotMark width="300" height="300" role="img" aria-label="TsopanyAI robot" />
			</div>
		</section>

		<section class="band">
			<div class="wrap what">
				<h2>What is an agent harness?</h2>
				<p>An AI model on its own only writes text. The harness is everything around it that turns text into finished work: it gives the model a plan, the tools to edit and run code, a safe place to work, and checks every step before moving on. <strong>TsopanyAI is that harness, in one app.</strong></p>
			</div>
		</section>

		<section id="how" class="wrap how">
			<h2>How it works</h2>
			<ol class="steps">
				<li v-for="(step, i) in steps" :key="step.title">
					<span class="step-no">{{ i + 1 }}</span>
					<h3>{{ step.title }}</h3>
					<p>{{ step.text }}</p>
				</li>
			</ol>
			<ul class="points">
				<li v-for="point in points" :key="point">
					<svg viewBox="0 0 24 24" width="18" height="18" class="icon check" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
					{{ point }}
				</li>
			</ul>
		</section>

		<section id="download" class="dark">
			<div class="wrap download">
				<h2>Download TsopanyAI</h2>
				<p><template v-if="version">Version {{ version }} · </template>Free and open source under the <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0 (AGPL-3.0)</a></p>
				<div class="download-links">
					<a v-for="d in downloads" :key="d.name" :href="d.href" class="btn btn-light">
						<svg viewBox="0 0 24 24" width="20" height="20" class="icon" aria-hidden="true"><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></svg>
						{{ d.name }}
					</a>
				</div>
			</div>
		</section>

		<footer class="wrap footer">
			<a href="https://tsopany.com" target="_blank" rel="noopener" class="maker">
				<svg viewBox="0 0 100 100" width="32" height="32" aria-hidden="true">
					<g transform="translate(50 50) scale(0.9) translate(-51.5 -51.5)">
						<path d="M69.6 30.9 A36 36 0 1 0 42 90 A33 33 0 1 1 69.6 30.9 Z" fill="#2DA2D3" />
						<circle cx="74" cy="19" r="3.2" fill="#2DA2D3" />
						<path d="M20 48 C20 72 34 88 52 87 C66 86 76 72 80.8 57.6 L74.2 55.4 C68 66 57 73 46 72 C34 71 24 62 20 48 Z" fill="#1B77AB" />
						<path transform="translate(96.2 13.6) scale(2.2)" d="M0 0 L0 17 L-4 13 L-7 20 L-10 19 L-7 12 L-12 12 Z" fill="#FFFFFF" stroke="#1B77AB" stroke-width="1.3" stroke-linejoin="round" />
					</g>
				</svg>
				<span>Made by <strong>Tsopany</strong> · Code that flows</span>
			</a>
			<span>© 2026 Tsopany DOO, Belgrade · <a href="https://tsopany.com" target="_blank" rel="noopener">tsopany.com</a></span>
		</footer>
	</div>
</template>

<style scoped>
.wrap {
	max-width: 1120px;
	margin: 0 auto;
	padding-left: 24px;
	padding-right: 24px;
}

h1, h2 {
	font-family: 'Space Grotesk', sans-serif;
	letter-spacing: -0.02em;
}

.icon {
	fill: none;
	stroke: currentColor;
	stroke-width: 2;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.btn {
	display: inline-flex;
	align-items: center;
	gap: 10px;
	min-height: 52px;
	border-radius: 12px;
	text-decoration: none;
	font-weight: 600;
}

/* Nav */
.nav {
	padding-top: 20px;
	padding-bottom: 20px;
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	align-items: center;
	justify-content: space-between;
}

.brand {
	display: flex;
	align-items: center;
	gap: 10px;
	text-decoration: none;
	color: #0E1A2B;
}

.brand-name {
	font-family: 'Space Grotesk', sans-serif;
	font-weight: 700;
	font-size: 1.375rem;
	letter-spacing: -0.01em;
}

.brand-name span {
	color: #1B77AB;
}

nav {
	display: flex;
	flex-wrap: wrap;
	gap: 24px;
	align-items: center;
	font-size: 0.9375rem;
}

nav a {
	color: #3D4B5C;
	text-decoration: none;
}

nav a.nav-cta {
	display: inline-flex;
	align-items: center;
	min-height: 44px;
	padding: 0 18px;
	border-radius: 10px;
	background: #0E1A2B;
	color: #FFFFFF;
	font-weight: 600;
}

/* Hero */
.hero {
	padding-top: 72px;
	padding-bottom: 88px;
	display: flex;
	flex-wrap: wrap;
	gap: 48px;
	align-items: center;
}

.hero-text {
	flex: 999 1 520px;
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: 24px;
}

h1 {
	font-weight: 700;
	font-size: clamp(2.5rem, 5.5vw, 4rem);
	line-height: 1.05;
	letter-spacing: -0.03em;
}

.lead {
	font-size: 1.25rem;
	color: #3D4B5C;
	max-width: 34rem;
}

.hero-cta {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	align-items: center;
}

.btn-primary {
	padding: 0 26px;
	background: #1B77AB;
	color: #FFFFFF;
	font-size: 1.0625rem;
}

.platforms {
	font-size: 0.9375rem;
	color: #4A5868;
}

.hero-art {
	flex: 1 1 280px;
	display: flex;
	justify-content: center;
}

.hero-art svg {
	max-width: 100%;
	height: auto;
}

/* What is it */
.band {
	background: #F3F6F9;
}

.what {
	padding-top: 64px;
	padding-bottom: 64px;
	display: flex;
	flex-wrap: wrap;
	gap: 32px;
	align-items: baseline;
}

.what h2 {
	flex: 1 1 260px;
	font-size: 1.75rem;
}

.what p {
	flex: 999 1 520px;
	min-width: 0;
	font-size: 1.1875rem;
	color: #26323F;
}

/* How it works */
.how {
	padding-top: 88px;
	padding-bottom: 88px;
	display: flex;
	flex-direction: column;
	gap: 40px;
}

.how h2 {
	font-size: 2.25rem;
}

.steps,
.points {
	margin: 0;
	padding: 0;
	list-style: none;
}

.steps {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	gap: 24px;
}

.steps li {
	display: flex;
	flex-direction: column;
	gap: 12px;
	padding: 28px;
	border: 1px solid #DDE3EA;
	border-radius: 16px;
}

.step-no {
	font-family: 'Space Grotesk', sans-serif;
	font-weight: 700;
	font-size: 1rem;
	color: #1B77AB;
}

.steps h3 {
	font-size: 1.25rem;
}

.steps p {
	color: #3D4B5C;
}

.points {
	display: flex;
	flex-wrap: wrap;
	gap: 12px 32px;
	color: #26323F;
	font-size: 1rem;
}

.points li {
	display: flex;
	gap: 8px;
	align-items: center;
}

.check {
	stroke: #1B77AB;
	stroke-width: 2.5;
}

/* Download */
.dark {
	background: #0E1A2B;
	color: #FFFFFF;
}

.download {
	padding-top: 88px;
	padding-bottom: 88px;
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 28px;
	text-align: center;
}

.download h2 {
	font-size: 2.5rem;
}

.download p {
	color: #C3CEDA;
}

.download p a {
	color: inherit;
}

.download p a:hover {
	color: #FFFFFF;
}

.download-links {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
	justify-content: center;
}

.btn-light {
	padding: 0 24px;
	background: #2DA2D3;
	color: #0E1A2B;
}

/* Footer */
.footer {
	padding-top: 32px;
	padding-bottom: 32px;
	display: flex;
	flex-wrap: wrap;
	gap: 16px;
	align-items: center;
	justify-content: space-between;
	font-size: 0.9375rem;
	color: #4A5868;
}

.maker {
	display: flex;
	align-items: center;
	gap: 10px;
	text-decoration: none;
	color: #26323F;
}
</style>
