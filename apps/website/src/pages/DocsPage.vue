<template>
	<div class="ws-container ws-docs">
		<!-- 侧边目录 -->
		<aside class="ws-docs__toc">
			<div class="ws-docs__toc-title">{{ t('docs.tocTitle') }}</div>
			<a v-for="item in toc" :key="item.id" :href="`#/docs`" @click.prevent="scrollTo(item.id)">{{ item.label }}</a>
			<template v-for="c in d.components" :key="c.id">
				<a :href="'#/docs'" @click.prevent="scrollTo(c.id)">{{ c.name }}</a>
			</template>
			<a href="#/docs" @click.prevent="scrollTo('utilities')">{{ t('docs.secUtilities') }}</a>
			<a href="#/docs" @click.prevent="scrollTo('syntax')">{{ t('docs.secSyntax') }}</a>
			<a href="#/docs" @click.prevent="scrollTo('i18n')">{{ t('docs.secI18n') }}</a>
		</aside>

		<!-- 正文 -->
		<article class="ws-docs__body">
			<header class="docs-head">
				<h1>{{ t('docs.title') }}</h1>
				<p>{{ t('docs.subtitle') }}</p>
			</header>

			<!-- 安装 -->
			<section id="installation" class="ws-docs__section">
				<h2>{{ t('docs.secInstall') }}</h2>
				<p>{{ t('docs.installIntro') }}</p>
				<CodeBlock :code="d.installCmd" lang="bash" />
				<CodeBlock :code="d.installOther" lang="shell" />
			</section>

			<!-- 快速上手 -->
			<section id="quickstart" class="ws-docs__section">
				<h2>{{ t('docs.secQuickstart') }}</h2>
				<p>{{ t('docs.qsIntro') }}</p>
				<CodeBlock :code="d.qsCode" lang="ts" />
				<h3>{{ t('docs.qsOnDemandTitle') }}</h3>
				<CodeBlock :code="d.qsOnDemandCode" lang="vue" />
				<h3>{{ t('docs.qsOfflineTitle') }}</h3>
				<p>{{ t('docs.qsOfflineDesc') }}</p>
				<CodeBlock :code="d.qsOfflineCode" lang="ts" />
			</section>

			<!-- 入口 -->
			<section id="entries" class="ws-docs__section">
				<h2>{{ t('docs.secEntries') }}</h2>
				<div class="ws-table-wrap">
					<table class="ws-table">
						<thead>
							<tr>
								<th v-for="col in d.entriesTable.columns" :key="col">{{ col }}</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="(row, i) in d.entriesTable.rows" :key="i">
								<td><code>{{ row[0] }}</code></td>
								<td>{{ row[1] }}</td>
								<td>{{ row[2] }}</td>
							</tr>
						</tbody>
					</table>
				</div>
				<h3>{{ t('docs.mathjaxPriorityTitle') }}</h3>
				<ul>
					<li v-for="(line, i) in d.mathjaxPriority" :key="i">{{ line }}</li>
				</ul>
			</section>

			<!-- 组件 API -->
			<section id="components" class="ws-docs__section">
				<h2>{{ t('docs.secComponents') }}</h2>
				<div v-for="c in d.components" :key="c.id" :id="c.id" class="ws-docs__component">
					<h3 class="comp-name"><code>{{ c.name }}</code></h3>
					<p>{{ c.desc }}</p>

					<template v-if="c.props.length">
						<h4>{{ t('docs.propsTitle') }}</h4>
						<div class="ws-table-wrap">
							<table class="ws-table">
								<thead>
									<tr>
										<th v-for="col in d.propHead" :key="col">{{ col }}</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(row, i) in c.props" :key="i">
										<td><code>{{ row[0] }}</code></td>
										<td><code>{{ row[1] }}</code></td>
										<td><code>{{ row[2] }}</code></td>
										<td>{{ row[3] }}</td>
									</tr>
								</tbody>
							</table>
						</div>
					</template>

					<template v-if="c.events.length">
						<h4>{{ t('docs.eventsTitle') }}</h4>
						<div class="ws-table-wrap">
							<table class="ws-table">
								<thead>
									<tr>
										<th v-for="col in d.eventHead" :key="col">{{ col }}</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(row, i) in c.events" :key="i">
										<td><code>{{ row[0] }}</code></td>
										<td><code>{{ row[1] }}</code></td>
										<td>{{ row[2] }}</td>
									</tr>
								</tbody>
							</table>
						</div>
					</template>

					<template v-if="c.methods.length">
						<h4>{{ t('docs.methodsTitle') }}</h4>
						<div class="ws-table-wrap">
							<table class="ws-table">
								<thead>
									<tr>
										<th v-for="col in d.methodHead" :key="col">{{ col }}</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(row, i) in c.methods" :key="i">
										<td><code>{{ row[0] }}</code></td>
										<td>{{ row[1] }}</td>
									</tr>
								</tbody>
							</table>
						</div>
					</template>

					<h4>{{ t('docs.exampleTitle') }}</h4>
					<CodeBlock :code="c.example" lang="vue" />
				</div>
			</section>

			<!-- 工具函数 -->
			<section id="utilities" class="ws-docs__section">
				<h2>{{ t('docs.secUtilities') }}</h2>
				<p>{{ t('docs.utilitiesIntro') }}</p>
				<CodeBlock :code="d.utilitiesCode" lang="ts" />
			</section>

			<!-- 公式语法 -->
			<section id="syntax" class="ws-docs__section">
				<h2>{{ t('docs.secSyntax') }}</h2>
				<ul>
					<li v-for="(rule, i) in d.syntaxRules" :key="i">{{ rule }}</li>
				</ul>
				<CodeBlock :code="d.syntaxExample" lang="markdown" />
			</section>

			<!-- 国际化 -->
			<section id="i18n" class="ws-docs__section">
				<h2>{{ t('docs.secI18n') }}</h2>
				<p>{{ t('docs.i18nIntro') }}</p>
				<CodeBlock :code="d.i18nCode" lang="ts" />
				<p class="i18n-note">{{ t('docs.i18nNote') }}</p>
			</section>
		</article>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CodeBlock from '@/components/CodeBlock.vue'
