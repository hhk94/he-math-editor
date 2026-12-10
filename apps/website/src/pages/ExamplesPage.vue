<template>
	<div class="ws-container examples">
		<header class="examples__head">
			<h1>{{ t('examples.title') }}</h1>
			<p>{{ t('examples.subtitle') }}</p>
			<p class="examples__npm">{{ ex.npmNote }}</p>
		</header>

		<!-- 分栏编辑器 -->
		<section class="ex-card">
			<div class="ex-card__head">
				<h2>{{ t('examples.editorTitle') }}</h2>
				<p>{{ t('examples.editorDesc') }}</p>
			</div>
			<HeMdEditor v-model="editorMarkdown" />
		</section>

		<!-- 只读渲染 -->
		<section class="ex-card">
			<div class="ex-card__head">
				<h2>{{ t('examples.viewerTitle') }}</h2>
				<p>{{ t('examples.viewerDesc') }}</p>
			</div>
			<div class="ex-card__framed">
				<HeMdViewer :markdown="viewerMarkdown" />
			</div>
		</section>

		<!-- 公式弹窗 -->
		<section class="ex-card">
			<div class="ex-card__head">
				<h2>{{ t('examples.dialogTitle') }}</h2>
				<p>{{ t('examples.dialogDesc') }}</p>
			</div>
			<div class="ex-card__actions">
				<button class="ws-btn ws-btn--primary" type="button" @click="dialogVisible = true">
					{{ t('examples.openDialog') }}
				</button>
			</div>
			<p class="ex-latex">
				<span>{{ t('examples.currentLatex') }}</span>
				<code>{{ dialogLatex || t('examples.notSet') }}</code>
			</p>
			<div v-if="dialogLatex" class="ex-card__framed">
				<div class="ex-preview-title">{{ t('examples.renderResult') }}</div>
				<HeMathPreview :latex="dialogLatex" :display="dialogDisplay" />
			</div>
			<HeFormulaDialog
				v-model="dialogVisible"
				:latex="dialogLatex"
				:display="dialogDisplay"
				@confirm="onDialogConfirm"
			/>
		</section>

		<!-- 输入 + 预览 -->
		<section class="ex-card">
			<div class="ex-card__head">
				<h2>{{ t('examples.inputTitle') }}</h2>
				<p>{{ t('examples.inputDesc') }}</p>
			</div>
			<HeMathInput v-model="inputLatex" />
			<div class="ex-card__framed ex-mathpreview">
				<HeMathPreview :latex="inputLatex" :display="true" />
			</div>
		</section>

		<!-- 结构化公式编辑 -->
		<section class="ex-card">
			<div class="ex-card__head">
				<h2>{{ t('examples.feTitle') }}</h2>
				<p>{{ t('examples.feDesc') }}</p>
			</div>
			<HeFormulaEditor v-model="formulaEditorLatex" />
		</section>
	</div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { HeFormulaDialog, HeFormulaEditor, HeMathInput, HeMathPreview, HeMdEditor, HeMdViewer } from 'he-math-editor'
import zhCN from '@/i18n/locales/zh-CN'
import enUS from '@/i18n/locales/en-US'

const { t, locale } = useI18n()
const ex = computed(() => (locale.value === 'zh-CN' ? zhCN.examples : enUS.examples))

/* 分栏编辑器：初始为语言包示例内容，用户编辑后不再被覆盖；切语言时重置 */
const editorMarkdown = ref(ex.value.editorDefault)
watch(locale, () => {
	editorMarkdown.value = ex.value.editorDefault
})

/* 只读渲染内容 */
const viewerMarkdown = computed(() => ex.value.viewerDefault)

/* 公式弹窗 */
const dialogVisible = ref(false)
const dialogLatex = ref('')
const dialogDisplay = ref(true)
const onDialogConfirm = (latex: string, display: boolean) => {
	dialogLatex.value = latex
	dialogDisplay.value = display
}

/* MathLive 输入 + 预览 */
const inputLatex = ref('\\frac{a}{b} + \\sqrt{a^{2}+b^{2}}')

/* 结构化公式编辑 */
const formulaEditorLatex = ref('\\frac{1}{2}\\int_{0}^{\\pi} \\sin x\\,dx')
</script>

<style scoped>
.examples {
	padding-top: 32px;
}

.examples__head h1 {
	margin: 0 0 8px;
	font-size: 30px;
}

.examples__head > p {
	margin: 0;
	color: var(--he-muted);
	font-size: 14px;
}

.examples__npm {
	margin-top: 10px !important;
	font-size: 13px !important;
	color: var(--he-primary-deep) !important;
	background: var(--he-primary-soft);
	display: inline-block;
	border-radius: 8px;
	padding: 6px 12px;
}

.ex-card {
	margin-top: 36px;
	border: 1px solid var(--he-border);
	border-radius: var(--he-radius);
	padding: 20px;
	background: #fff;
}

.ex-card__head h2 {
	margin: 0 0 6px;
	font-size: 18px;
}

.ex-card__head p {
	margin: 0 0 14px;
	font-size: 13px;
	color: var(--he-muted);
	line-height: 1.7;
}

.ex-card__framed {
	border: 1px solid var(--he-border);
	border-radius: 10px;
	padding: 16px 18px;
	background: var(--he-bg-soft);
	margin-top: 14px;
}

.ex-preview-title {
	font-size: 12px;
	color: var(--he-muted);
	margin-bottom: 8px;
}

.ex-card__actions {
	margin-bottom: 8px;
}

.ex-latex {
	display: flex;
	align-items: center;
	gap: 8px;
	font-size: 13px;
	color: var(--he-muted);
	margin: 10px 0 0;
	word-break: break-all;
}

.ex-latex code {
	background: var(--he-bg-soft);
	border: 1px solid var(--he-border);
	border-radius: 6px;
	padding: 2px 8px;
	font-size: 12px;
	color: var(--he-ink);
}

.ex-mathpreview {
	display: flex;
	justify-content: center;
	min-height: 60px;
}
</style>
