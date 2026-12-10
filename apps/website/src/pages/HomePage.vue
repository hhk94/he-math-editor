<template>
	<div class="home">
		<!-- 首屏 -->
		<section class="hero">
			<div class="ws-container hero__inner">
				<span class="ws-badge">{{ t('home.badge') }}</span>
				<h1 class="hero__title">
					{{ t('home.heroTitleA') }}<br />
					<span class="hero__accent">{{ t('home.heroTitleB') }}</span>
				</h1>
				<p class="hero__tagline">{{ t('home.tagline') }}</p>
				<div class="hero__install">
					<code class="hero__cmd">pnpm add he-math-editor</code>
					<button class="hero__copy" type="button" @click="copyInstall">
						{{ installCopied ? t('common.copied') : t('common.copy') }}
					</button>
				</div>
				<div class="hero__actions">
					<RouterLink class="ws-btn ws-btn--primary" :to="{ name: 'docs' }">{{ t('home.btnDocs') }}</RouterLink>
					<RouterLink class="ws-btn ws-btn--ghost" :to="{ name: 'examples' }">{{ t('home.btnExamples') }}</RouterLink>
				</div>
			</div>
		</section>

		<!-- 动画演示：键入 Markdown → 真实组件渲染 -->
		<section class="ws-section">
			<div class="ws-container">
				<h2 class="ws-section__title">{{ t('home.demoTitle') }}</h2>
				<div class="demo">
					<div class="demo__pane">
						<div class="demo__pane-head">
							<span>{{ t('home.demoSource') }}</span>
							<span class="demo__dots" aria-hidden="true"><i /><i /><i /></span>
						</div>
						<pre class="demo__code"><code>{{ typedText }}<span class="demo__caret" aria-hidden="true" /></code></pre>
					</div>
					<div class="demo__pane demo__pane--render">
						<div class="demo__pane-head">
							<span>{{ t('home.demoRender') }}</span>
							<button class="demo__replay" type="button" @click="play">{{ t('home.demoReplay') }}</button>
						</div>
						<div class="demo__render">
							<HeMdViewer :markdown="renderText" />
						</div>
					</div>
				</div>
				<p class="demo__hint">{{ t('home.demoHint') }}</p>
			</div>
		</section>

		<!-- 核心特性 -->
		<section class="ws-section ws-section--alt">
			<div class="ws-container">
				<h2 class="ws-section__title">{{ t('home.featuresTitle') }}</h2>
				<div class="grid-3">
					<article v-for="f in copy.features" :key="f.title" class="ws-card">
						<div class="feature__icon" aria-hidden="true">{{ f.icon }}</div>
						<h3 class="ws-card__title">{{ f.title }}</h3>
						<p class="ws-card__desc">{{ f.desc }}</p>
					</article>
				</div>
			</div>
		</section>

		<!-- 组件构成 -->
		<section class="ws-section">
			<div class="ws-container">
				<h2 class="ws-section__title">{{ t('home.componentsTitle') }}</h2>
				<p class="ws-section__desc">{{ t('home.componentsDesc') }}</p>
				<div class="grid-2">
					<article v-for="c in copy.components" :key="c.name" class="ws-card comp-card">
						<code class="comp-card__name">{{ c.name }}</code>
						<p class="ws-card__desc">{{ c.desc }}</p>
					</article>
				</div>
			</div>
		</section>

		<!-- 适用场景 + 技术栈 -->
		<section class="ws-section ws-section--alt">
			<div class="ws-container">
				<h2 class="ws-section__title">{{ t('home.scenesTitle') }}</h2>
				<div class="grid-2">
					<article v-for="s in copy.scenes" :key="s.title" class="ws-card">
						<h3 class="ws-card__title">{{ s.title }}</h3>
						<p class="ws-card__desc">{{ s.desc }}</p>
					</article>
				</div>

				<h2 class="ws-section__title stack__title">{{ t('home.stackTitle') }}</h2>
				<div class="ws-table-wrap stack__table">
					<table class="ws-table">
						<tbody>
							<tr v-for="row in copy.stack" :key="row.k">
								<th>{{ row.k }}</th>
								<td>{{ row.v }}</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</section>

		<!-- 底部行动 -->
		<section class="ws-section">
			<div class="ws-container cta">
				<h2 class="ws-section__title">{{ t('home.ctaTitle') }}</h2>
				<p class="ws-section__desc">{{ t('home.ctaDesc') }}</p>
				<CodeBlock class="cta__code" :code="t('docs.installCmd')" lang="bash" />
				<div class="hero__actions cta__actions">
					<RouterLink class="ws-btn ws-btn--primary" :to="{ name: 'docs' }">{{ t('home.ctaDocs') }}</RouterLink>
					<RouterLink class="ws-btn ws-btn--ghost" :to="{ name: 'examples' }">{{ t('home.ctaExamples') }}</RouterLink>
				</div>
			</div>
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { HeMdViewer } from 'he-math-editor'
import CodeBlock from '@/components/CodeBlock.vue'
import zhCN from '@/i18n/locales/zh-CN'
import enUS from '@/i18n/locales/en-US'

