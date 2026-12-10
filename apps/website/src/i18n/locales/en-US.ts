import type { WebsiteMessages } from './zh-CN'

/** Website English copy; structure mirrors zh-CN */
const messages = {
	common: {
		switchToEnglish: 'Switch to English',
		switchToChinese: '切换到中文',
		copy: 'Copy',
		copied: 'Copied'
	},
	nav: {
		ariaLabel: 'Site navigation',
		home: 'Home',
		docs: 'Docs',
		examples: 'Examples'
	},
	pageTitles: {
		home: 'Home',
		docs: 'Docs',
		examples: 'Examples'
	},
	footer: {
		description: 'A Vue 3 math formula editor powered by MathLive + MathJax',
		resources: 'Resources',
		doc: 'Documentation',
		changelog: 'Changelog',
		toolbar: 'Toolbar support',
		issues: 'Issues',
		license: 'AGPL-3.0 / commercial dual licensing'
	},
	home: {
		badge: 'v0.2.0 · published on npm',
		heroTitleA: 'Math formulas,',
		heroTitleB: 'done right in Markdown',
		tagline: 'heMathEditor is built on Vue 3 + MathLive + MathJax: formulas are embedded in Markdown as atomic labels, clicking one opens a structured WYSIWYG formula editor, and both editing and display components work out of the box.',
		installLabel: 'Install',
		btnDocs: 'Read the docs',
		btnExamples: 'Try it live',
		demoTitle: 'Live demo: type Markdown on the left, rendered instantly on the right',
		demoSource: 'Markdown source',
		demoRender: 'Live render',
		demoReplay: 'Replay',
		demoHint: 'The right pane is the real HeMdViewer from the npm package; the typing is simulated as an animation.',
		demoScript: '## Newton\'s second law\n\nForce changes the state of motion of a body:\n\n$$F = m a$$\n\nwhere $m$ is the mass and $a$ the acceleration.\n\n- General form: $F = \\frac{dp}{dt}$\n- Mass–energy: $E = mc^2$',
		featuresTitle: 'Features',
		features: [
			{
				icon: '⚛',
				title: 'Atomic formulas',
				desc: 'Inline $...$ and display $$...$$ collapse into a single label inside the editor — no partial edits or accidental character loss. Click a label to edit again.'
			},
			{
				icon: '∑',
				title: 'Structured formula input',
				desc: 'A custom formula editing area: fractions, scripts, radicals, integrals, matrices, brackets and arrow annotations are clickable edit slots — no LaTeX commands required.'
			},
			{
				icon: '👁',
				title: 'Split live preview',
				desc: 'Markdown and formulas render in sync (250 ms debounce) with syntax-highlighted code blocks — true WYSIWYG.'
			},
			{
				icon: '📄',
				title: 'Read-only viewer',
				desc: 'HeMdViewer renders Markdown and formulas from your backend without loading CodeMirror / MathLive — lighter for display scenarios.'
			},
			{
				icon: '📡',
				title: 'Offline ready',
				desc: 'The he-math-editor/full entry bundles MathJax 3.2.2 and math fonts — no CDN dependency, ideal for intranets.'
			},
			{
				icon: '🌐',
				title: 'i18n built in',
				desc: 'vue-i18n based component messages and locale APIs — one call to setLocale switches between zh-CN and en-US.'
			}
		],
		componentsTitle: 'Components',
		componentsDesc: 'Six core components plus pure-function utilities (formula parsing, Markdown rendering, MathJax service), all tree-shakeable.',
		components: [
			{ name: 'HeMdEditor', desc: 'Split Markdown editor: toolbar + atomic formulas + live preview' },
			{ name: 'HeMdViewer', desc: 'Read-only Markdown + formula renderer' },
			{ name: 'HeFormulaDialog', desc: 'Formula dialog container (overlay / title / footer)' },
			{ name: 'HeFormulaEditor', desc: 'Structured formula editing UI (toolbar + editable area + preview)' },
			{ name: 'HeMathInput', desc: 'MathLive input field bound to LaTeX via v-model' },
			{ name: 'HeMathPreview', desc: 'MathJax formula preview component' }
		],
		scenesTitle: 'Use cases',
		scenes: [
			{ title: 'Question banks / exams', desc: 'Teachers author formula-rich questions; students view them read-only.' },
			{ title: 'Courseware & handouts', desc: 'Write in Markdown, typeset formulas precisely.' },
			{ title: 'Blogs & notes', desc: 'Editor in the admin, HeMdViewer on the public site.' },
			{ title: 'Research collaboration', desc: 'Insert formulas into discussions and reviews on the fly.' }
		],
		stackTitle: 'Tech stack',
		stack: [
			{ k: 'Framework', v: 'Vue 3.5 · TypeScript' },
			{ k: 'Editor core', v: 'CodeMirror 6' },
			{ k: 'Markdown', v: 'markdown-it 14 + highlight.js 11' },
			{ k: 'Formula rendering', v: 'MathJax 3.2.2 (tex-svg)' },
			{ k: 'Formula input', v: 'Custom structured editing + MathLive 0.100' },
			{ k: 'i18n', v: 'vue-i18n 11 (zh-CN / en-US)' }
		],
		ctaTitle: 'Integrate in three minutes',
		ctaDesc: 'Install the package and app.use the plugin — all components and the bundled i18n are ready immediately.',
		ctaDocs: 'Read the integration docs',
		ctaExamples: 'See the full examples'
	},
	docs: {
		title: 'Docs',
		subtitle: 'Installation, quick start, component APIs and utilities.',
		tocTitle: 'On this page',
		secInstall: 'Installation',
		installIntro: 'he-math-editor is published on npm. vue (^3.5.13) and vue-i18n (^11.4.16) are peerDependencies provided by the host app; CodeMirror, markdown-it, MathLive and highlight.js resolve automatically on install.',
		installCmd: 'pnpm add he-math-editor',
		installOther: '# npm\nnpm i he-math-editor\n\n# yarn\nyarn add he-math-editor',
		secQuickstart: 'Quick start',
		qsIntro: 'Full install is recommended: app.use(HeMathEditor) installs the bundled i18n and registers every component globally. Then import the global stylesheet.',
		qsCode: "import { createApp } from 'vue'\nimport HeMathEditor from 'he-math-editor'\nimport 'he-math-editor/style.css'\nimport App from './App.vue'\n\nconst app = createApp(App)\napp.use(HeMathEditor)\napp.mount('#app')",
		qsOnDemandTitle: 'On-demand imports (tree-shaking)',
		qsOnDemandCode: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMdEditor } from 'he-math-editor'\nimport 'he-math-editor/style.css'\n\nconst md = ref('# Title\n\nInline formula $E=mc^2$')\n</" + 'script>\n\n<template>\n  <HeMdEditor v-model="md" preview />\n</template>',
		qsOfflineTitle: 'Offline / intranet environments',
		qsOfflineDesc: 'Switch the entry to he-math-editor/full: MathJax (tex-svg.js 3.2.2) is built into the host bundle and never touches a CDN at runtime. The API is identical to the main entry.',
		qsOfflineCode: "import HeMathEditor from 'he-math-editor/full'\nimport 'he-math-editor/style.css'\n\napp.use(HeMathEditor)",
		secEntries: 'Entries & MathJax source',
		entriesTable: {
			columns: ['Entry', 'Contents', 'When to use'],
			rows: [
				['he-math-editor', 'Components + core + services + i18n', 'Default; production loads MathJax from the npmmirror CDN'],
				['he-math-editor/full', 'Same, with MathJax assets bundled', 'Offline / intranet deployments'],
				['he-math-editor/style.css', 'Global styles: math fonts + Markdown typography', 'Required once in every scenario']
			]
		},
		mathjaxPriorityTitle: 'MathJax script source priority',
		mathjaxPriority: [
			"mathJaxService.configure({ source }): self-hosted / private CDN",
			'he-math-editor/full: bundled tex-svg.js',
			'Default: local public/mathjax in dev, npmmirror CDN in production'
		],
		secComponents: 'Component APIs',
		propHead: ['Prop', 'Type', 'Default', 'Description'],
		eventHead: ['Event', 'Payload', 'Description'],
		methodHead: ['Method', 'Description'],
		propsTitle: 'Props',
		eventsTitle: 'Events',
		methodsTitle: 'Exposed methods',
		exampleTitle: 'Example',
		components: [
			{
				id: 'hemdeditor',
				name: 'HeMdEditor',
				desc: 'Split Markdown editor with a built-in toolbar, atomic formulas and a live preview pane.',
				props: [
					['modelValue', 'string', "''", 'Markdown source; supports v-model'],
					['preview', 'boolean', 'true', 'Show the live preview pane'],
					['placeholder', 'string', "''", 'Editor placeholder']
				],
				events: [['update:modelValue', '(value: string)', 'Emitted when the content changes']],
				methods: [
					['focus()', 'Focus the editor'],
					['insertText(text: string)', 'Insert text at the cursor'],
					['getValue(): string', 'Get the current Markdown source']
				],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMdEditor } from 'he-math-editor'\n\nconst md = ref('Inline formula $E=mc^2$')\n</" + 'script>\n\n<template>\n  <HeMdEditor v-model="md" preview />\n</template>'
			},
			{
				id: 'hemdviewer',
				name: 'HeMdViewer',
				desc: 'Read-only renderer for backend Markdown and formulas; loads neither CodeMirror nor MathLive.',
				props: [
					['markdown', 'string', "''", 'Markdown source; supports $...$ / $$...$$'],
					['emptyText', 'string', "''", 'Placeholder when the content is empty']
				],
				events: [],
				methods: [],
				example: "<script setup lang=\"ts\">\nimport { HeMdViewer } from 'he-math-editor'\n\nconst markdown = '## Title\\n\\nInline formula $a^2+b^2=c^2$'\n</" + 'script>\n\n<template>\n  <HeMdViewer :markdown="markdown" empty-text="No content" />\n</template>'
			},
			{
				id: 'heformuladialog',
				name: 'HeFormulaDialog',
				desc: 'Modal container for formula editing: overlay, title, footer buttons and open state only; the editing UI is HeFormulaEditor.',
				props: [
					['modelValue', 'boolean', '—', 'Dialog open state; supports v-model'],
					['latex', 'string', "''", 'Initial text (LaTeX or Unicode math text)'],
					['display', 'boolean', 'true', 'Whether the initial formula is display mode'],
					['title', 'string', 'built-in copy', 'Dialog title'],
					['confirmText', 'string', 'built-in copy', 'Confirm button label'],
					['cancelText', 'string', 'built-in copy', 'Cancel button label']
				],
				events: [
					['update:modelValue', '(visible: boolean)', 'Visibility changed'],
					['confirm', '(latex: string, display: boolean)', 'Confirm with the edited text and display flag']
				],
				methods: [],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeFormulaDialog } from 'he-math-editor'\n\nconst visible = ref(false)\nconst latex = ref('')\nconst display = ref(true)\n</" + 'script>\n\n<template>\n  <button @click="visible = true">Insert formula</button>\n  <HeFormulaDialog\n    v-model="visible"\n    :latex="latex"\n    :display="display"\n    @confirm="(tex, isDisplay) => { latex = tex; display = isDisplay }"\n  />\n</template>'
			},
			{
				id: 'heformulaeditor',
				name: 'HeFormulaEditor',
				desc: 'Structured formula editing UI: raw LaTeX, an editable formula area and a MathJax preview, kept in sync. Used inside the dialog and standalone.',
				props: [
					['modelValue', 'string', "''", 'Formula text; supports v-model'],
					['display', 'boolean', 'true', 'Display-mode flag; supports v-model:display'],
					['placeholder', 'string', 'built-in copy', 'Input placeholder']
				],
				events: [
					['update:modelValue', '(value: string)', 'Formula text changed'],
					['update:display', '(display: boolean)', 'Display flag changed']
				],
				methods: [
					['focus()', 'Focus the input'],
					['validate(): boolean', 'Validate non-empty and show an inline error'],
					['clear()', 'Clear the input and focus']
				],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeFormulaEditor } from 'he-math-editor'\n\nconst formula = ref('a+b=12×3')\nconst display = ref(false)\n</" + 'script>\n\n<template>\n  <HeFormulaEditor v-model="formula" v-model:display="display" />\n</template>'
			},
			{
				id: 'hemathinput',
				name: 'HeMathInput',
				desc: 'MathLive formula input bound to a LaTeX string via v-model.',
				props: [['modelValue', 'string', "''", 'LaTeX source']],
				events: [['update:modelValue', '(value: string)', 'Emitted when the input changes']],
				methods: [['focus() / insert(latex) / getValue()', 'Focus / insert a formula / read the value']],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMathInput, HeMathPreview } from 'he-math-editor'\n\nconst latex = ref('\\\\frac{a}{b}')\n</" + 'script>\n\n<template>\n  <HeMathInput v-model="latex" />\n  <HeMathPreview :latex="latex" />\n</template>'
			},
			{
				id: 'hemathpreview',
				name: 'HeMathPreview',
				desc: 'MathJax formula preview component.',
				props: [
					['latex', 'string', "''", 'LaTeX to render'],
					['display', 'boolean', 'false', 'true renders display math (\\[...\\]), false inline (\\(...\\))']
				],
				events: [],
				methods: [],
				example: '<HeMathPreview :latex="latex" :display="true" />'
			}
		],
		secUtilities: 'Utilities',
		utilitiesIntro: 'Beyond components, the main entry exports formula parsing, Markdown rendering and the MathJax service as pure-function capabilities.',
		utilitiesCode: "import {\n  mathJaxService,\n  renderTex,\n  scanFormulas,\n  renderMarkdownInto,\n  formulaAtom,\n  setLocale,\n  getLocale,\n  toggleLocale\n} from 'he-math-editor'\n\n// Typeset \\(...\\) / \\[...\\] inside any DOM element (queued until MathJax is ready)\nawait mathJaxService.renderElement(el)\n\n// Scan Markdown for formulas (from/to include delimiters)\nconst formulas = scanFormulas(markdown)\n\n// Render Markdown into an element and typeset its formulas\nawait renderMarkdownInto(el, markdown)\n\n// Attach the atomic formula extension to CodeMirror\nconst ext = formulaAtom((formula) => { /* formula: { from, to, latex, display } */ })",
		secSyntax: 'Formula syntax',
		syntaxRules: [
			'Inline: $...$, single line only; no whitespace right after the opening $ or before the closing $.',
			'Display: $$...$$, may span multiple lines; surrounding whitespace is trimmed.',
			'\\$ is an escaped dollar sign and does not participate in pairing.',
			'Dollar signs inside fenced code blocks, indented code and inline code are not treated as formulas.'
		],
		syntaxExample: 'Mass-energy equivalence: $E=mc^2$.\n\n$$\n\\int_a^b f(x)\\,dx = F(b)-F(a)\n$$',
		secI18n: 'Internationalization',
		i18nIntro: 'The library ships a vue-i18n instance with zh-CN / en-US messages, active as soon as the plugin is installed. Switching updates <html lang> and persists to localStorage (key hemath-editor:locale).',
		i18nCode: "import { setLocale, getLocale, toggleLocale, i18n } from 'he-math-editor'\n\nsetLocale('en-US') // or 'zh-CN'\ngetLocale() // current locale\ntoggleLocale() // flip between the two\n\n// Merge host-app copy into the same instance (this website does exactly that)\ni18n.global.mergeLocaleMessage('zh-CN', messages)",
		i18nNote: 'Components always read copy via t(). To add a language, extend SUPPORTED_LOCALES in the library and provide the message bundle.'
	},
	examples: {
		title: 'Examples',
		subtitle: 'Real components from the npm package — everything is interactive.',
		npmNote: 'This site installs he-math-editor@^0.2.0 from npm and imports the he-math-editor/full entry — everything below runs from the published package.',
		editorTitle: 'HeMdEditor · split editor',
		editorDesc: 'Edit Markdown on the left, rendered on the right. Try clicking a formula label or the “∑ Formula” toolbar button.',
		viewerTitle: 'HeMdViewer · read-only render',
		viewerDesc: 'The same content rendered by the read-only viewer, with no editing capability.',
		dialogTitle: 'HeFormulaDialog · formula dialog',
		dialogDesc: 'Open the dialog, edit, and the LaTeX is passed back below on confirm.',
		openDialog: 'Open formula editor',
		currentLatex: 'Current LaTeX:',
		notSet: '(not set)',
		renderResult: 'MathJax render',
		inputTitle: 'HeMathInput + HeMathPreview · input & preview',
		inputDesc: 'The MathLive input binds LaTeX via v-model; the preview typesets it live.',
		feTitle: 'HeFormulaEditor · structured editing',
		feDesc: 'The dialog editing UI also works standalone: raw LaTeX and the structured area stay in sync.',
		formulaArea: 'Formula editor',
		livePreview: 'Live preview',
		editorDefault: '# Welcome to heMathEditor\n\nThis is **Markdown** with formulas embedded as atomic labels:\n\nInline mass–energy equivalence $E = mc^2$, and Euler\'s identity as a display formula:\n\n$$\ne^{i\\pi} + 1 = 0\n$$\n\n- Click a formula label above to edit it again\n- The toolbar covers headings, lists, tables, code blocks and more\n\n| Capability | Note |\n| --- | --- |\n| Atomic formulas | deleted as a whole, click to edit |\n| Live preview | re-rendered with a 250 ms debounce |\n\n> Tip: keep writing on the left — the right pane refreshes live.\n\n```ts\nconst answer = 42\n```',
		viewerDefault: '## Read-only rendering\n\nHeMdViewer only needs markdown-it and MathJax — no CodeMirror, no MathLive.\n\n- Inline: $a^2 + b^2 = c^2$\n- Display:\n\n$$\n\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}\n$$'
	}
} satisfies WebsiteMessages

export default messages
