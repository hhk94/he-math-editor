# he-math-editor

English | [简体中文](https://github.com/hhk94/he-math-editor/blob/master/README.zh-CN.md)

**Official website** (overview / docs / live examples, bilingual): <https://37ovpryadko1s0oeaj1.traesite.cn>

A math formula editor for Vue 3: a CodeMirror-based Markdown editor with atomic `$...$` / `$$...$$` formulas, a structured LaTeX formula editor, and MathJax rendering.

- `HeMdEditor`: split Markdown editor. Formulas are atomic labels; click a label to edit it in place.
- `HeFormulaEditor` / `HeFormulaDialog`: structured formula input (fractions, scripts, roots, integrals, matrices, operators, arrows, accents…) with live MathJax preview.
- `HeMdViewer`: read-only Markdown + formula renderer, without CodeMirror / MathLive.
- `HeMathPreview`: MathJax preview of a single formula.
- `HeMathInput`: MathLive-based input field.

## Install

```bash
npm install he-math-editor vue vue-i18n
```

`vue` and `vue-i18n` are peer dependencies and must be provided by the host app. Other runtime dependencies (`mathlive`, `codemirror`, `markdown-it`, `highlight.js`) are installed automatically.

## Usage

```ts
import { createApp } from 'vue'
import HeMathEditor from 'he-math-editor'
import 'he-math-editor/style.css'

createApp(App).use(HeMathEditor).mount('#app')
```

`app.use(HeMathEditor)` installs the bundled i18n instance (no host-side vue-i18n setup needed) and registers all components globally. Minimal usage:

```vue
<template>
  <HeMdEditor v-model="md" />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const md = ref('Inline formula $E=mc^2$, display formula:\n\n$$\n\\int_a^b f(x)\\,dx\n$$')
</script>
```

On-demand imports are tree-shakeable:

```ts
import { HeMdEditor, HeMdViewer, HeFormulaDialog } from 'he-math-editor'
import 'he-math-editor/style.css'
```

```vue
<HeMdViewer :markdown="markdown" />
```

## Entries

| Entry | Description |
| --- | --- |
| `he-math-editor` | Default entry. MathJax is lazily loaded from the npmmirror CDN in production. |
| `he-math-editor/full` | Same API, but bundles MathJax 3.2.2 (emitted as a static asset) for offline / self-contained deployments. |
| `he-math-editor/style.css` | Global styles: math fonts, Markdown typography, MathLive keyboard layering. Import it once. |

```ts
// Offline: no CDN dependency
import HeMathEditor from 'he-math-editor/full'
import 'he-math-editor/style.css'
app.use(HeMathEditor)
```

You can also point MathJax at your own host before the first render:

```ts
import { mathJaxService } from 'he-math-editor'

mathJaxService.configure({ source: '/mathjax/tex-svg.js' })
```

## i18n

The library ships `zh-CN` and `en-US` messages. `setLocale` / `getLocale` / `toggleLocale` are exported, and the current locale is persisted in `localStorage`. Host apps can merge their own messages into the exported `i18n` instance.

## Requirements

- Vue 3.5+
- vue-i18n 11+
- A modern browser with `contenteditable` support

## License

Dual licensed: **AGPL-3.0-or-later** for open-source use, or a **commercial license** for closed-source / proprietary use. See `LICENSE` in the package or contact <350839123@qq.com>.

## Links

- Website: <https://37ovpryadko1s0oeaj1.traesite.cn> ([Docs](https://37ovpryadko1s0oeaj1.traesite.cn/#/docs) / [Examples](https://37ovpryadko1s0oeaj1.traesite.cn/#/examples))
- Repository: <https://github.com/hhk94/he-math-editor>
- Mirror: <https://gitee.com/hkchina/he-math-editor>
- Issues: <https://github.com/hhk94/he-math-editor/issues>