const { t, locale } = useI18n()

/** 结构化文案（数组 / 表格）直接取语言包，简单文案走 t() */
const copy = computed(() => (locale.value === 'zh-CN' ? zhCN.home : enUS.home))

/* ---------- 安装命令复制 ---------- */
const installCopied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined
const copyInstall = async () => {
	try {
		await navigator.clipboard.writeText('pnpm add he-math-editor')
	} catch {
		return
	}
	installCopied.value = true
	clearTimeout(copiedTimer)
	copiedTimer = setTimeout(() => (installCopied.value = false), 1600)
}

/* ---------- 键入动画：左侧模拟输入，右侧真实 HeMdViewer 渲染 ---------- */
/** 注意：demoScript 含 LaTeX 花括号，必须绕过 vue-i18n 消息编译器（t()），直接取语言包字符串 */
const fullText = computed(() => copy.value.demoScript)
const typedLen = ref(0)
const typedText = computed(() => fullText.value.slice(0, typedLen.value))
/** 渲染器只在整行输完后更新，避免半截 LaTeX 命令触发 MathJax 报错提示 */
const renderText = computed(() => {
	if (typedLen.value >= fullText.value.length) return fullText.value
	return fullText.value.slice(0, fullText.value.lastIndexOf('\n', typedLen.value - 1) + 1)
})
let typeTimer: ReturnType<typeof setTimeout> | undefined

const stopTyping = () => {
	clearTimeout(typeTimer)
	typeTimer = undefined
}

const play = () => {
	stopTyping()
	typedLen.value = 0
	const step = () => {
		typedLen.value = Math.min(fullText.value.length, typedLen.value + 2 + Math.floor(Math.random() * 3))
		if (typedLen.value < fullText.value.length) {
			typeTimer = setTimeout(step, 55)
		}
	}
	typeTimer = setTimeout(step, 350)
}

watch(fullText, play) // 切换语言后用新文案重播
onMounted(play)
onBeforeUnmount(stopTyping)
</script>

<style scoped>
.hero {
	background:
		radial-gradient(1000px 420px at 18% -10%, rgba(59, 110, 245, 0.14), transparent 60%),
		radial-gradient(900px 380px at 86% -18%, rgba(123, 59, 245, 0.12), transparent 60%),
		#fff;
	padding: 72px 0 56px;
}

.hero__inner {
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
}

.hero__title {
	margin: 18px 0 0;
	font-size: 40px;
	line-height: 1.25;
	letter-spacing: -0.01em;
}

