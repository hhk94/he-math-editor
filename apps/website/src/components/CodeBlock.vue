<template>
	<div class="ws-code">
		<div class="ws-code__bar">
			<span class="ws-code__lang">{{ lang }}</span>
			<button
				class="ws-code__copy"
				:class="{ 'is-copied': copied }"
				type="button"
				@click="copy"
			>
				{{ copied ? t('common.copied') : t('common.copy') }}
			</button>
		</div>
		<pre><code>{{ code }}</code></pre>
	</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const props = withDefaults(defineProps<{ code: string; lang?: string }>(), { lang: 'text' })

const { t } = useI18n()
const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const copy = async () => {
	try {
		await navigator.clipboard.writeText(props.code)
	} catch {
		// 剪贴板不可用（非安全上下文）时静默忽略
		return
	}
	copied.value = true
	clearTimeout(timer)
	timer = setTimeout(() => (copied.value = false), 1600)
}
</script>
