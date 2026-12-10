<template>
	<div class="app">
		<header class="app-header">
			<div class="app-header__inner">
				<RouterLink class="app-brand" to="/">
					<span class="app-brand__logo" aria-hidden="true">Σ</span>
					<span>heMathEditor</span>
				</RouterLink>
				<nav class="app-nav" :aria-label="t('nav.ariaLabel')">
					<RouterLink
						v-for="item in navItems"
						:key="item.name"
						class="app-nav__link"
						:to="{ name: item.name }"
						:aria-current="route.name === item.name ? 'page' : undefined"
					>
						{{ item.label }}
					</RouterLink>
				</nav>
				<div class="app-header__actions">
					<a
						class="app-header__ext"
						href="https://github.com/hhk94/he-math-editor"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
					>GitHub</a>
					<a
						class="app-header__ext"
						href="https://www.npmjs.com/package/he-math-editor"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="npm"
					>npm</a>
					<button
						class="app-lang"
						type="button"
						:title="locale === 'zh-CN' ? t('common.switchToEnglish') : t('common.switchToChinese')"
						:aria-label="locale === 'zh-CN' ? t('common.switchToEnglish') : t('common.switchToChinese')"
						@click="switchLanguage"
					>
						{{ locale === 'zh-CN' ? 'EN' : '中文' }}
					</button>
				</div>
			</div>
		</header>

		<main class="app-main">
			<RouterView v-slot="{ Component }">
				<KeepAlive>
					<component :is="Component" />
				</KeepAlive>
			</RouterView>
		</main>

		<footer class="app-footer">
			<div class="app-footer__inner">
				<div class="app-footer__brand">
					<div class="app-footer__title">heMathEditor</div>
					<p class="app-footer__desc">{{ t('footer.description') }}</p>
					<p class="app-footer__license">{{ t('footer.license') }}</p>
				</div>
				<div class="app-footer__col">
					<div class="app-footer__heading">{{ t('footer.resources') }}</div>
					<a href="https://www.npmjs.com/package/he-math-editor" target="_blank" rel="noopener noreferrer">npm</a>
					<a href="https://github.com/hhk94/he-math-editor" target="_blank" rel="noopener noreferrer">GitHub</a>
					<a href="https://github.com/hhk94/he-math-editor/blob/master/TOOLBAR.md" target="_blank" rel="noopener noreferrer">{{ t('footer.toolbar') }}</a>
					<a href="https://github.com/hhk94/he-math-editor/blob/master/CHANGELOG.md" target="_blank" rel="noopener noreferrer">{{ t('footer.changelog') }}</a>
					<a href="https://github.com/hhk94/he-math-editor/issues" target="_blank" rel="noopener noreferrer">{{ t('footer.issues') }}</a>
				</div>
			</div>
		</footer>
	</div>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { setLocale } from '@/i18n'

const { t, locale } = useI18n()
const route = useRoute()

const navItems = computed(() => [
	{ name: 'home' as const, label: t('nav.home') },
	{ name: 'docs' as const, label: t('nav.docs') },
	{ name: 'examples' as const, label: t('nav.examples') }
])

const titleKeys = { home: 'pageTitles.home', docs: 'pageTitles.docs', examples: 'pageTitles.examples' } as const

const applyDocumentTitle = () => {
	const key = titleKeys[(route.name as keyof typeof titleKeys) ?? 'home'] ?? titleKeys.home
	document.title = `${t(key)} · heMathEditor`
}

const switchLanguage = () => {
	setLocale(locale.value === 'zh-CN' ? 'en-US' : 'zh-CN')
}

applyDocumentTitle()
watch(() => route.name, applyDocumentTitle)
watch(locale, applyDocumentTitle)
</script>

<style scoped>
.app {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

.app-main {
	flex: 1;
}

.app-header {
	position: sticky;
	top: 0;
	z-index: 200;
	background: rgba(255, 255, 255, 0.92);
	backdrop-filter: blur(10px);
	border-bottom: 1px solid var(--he-border);
}

.app-header__inner {
	display: flex;
	align-items: center;
	gap: 24px;
	max-width: 1120px;
	margin: 0 auto;
	padding: 0 20px;
	height: 60px;
}

.app-brand {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 17px;
	font-weight: 700;
	color: var(--he-ink);
	text-decoration: none;
}

.app-brand__logo {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 26px;
	height: 26px;
	border-radius: 7px;
	background: linear-gradient(135deg, #3b6ef5, #7b3bf5);
	color: #fff;
	font-size: 16px;
	font-family: Georgia, 'Times New Roman', serif;
	font-style: italic;
}

.app-nav {
	display: flex;
	gap: 4px;
}

.app-nav__link {
	padding: 6px 14px;
	border-radius: 8px;
	font-size: 14px;
	color: var(--he-muted);
	text-decoration: none;
	transition: background 0.15s, color 0.15s;
}

.app-nav__link:hover {
	background: #f5f7fa;
	color: var(--he-ink);
}

.app-nav__link.router-link-active {
	background: var(--he-primary-soft);
	color: var(--he-primary);
	font-weight: 600;
}

.app-header__actions {
	display: flex;
	align-items: center;
	gap: 10px;
	margin-left: auto;
}

.app-header__ext {
	font-size: 13px;
	color: var(--he-muted);
	text-decoration: none;
}

.app-header__ext:hover {
	color: var(--he-primary);
}

.app-lang {
	min-width: 46px;
	height: 30px;
	padding: 0 10px;
	border: 1px solid var(--he-border);
	border-radius: 8px;
	background: #fff;
	font-size: 12px;
	color: var(--he-ink-soft);
	cursor: pointer;
	transition: all 0.15s;
}

.app-lang:hover {
	border-color: var(--he-primary);
	background: var(--he-primary-soft);
	color: var(--he-primary);
}

.app-footer {
	border-top: 1px solid var(--he-border);
	background: #fafbfd;
	margin-top: 64px;
}

.app-footer__inner {
	display: flex;
	gap: 48px;
	max-width: 1120px;
	margin: 0 auto;
	padding: 36px 20px;
}

.app-footer__title {
	font-weight: 700;
	color: var(--he-ink);
}

.app-footer__desc {
	margin: 8px 0 4px;
	font-size: 13px;
	color: var(--he-muted);
	max-width: 360px;
}

.app-footer__license {
	font-size: 12px;
	color: var(--he-muted);
}

.app-footer__col {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.app-footer__heading {
	font-size: 13px;
	font-weight: 600;
	color: var(--he-ink);
	margin-bottom: 2px;
}

.app-footer__col a {
	font-size: 13px;
	color: var(--he-muted);
	text-decoration: none;
}

.app-footer__col a:hover {
	color: var(--he-primary);
}

@media (max-width: 640px) {
	.app-header__inner {
		gap: 12px;
	}

	.app-header__ext {
		display: none;
	}

	.app-footer__inner {
		flex-direction: column;
		gap: 24px;
	}
}
</style>