.hero__accent {
	background: linear-gradient(92deg, #3b6ef5, #7b3bf5);
	-webkit-background-clip: text;
	background-clip: text;
	color: transparent;
}

.hero__tagline {
	margin: 16px auto 24px;
	max-width: 640px;
	font-size: 15px;
	line-height: 1.85;
	color: var(--he-muted);
}

.hero__install {
	display: flex;
	align-items: center;
	gap: 10px;
	padding: 10px 12px 10px 18px;
	border: 1px solid var(--he-border);
	border-radius: 12px;
	background: var(--he-bg-soft);
}

.hero__cmd {
	font-size: 14px;
	color: var(--he-ink);
}

.hero__copy {
	height: 30px;
	padding: 0 12px;
	border: none;
	border-radius: 8px;
	background: var(--he-primary);
	color: #fff;
	font-size: 12px;
	cursor: pointer;
}

.hero__copy:hover {
	background: var(--he-primary-deep);
}

.hero__actions {
	display: flex;
	gap: 12px;
	margin-top: 24px;
}

/* ---------- 动画演示 ---------- */
.demo {
	display: grid;
	grid-template-columns: 1fr 1fr;
	border: 1px solid var(--he-border);
	border-radius: var(--he-radius);
	overflow: hidden;
	box-shadow: 0 12px 40px rgba(31, 35, 41, 0.08);
}

.demo__pane {
	min-width: 0;
	background: var(--he-code-bg);
}

.demo__pane--render {
	background: #fff;
	border-left: 1px solid var(--he-border);
}

.demo__pane-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 9px 14px;
	font-size: 12px;
	color: #8b949e;
	border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.demo__pane--render .demo__pane-head {
	border-bottom: 1px solid var(--he-border);
	color: var(--he-muted);
	background: var(--he-bg-soft);
}

.demo__dots {
	display: inline-flex;
	gap: 5px;
}

.demo__dots i {
	width: 9px;
	height: 9px;
	border-radius: 50%;
	background: #f66;
	animation: demo-blink 1.2s infinite;
}

.demo__dots i:nth-child(2) {
	background: #fc3;
	animation-delay: 0.2s;
}

.demo__dots i:nth-child(3) {
	background: #3c3;
	animation-delay: 0.4s;
}

@keyframes demo-blink {
	0%,
	100% {
		opacity: 1;
	}
	50% {
		opacity: 0.35;
	}
}

.demo__code {
	margin: 0;
	padding: 14px 16px 18px;
	min-height: 300px;
	font-size: 12.5px;
	line-height: 1.7;
	color: var(--he-code-ink);
	white-space: pre-wrap;
	word-break: break-word;
}

.demo__caret {
	display: inline-block;
	width: 2px;
	height: 1em;
	margin-left: 1px;
	vertical-align: text-bottom;
	background: #58a6ff;
	animation: demo-caret 1s steps(1) infinite;
}

@keyframes demo-caret {
	50% {
		opacity: 0;
	}
}

.demo__replay {
	border: 1px solid var(--he-border);
	background: #fff;
	border-radius: 7px;
	height: 24px;
	padding: 0 10px;
	font-size: 11px;
	color: var(--he-muted);
	cursor: pointer;
}

.demo__replay:hover {
	color: var(--he-primary);
	border-color: var(--he-primary);
}

.demo__render {
	min-height: 300px;
	padding: 14px 18px;
}

.demo__hint {
	margin: 14px 2px 0;
	font-size: 12px;
	color: var(--he-muted);
	text-align: center;
}

/* ---------- 网格 ---------- */
.grid-3 {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 16px;
}

.grid-2 {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 16px;
}

.feature__icon {
	font-size: 24px;
	margin-bottom: 10px;
	color: var(--he-primary);
	font-family: Georgia, 'Times New Roman', serif;
}

.comp-card__name {
	display: inline-block;
	margin-bottom: 8px;
	font-size: 14px;
	font-weight: 600;
	color: var(--he-primary-deep);
	background: var(--he-primary-soft);
	border-radius: 7px;
	padding: 3px 10px;
}

.stack__title {
	margin-top: 48px;
}

.stack__table {
	max-width: 640px;
	margin: 0 auto;
}

.cta {
	display: flex;
	flex-direction: column;
	align-items: center;
}

.cta__code {
	width: 100%;
	max-width: 460px;
}

.cta__actions {
	justify-content: center;
}

@media (max-width: 860px) {
	.hero__title {
		font-size: 30px;
	}

	.demo,
	.grid-3,
	.grid-2 {
		grid-template-columns: 1fr;
	}

	.demo__pane--render {
		border-left: none;
		border-top: 1px solid var(--he-border);
	}
}
</style>