import zhCN from '@/i18n/locales/zh-CN'
import enUS from '@/i18n/locales/en-US'

const { t, locale } = useI18n()

/** 结构化文档数据（表格 / 数组）直接取语言包 */
const d = computed(() => (locale.value === 'zh-CN' ? zhCN.docs : enUS.docs))

const toc = computed(() => [
	{ id: 'installation', label: t('docs.secInstall') },
	{ id: 'quickstart', label: t('docs.secQuickstart') },
	{ id: 'entries', label: t('docs.secEntries') },
	{ id: 'components', label: t('docs.secComponents') }
])

const scrollTo = (id: string) => {
	const el = document.getElementById(id)
	if (!el) return
	const top = Math.max(el.getBoundingClientRect().top + window.scrollY - 76, 0)
	// 即时滚动：避免与浏览器平滑滚动动画产生冲突
	window.scrollTo(0, top)
}
</script>

<style scoped>
.docs-head {
	margin-bottom: 32px;
}

.docs-head h1 {
	margin: 0 0 8px;
	font-size: 30px;
}

.docs-head p {
	margin: 0;
	color: var(--he-muted);
	font-size: 14px;
}

.comp-name code {
	font-size: 17px;
	font-weight: 600;
	color: var(--he-primary-deep);
	background: var(--he-primary-soft);
	border-radius: 7px;
	padding: 3px 10px;
}

.ws-docs__section h4 {
	margin: 20px 0 8px;
	font-size: 14px;
	color: var(--he-ink);
}

.ws-docs__section .ws-code + .ws-code {
	margin-top: 12px;
}

.i18n-note {
	font-size: 13px;
	color: var(--he-muted);
}
</style>
