/** 官网中文文案（合并进库 i18n 实例）；en-US 以本文件结构为基准 */
const messages = {
	common: {
		switchToEnglish: '切换到英文',
		switchToChinese: '切换到中文',
		copy: '复制',
		copied: '已复制'
	},
	nav: {
		ariaLabel: '官网导航',
		home: '首页',
		docs: '文档',
		examples: '示例'
	},
	pageTitles: {
		home: '首页',
		docs: '文档',
		examples: '示例'
	},
	footer: {
		description: '基于 MathLive + MathJax 的 Vue3 数学公式编辑器',
		resources: '相关资源',
		doc: '使用文档',
		changelog: '更新日志',
		toolbar: '工具栏支持',
		issues: '问题反馈',
		license: 'AGPL-3.0 / 商业双授权'
	},
	home: {
		badge: 'v0.2.0 · npm 已发布',
		heroTitleA: '让 Markdown',
		heroTitleB: '写好数学公式',
		tagline: 'heMathEditor 基于 Vue3 + MathLive + MathJax：公式以原子化标签嵌入 Markdown 正文，点击标签打开结构化「所见即所得」公式编辑器，编辑与展示组件开箱即用。',
		installLabel: '安装',
		btnDocs: '阅读文档',
		btnExamples: '在线体验',
		demoTitle: '实时演示：左边写 Markdown，右边立即渲染',
		demoSource: 'Markdown 源码',
		demoRender: '实时渲染',
		demoReplay: '重新播放',
		demoHint: '右侧为 npm 安装的真实组件 HeMdViewer 的渲染结果，键入过程为动画模拟。',
		demoScript: '## 牛顿第二定律\n\n力是改变物体运动状态的原因：\n\n$$F = m a$$\n\n其中 $m$ 是质量，$a$ 是加速度。\n\n- 普遍形式：$F = \\frac{dp}{dt}$\n- 质能关系：$E = mc^2$',
		featuresTitle: '核心特性',
		features: [
			{
				icon: '⚛',
				title: '公式原子化',
				desc: '行内 $...$ 与行间 $$...$$ 在编辑器中折叠为整体标签，不可局部改写、不会误删内部字符，点击标签即可再次编辑。'
			},
			{
				icon: '∑',
				title: '结构化公式输入',
				desc: '自研公式编辑区：分式、上下标、根式、积分、矩阵、括号与箭头标注都是可点击的编辑槽位，无需手写 LaTeX 命令。'
			},
			{
				icon: '👁',
				title: '分栏实时预览',
				desc: 'Markdown 与公式渲染同步刷新（250ms 防抖），代码块语法高亮，所见即所得。'
			},
			{
				icon: '📄',
				title: '只读渲染器',
				desc: 'HeMdViewer 渲染后端返回的 Markdown 与公式，不加载 CodeMirror / MathLive，展示场景更轻量。'
			},
			{
				icon: '📡',
				title: '离线可用',
				desc: 'he-math-editor/full 入口内置 MathJax 3.2.2 与数学字体，无 CDN 依赖，内网部署无忧。'
			},
			{
				icon: '🌐',
				title: '中英双语',
				desc: '基于 vue-i18n 的组件文案与语言切换 API，一行 setLocale 即可切换 zh-CN / en-US。'
			}
		],
		componentsTitle: '组件构成',
		componentsDesc: '六个核心组件与一组纯函数能力（公式解析、Markdown 渲染、MathJax 服务），全部支持按需 tree-shaking 引入。',
		components: [
			{ name: 'HeMdEditor', desc: '分栏 Markdown 编辑器：工具栏 + 公式原子化 + 实时预览' },
			{ name: 'HeMdViewer', desc: '只读 Markdown + 公式渲染器' },
			{ name: 'HeFormulaDialog', desc: '公式编辑弹窗容器（遮罩 / 标题 / 底部按钮）' },
			{ name: 'HeFormulaEditor', desc: '结构化公式编辑 UI（工具栏 + 可编辑公式区 + 预览）' },
			{ name: 'HeMathInput', desc: 'MathLive 公式输入框，v-model 绑定 LaTeX' },
			{ name: 'HeMathPreview', desc: 'MathJax 公式预览组件' }
		],
		scenesTitle: '适用场景',
		scenes: [
			{ title: '在线题库 / 考试系统', desc: '教师端录入带公式的题目，学生端用 Viewer 只读展示。' },
			{ title: '教学课件与讲义', desc: 'Markdown 写作，公式精确排版导出。' },
			{ title: '技术博客 / 笔记', desc: '后台接入编辑器，前台用 Viewer 渲染内容。' },
			{ title: '科研协作工具', desc: '讨论区、评审意见中随时插入公式。' }
		],
		stackTitle: '技术栈',
		stack: [
			{ k: '框架', v: 'Vue 3.5 · TypeScript' },
			{ k: '编辑内核', v: 'CodeMirror 6' },
			{ k: 'Markdown', v: 'markdown-it 14 + highlight.js 11' },
			{ k: '公式渲染', v: 'MathJax 3.2.2（tex-svg）' },
			{ k: '公式输入', v: '自研结构化编辑 + MathLive 0.100' },
			{ k: '国际化', v: 'vue-i18n 11（zh-CN / en-US）' }
		],
		ctaTitle: '三分钟接入你的项目',
		ctaDesc: '安装依赖、use 插件，全部组件与内置 i18n 立即可用。',
		ctaDocs: '查看接入文档',
		ctaExamples: '先看完整示例'
	},
	docs: {
		title: '文档',
		subtitle: '安装、快速上手、组件 API 与工具函数。',
		tocTitle: '本页目录',
		secInstall: '安装',
		installIntro: 'he-math-editor 发布在 npm。vue（^3.5.13）与 vue-i18n（^11.4.16）为 peerDependencies，由宿主项目提供；CodeMirror、markdown-it、MathLive、highlight.js 等其余依赖在安装时自动解析。',
		installCmd: 'pnpm add he-math-editor',
		installOther: '# npm\nnpm i he-math-editor\n\n# yarn\nyarn add he-math-editor',
		secQuickstart: '快速上手',
		qsIntro: '推荐整体安装：app.use(HeMathEditor) 自动安装内置 i18n 并全局注册全部组件，随后引入全局样式即可。',
		qsCode: "import { createApp } from 'vue'\nimport HeMathEditor from 'he-math-editor'\nimport 'he-math-editor/style.css'\nimport App from './App.vue'\n\nconst app = createApp(App)\napp.use(HeMathEditor)\napp.mount('#app')",
		qsOnDemandTitle: '按需引入（tree-shaking）',
		qsOnDemandCode: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMdEditor } from 'he-math-editor'\nimport 'he-math-editor/style.css'\n\nconst md = ref('# 标题\n\n行内公式 $E=mc^2$')\n</" + 'script>\n\n<template>\n  <HeMdEditor v-model="md" preview />\n</template>',
		qsOfflineTitle: '离线 / 内网环境',
		qsOfflineDesc: '把入口换成 he-math-editor/full：MathJax（tex-svg.js 3.2.2）随包构建进宿主产物，运行时不访问任何 CDN，其余 API 与主入口完全一致。',
		qsOfflineCode: "import HeMathEditor from 'he-math-editor/full'\nimport 'he-math-editor/style.css'\n\napp.use(HeMathEditor)",
		secEntries: '入口与 MathJax 来源',
		entriesTable: {
			columns: ['入口', '内容', '适用场景'],
			rows: [
				['he-math-editor', '组件 + core + 服务 + i18n', '常规场景，生产环境 MathJax 走 npmmirror CDN'],
				['he-math-editor/full', '同上，并内置 MathJax 资产', '离线 / 内网部署，无外网依赖'],
				['he-math-editor/style.css', '全局样式：数学字体 + Markdown 排版', '所有场景必须引入一次']
			]
		},
		mathjaxPriorityTitle: 'MathJax 脚本来源优先级',
		mathjaxPriority: [
			'mathJaxService.configure({ source })：自托管 / 私有 CDN',
			'he-math-editor/full：随包内置的 tex-svg.js',
			'默认策略：开发环境读宿主 public/mathjax，生产环境 npmmirror CDN'
		],
		secComponents: '组件 API',
		propHead: ['参数', '类型', '默认值', '说明'],
		eventHead: ['事件', '载荷', '说明'],
		methodHead: ['方法', '说明'],
		propsTitle: 'Props',
		eventsTitle: '事件',
		methodsTitle: '暴露方法',
		exampleTitle: '示例代码',
		components: [
			{
				id: 'hemdeditor',
				name: 'HeMdEditor',
				desc: '分栏 Markdown 编辑器：内置工具栏、公式原子化与实时预览。',
				props: [
					['modelValue', 'string', "''", 'Markdown 内容，支持 v-model'],
					['preview', 'boolean', 'true', '是否显示实时预览栏'],
					['placeholder', 'string', "''", '编辑器占位文案']
				],
				events: [['update:modelValue', '(value: string)', '内容变化时触发']],
				methods: [
					['focus()', '聚焦编辑器'],
					['insertText(text: string)', '在光标处插入文本'],
					['getValue(): string', '获取当前 Markdown 源码']
				],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMdEditor } from 'he-math-editor'\n\nconst md = ref('行内公式 $E=mc^2$')\n</" + 'script>\n\n<template>\n  <HeMdEditor v-model="md" preview />\n</template>'
			},
			{
				id: 'hemdviewer',
				name: 'HeMdViewer',
				desc: '只读渲染器：渲染后端返回的 Markdown 与公式，不加载 CodeMirror 与 MathLive。',
				props: [
					['markdown', 'string', "''", 'Markdown 源码，支持 $...$ / $$...$$'],
					['emptyText', 'string', "''", '内容为空时的占位文案']
				],
				events: [],
				methods: [],
				example: "<script setup lang=\"ts\">\nimport { HeMdViewer } from 'he-math-editor'\n\nconst markdown = '## 标题\\n\\n行内公式 $a^2+b^2=c^2$'\n</" + 'script>\n\n<template>\n  <HeMdViewer :markdown="markdown" empty-text="暂无内容" />\n</template>'
			},
			{
				id: 'heformuladialog',
				name: 'HeFormulaDialog',
				desc: '公式编辑弹窗容器：只负责遮罩、标题、底部按钮与开关状态，编辑内容由 HeFormulaEditor 提供。',
				props: [
					['modelValue', 'boolean', '—', '弹窗是否打开，支持 v-model'],
					['latex', 'string', "''", '初始文本（LaTeX 或 Unicode 数学文本）'],
					['display', 'boolean', 'true', '初始是否为行间公式'],
					['title', 'string', '内置文案', '弹窗标题'],
					['confirmText', 'string', '内置文案', '确认按钮文字'],
					['cancelText', 'string', '内置文案', '取消按钮文字']
				],
				events: [
					['update:modelValue', '(visible: boolean)', '开关状态变化'],
					['confirm', '(latex: string, display: boolean)', '确认时回传编辑结果与行间标记']
				],
				methods: [],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeFormulaDialog } from 'he-math-editor'\n\nconst visible = ref(false)\nconst latex = ref('')\nconst display = ref(true)\n</" + 'script>\n\n<template>\n  <button @click="visible = true">插入公式</button>\n  <HeFormulaDialog\n    v-model="visible"\n    :latex="latex"\n    :display="display"\n    @confirm="(tex, isDisplay) => { latex = tex; display = isDisplay }"\n  />\n</template>'
			},
			{
				id: 'heformulaeditor',
				name: 'HeFormulaEditor',
				desc: '结构化公式编辑 UI：LaTeX 原文、可编辑公式区与 MathJax 预览三段展示，双向同步。弹窗内使用，也可直接放在页面中。',
				props: [
					['modelValue', 'string', "''", '公式文本，支持 v-model'],
					['display', 'boolean', 'true', '行间公式标记，支持 v-model:display'],
					['placeholder', 'string', '内置文案', '输入占位文案']
				],
				events: [
					['update:modelValue', '(value: string)', '公式文本变化'],
					['update:display', '(display: boolean)', '行间标记变化']
				],
				methods: [
					['focus()', '聚焦输入'],
					['validate(): boolean', '校验非空并显示行内错误'],
					['clear()', '清空输入并聚焦']
				],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeFormulaEditor } from 'he-math-editor'\n\nconst formula = ref('a+b=12×3')\nconst display = ref(false)\n</" + 'script>\n\n<template>\n  <HeFormulaEditor v-model="formula" v-model:display="display" />\n</template>'
			},
			{
				id: 'hemathinput',
				name: 'HeMathInput',
				desc: 'MathLive 公式输入框，通过 v-model 绑定 LaTeX 字符串。',
				props: [['modelValue', 'string', "''", 'LaTeX 源码']],
				events: [['update:modelValue', '(value: string)', '输入变化时触发']],
				methods: [['focus() / insert(latex) / getValue()', '聚焦 / 插入公式 / 取值']],
				example: "<script setup lang=\"ts\">\nimport { ref } from 'vue'\nimport { HeMathInput, HeMathPreview } from 'he-math-editor'\n\nconst latex = ref('\\\\frac{a}{b}')\n</" + 'script>\n\n<template>\n  <HeMathInput v-model="latex" />\n  <HeMathPreview :latex="latex" />\n</template>'
			},
			{
				id: 'hemathpreview',
				name: 'HeMathPreview',
				desc: 'MathJax 公式预览组件。',
				props: [
					['latex', 'string', "''", '要渲染的 LaTeX'],
					['display', 'boolean', 'false', 'true 渲染为行间公式（\\[...\\]），false 行内（\\(...\\)）']
				],
				events: [],
				methods: [],
				example: '<HeMathPreview :latex="latex" :display="true" />'
			}
		],
		secUtilities: '工具函数',
		utilitiesIntro: '除组件外，主入口还导出公式解析、Markdown 渲染与 MathJax 服务等纯函数能力。',
		utilitiesCode: "import {\n  mathJaxService,\n  renderTex,\n  scanFormulas,\n  renderMarkdownInto,\n  formulaAtom,\n  setLocale,\n  getLocale,\n  toggleLocale\n} from 'he-math-editor'\n\n// 排版任意 DOM 元素内的 \\(...\\) / \\[...\\]（MathJax 就绪前排队的）\nawait mathJaxService.renderElement(el)\n\n// 扫描 Markdown 中的公式（from/to 含定界符）\nconst formulas = scanFormulas(markdown)\n\n// 渲染 Markdown 并排版其中的公式\nawait renderMarkdownInto(el, markdown)\n\n// 给 CodeMirror 挂公式原子化扩展\nconst ext = formulaAtom((formula) => { /* formula: { from, to, latex, display } */ })",
		secSyntax: '公式语法',
		syntaxRules: [
			'行内公式：$...$，仅限单行；开闭 $ 紧邻处不能有空白。',
			'行间公式：$$...$$，可跨多行，LaTeX 自动去首尾空白。',
			'\\$ 视为转义的美元符号，不参与配对。',
			'围栏代码块、缩进代码块与行内代码中的 $ 不按公式处理。'
		],
		syntaxExample: '质能方程：$E=mc^2$。\n\n$$\n\\int_a^b f(x)\\,dx = F(b)-F(a)\n$$',
		secI18n: '国际化',
		i18nIntro: '库自带 vue-i18n 实例与 zh-CN / en-US 文案，安装插件即生效；切换语言会同步 <html lang> 并持久化到 localStorage（键 hemath-editor:locale）。',
		i18nCode: "import { setLocale, getLocale, toggleLocale } from 'he-math-editor'\n\nsetLocale('en-US') // 或 'zh-CN'\ngetLocale() // 当前语言\ntoggleLocale() // 中英互换\n\n// 宿主自有文案可合并进同一实例（官网本身就是这么做的）\ni18n.global.mergeLocaleMessage('zh-CN', messages)",
		i18nNote: '组件内一律使用 t() 取文案；如需新增语言，扩展库内 SUPPORTED_LOCALES 并补充对应消息包。'
	},
	examples: {
		title: '示例',
		subtitle: 'npm 安装的真实组件，全部可交互。',
		npmNote: '本站按 npm 流程安装 he-math-editor@^0.2.0，以 he-math-editor/full 入口引入 —— 下方均为线上产物的真实运行效果。',
		editorTitle: 'HeMdEditor · 分栏编辑器',
		editorDesc: '左侧编辑 Markdown，右侧实时渲染；试试点击公式标签，或用工具栏「∑ 公式」按钮打开公式编辑器。',
		viewerTitle: 'HeMdViewer · 只读渲染',
		viewerDesc: '同一份内容由只读渲染器输出，不含任何编辑能力。',
		dialogTitle: 'HeFormulaDialog · 公式编辑弹窗',
		dialogDesc: '点击按钮打开弹窗，编辑确认后 LaTeX 回传到下方。',
		openDialog: '打开公式编辑器',
		currentLatex: '当前 LaTeX：',
		notSet: '（尚未设置）',
		renderResult: 'MathJax 渲染结果',
		inputTitle: 'HeMathInput + HeMathPreview · 输入与预览',
		inputDesc: 'MathLive 输入框 v-model 绑定 LaTeX，预览组件实时排版。',
		feTitle: 'HeFormulaEditor · 结构化公式编辑',
		feDesc: '弹窗内的编辑 UI 也可单独使用：LaTeX 原文与结构化编辑区双向同步。',
		formulaArea: '公式编辑区',
		livePreview: '实时预览',
		editorDefault: '# 欢迎使用 heMathEditor\n\n这是一段 **Markdown**，公式以整体标签嵌入正文：\n\n行内质能方程 $E = mc^2$，行间欧拉公式：\n\n$$\ne^{i\\pi} + 1 = 0\n$$\n\n- 点击上面的公式标签即可再次编辑\n- 工具栏覆盖标题、列表、表格、代码块等语法\n\n| 能力 | 说明 |\n| --- | --- |\n| 公式原子化 | 标签整体删除、点击编辑 |\n| 实时预览 | 250ms 防抖同步渲染 |\n\n> 提示：可以直接在左侧继续书写，右侧实时刷新。\n\n```ts\nconst answer = 42\n```',
		viewerDefault: '## 只读渲染\n\nHeMdViewer 只依赖 markdown-it 与 MathJax，不加载 CodeMirror 与 MathLive。\n\n- 行内：$a^2 + b^2 = c^2$\n- 行间：\n\n$$\n\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}\n$$'
	}
}

export default messages

/** 供 en-US 等其他语言包对齐结构 */
export type WebsiteMessages = typeof messages
