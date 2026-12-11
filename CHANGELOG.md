# 版本更新说明

本文件记录 heMathEditor 的版本变更。版本号遵循 [SemVer](https://semver.org/lang/zh-CN/)，`0.x` 阶段不保证向后兼容。

## 维护规则

1. **每次提交代码前，必须在 `[未发布]` 区块补充本次修改**，按「新增 / 变更 / 修复 / 移除 / 文档 / 工程」分类。
2. 发版时，将 `[未发布]` 内容归档为 `## [x.y.z] - YYYY-MM-DD`，并同步修改 `package.json` 的 `version`。
3. 只修改文档、配置或注释，也要记录。
4. 条目尽量写清「改了什么、影响哪里」；涉及行为变化时注明兼容性影响。
5. 提交信息建议使用 `feat:` / `fix:` / `docs:` / `refactor:` / `chore:` 前缀，与版本说明条目对应。

## [未发布]

（暂无）

## [0.2.1] - 2026-12-11

### 新增

- 新增官方网站 `apps/website`（`@hemath/website`，Vue 3 + Vite + vue-router + vue-i18n，中英双语）：首页（特性 / 组件 / 场景 / 技术栈介绍与键入公式动画演示）、文档页（安装、快速上手、入口说明、六个组件的 Props / Events / Methods API 表格与示例代码、工具函数、公式语法、国际化）、示例页（HeMdEditor / HeMdViewer / HeFormulaDialog / HeMathInput + HeMathPreview / HeFormulaEditor 实操演示）。网站通过 npm registry 真实安装 `he-math-editor ^0.2.0`（`full` 入口 + `style.css`），验证「宿主项目按 npm 流程集成」的完整链路，MathJax `tex-svg.js` 随构建产物离线部署，不依赖 CDN。hash 路由免服务器 rewrite，支持中英文切换（文档标题同步）。在线地址：<https://37ovpryadko1s0oeaj1.traesite.cn>。

### 文档

- README（中英双语）公布官方网站在线地址 <https://37ovpryadko1s0oeaj1.traesite.cn>，链接置于文档开头（语言切换行之下、简介之前）独立一排并加粗以突出展示；「作为 npm 包使用」章节重写：顶部补充官网文档页 / 示例页直达链接，新增基本接入示例（`main.ts` 整体安装 `app.use(HeMathEditor)` + `App.vue` 中 `<HeMdEditor v-model>` 最小用法，注明库内置 i18n 自动安装、六组件全局注册，宿主无需自建 vue-i18n 实例），按需引入与离线 `full` 入口作为变体单独成块。
- 包 `packages/editor/README.md` 同步官网信息：开头（语言切换行之下）独立一排加粗官网链接，`Usage` 补 `<HeMdEditor v-model>` 最小用法示例，`Links` 增加 Website（含文档页 / 示例页直达链接）；`package.json` 的 `homepage` 由 GitHub readme 改为官网地址 <https://37ovpryadko1s0oeaj1.traesite.cn>，npm 页面随之展示官网链接。本次发版仅文档与元数据更新，包代码不变。

### 工程

- 根 `package.json` 新增 `dev:website` / `build:website` / `preview:website` 脚本，`build` 联动 lib + demo + website 三包构建。
- `pnpm-workspace.yaml` 由 pnpm 自动写入 `minimumReleaseAgeExclude: [he-math-editor@0.2.0]`（新发布包不受最小发布年龄限制，否则 `^0.2.0` 无法解析）；网站构建需 `pnpm install --allow-build=esbuild --allow-build=@parcel/watcher`。

## [0.2.0] - 2026-12-10

### 新增

- 公式工具栏新增「运算符」弹层：基本运算符板块 7 张卡（四列网格 4 + 3）：`:=`、`==`、`+=`、`−=`（Unicode 减号）4 张纯文本卡与 def / m / △ 上置叠等号 3 张结构化卡。前 4 张点击后在当前光标槽位插入符号字面量；后 3 张无可解析 Unicode，插入结构化叠等号节点 `.me-op[data-op]`：上方记号是 contenteditable 槽位（预填 def / m / △，插入后光标落在记号槽），底座等号固定不可编辑（`aria-hidden`），弹层与既有弹层互斥、点击外部关闭。中英文案同步（`formula.operator.*`、`formula.aria.opTop`）。
- 可编辑区支持结构化叠等号：解析 `\stackrel{top}{=}`（仅识别等号底座，其他底座按原文保留；记号外层 `\mathrm` 会被剥掉，槽内只显示内部文本）与 `\triangleq`（→ △ 上置叠等号）；记号槽 `←` / `→` / `↑` / `↓` 在边界跳出整座节点，开头 `Backspace` / 末尾 `Delete` 整块删除，点击节点聚焦记号槽。序列化：△ 未被改动时保持 `\triangleq` 缩写（被改写后降级 `\stackrel{\mathrm{x}}{=}`，渲染不变），空记号输出 `\stackrel{}{=}`，纯文本记号外包 `\mathrm{}` 保证 MathJax 预览直立（`\stackrel{abc}{=}` 归一为 `\stackrel{\mathrm{abc}}{=}`），记号含命令（嵌套结构）时不包 `\mathrm`。
- 新增运算符弹层单元测试 `HeFormulaEditor.operator.test.ts`（33 例）：弹层结构与 7 卡标题、纯文本卡 / 结构化卡插入（DOM、序列化、光标落点）、`\stackrel` / `\triangleq` 解析往返（`\mathrm` 剥壳与归一、空记号、后续文本共存、非等号底座保留、记号编辑回写）、记号槽方向键跳出与整块删除、与极限和对数弹层互斥。
- 公式工具栏运算符弹层新增「运算符结构」板块 12 张卡（四列网格三行）：第一行 ← / → 下方标注与上方标注，第二行 ⇐ / ⇒（双线左 / 右箭头）下方标注与上方标注，第三行 ↔ 下方与上方、⇔（双线左右箭头）下方与上方；点击插入结构化箭头节点 `.me-arrow[data-arrow]`，按卡片位置创建上方或下方一个空标注槽（contenteditable，插入后光标落入），箭头符号固定不可编辑（`aria-hidden`），卡面预览为虚线空标注框 + 箭头。中英文案同步（`formula.operator.structureTitle` 与 12 张卡标题、`formula.aria.arrowAbove` / `arrowBelow`）。
- 可编辑区支持结构化箭头标注：左 / 右箭头解析 amsmath `\xleftarrow[下]{上}` / `\xrightarrow{上}`（本地 MathJax 原生支持可拉伸箭头）；双线箭头（`\Leftarrow` / `\Rightarrow`）与左右箭头（`\leftrightarrow` / `\Leftrightarrow`）底座不可伸展，且 `\xLeftarrow`、`\xLeftrightarrow`、`\xleftrightarrow`、`\xRightarrow` 等 extpfeil 宏不在本地 MathJax 构建内（仅登记 autoload 依赖、离线不可用），改用 `\overset{上}{底座}` / `\underset{下}{底座}` / `\overset{上}{\underset{下}{底座}}` 组合；解析仅识别已知底座组合（含 `\underset` 内层嵌套），其余 `\overset{a}{b}` 按原文保留。上方标注槽 `↓` 落到下方槽、下方槽 `↑` 回到上方槽，槽位边界左右键跳出整座节点；槽位边界 `Backspace` / `Delete` 整块删除，双槽节点按上方 → 下方 / 下方 → 上方分级退格；点击节点聚焦标注槽。
- 新增运算符结构单元测试 `HeFormulaEditor.arrow.test.ts`（40 例）：12 卡板块结构（标题、符号、标注框位置）、12 张卡插入（DOM、data-arrow、空标注槽、序列化、光标落点）、`\xleftarrow` / `\xrightarrow` 与 `\overset` / `\underset` 组合解析往返（含双槽、空下方、双槽嵌套归一、后续文本共存、非已知底座保留、标注编辑回写）、标注槽方向键互跳与边界跳出、单槽整块删除与双槽分级退格、点击聚焦。
- 公式工具栏新增「矩阵」弹层：单板块「空矩阵」共 8 张卡（两行 × 四列：1×2 / 2×1 / 1×3 / 3×1 / 2×2 / 2×3 / 3×2 / 3×3），卡片预览为虚线空框网格（行列数由内联 `grid-template` 决定）；点击后插入对应行列的结构化空矩阵并聚焦左上角单元格。中英文案同步（`formula.matrix.*`、`formula.aria.matrixCell`）。
- 可编辑区支持结构化矩阵：解析 `\begin{matrix}...\end{matrix}`（只在环境顶层按 `\\` 切行、`&` 切列，`envDepth` / `braceDepth` 双深度保护，嵌套环境的 `&` / `\\` 不会误切外层），渲染 `.me-matrix`（`.me-matrix__grid` inline-grid 按最大列数对齐 + `.me-matrix__cell` 独立可编辑单元格，`data-row` / `data-col` 从 1 起，空单元格自动补文本槽）；单元格间 `←` / `→` 同行相邻移动（行首 / 行尾跨到上一行末格 / 下一行首格）、`↑` / `↓` 同列移动（目标行缺列时钳到该行末格），首行 `↑` / 末行 `↓` / 整座矩阵首格 `←` / 末格 `→` 跳出矩阵；首格开头 `Backspace` / 末格末尾 `Delete` 整块删除；点击矩阵网格按二维距离聚焦最近单元格；序列化同行单元格用 `&` 连接、行间用 `\\` 分隔（与解析严格互逆），参差矩阵按原样往返。
- 括号弹层「事例和堆栈」板块调整：`\begin{cases}` 保持堆栈节点 `.me-stack` 渲染，两行堆栈 / 圆括号两行堆栈 / 圆括号组合数 / 尖括号组合数改由矩阵节点渲染（两行堆栈为 2×1 矩阵，圆括号 / 尖括号组合数为括号套 2×1 矩阵）；`HeFormulaEditor.bracket.test.ts` 相关断言同步迁移。
- 新增矩阵单元测试 `HeFormulaEditor.matrix.test.ts`（22 例）：弹层 8 卡结构与预览框总数、8 种行列插入与序列化、`\begin{matrix}` 解析往返（标准四格 / 参差 / 括号内 / 复杂结构 / 嵌套环境）、跨格导航（← → ↑ ↓ 同行相邻、跨行同列与边界跳出）、删除（非边界跳格、首尾格整块删除）。
- 可编辑区空文本槽显示虚线占位框：空槽渲染时挂 `me-text-slot--empty` 标记（`renderer.ts` 创建时按内容判定），编辑区样式以 `::before` 绘制与工具栏模板卡一致的虚线空框；新增 `refreshEmptySlotMarks` 在 `renderEditor` 与每次 `syncFromEditor` 后刷新标记，输入内容后隐藏、删空后恢复；新增 3 例单元测试（空编辑器开关、分式逐槽判定、矩阵空格标记）。
- 矩阵弹层新增「点」板块 4 张省略号卡（四列网格）：中置 `\cdots`（⋯）/ 基线 `\ldots`（…）/ 竖直 `\vdots`（⋮）/ 对角 `\ddots`（⋱），卡片预览为放大字形，点击在当前光标槽位插入点号节点。中英文案同步（`formula.matrix.dotsTitle` 与 4 张卡标题）。
- 可编辑区支持结构化矩阵省略号：解析 `\cdots` / `\ldots` / `\vdots` / `\ddots` 为纯展示点号节点 `.me-dots`（无文本槽，字形存 `data-glyph`），`isCommandAt` 词边界匹配保证 `\ddots` 不被 `\ddot` / `\dot` 误判；序列化按字形反查命令；点号可插入矩阵单元格内外任意光标处，与文本混排往返保持。`HeFormulaEditor.matrix.test.ts` 扩充至 28 例（弹层 12 卡双板块、点号插入 / 解析往返 / 字形映射 / `\ddots` 词边界 / 混合文本往返 / 单元格内插入）。
- 矩阵弹层新增「单位矩阵」板块 4 张预填卡（四列网格）：2×2 单位矩阵 `\begin{matrix}1&0\\0&1\end{matrix}`、2×2 对角矩阵 `\begin{matrix}1\\&1\end{matrix}`、3×3 单位矩阵 `\begin{matrix}1&0&0\\0&1&0\\0&0&1\end{matrix}`、3×3 反对角矩阵 `\begin{matrix}&&1\\&1&\\1&&\end{matrix}`；卡片预览为虚线网格内预填数字（空位留白），点击解析插入结构化矩阵节点并聚焦左上角单元格，对角 / 反对角的空单元格与空矩阵一致可编辑且保留分隔符原样往返。中英文案同步（`formula.matrix.identityTitle` 与 4 张卡标题）。`HeFormulaEditor.matrix.test.ts` 扩充至 31 例（弹层 16 卡三板块、4 卡插入与光标落点、空格分隔符往返、四种 LaTeX 直接解析往返）。
- 矩阵弹层新增「括号矩阵」板块 4 张定界符卡（四列网格）：圆括号 / 方括号 / 花括号 / 双竖线 `\left...\right` 包裹 2×2 空矩阵（pmatrix / bmatrix / Bmatrix / Vmatrix 等价结构）；卡片预览为定界符 + 虚线空框网格（复用 `.bracket-preview` 定界符样式），点击插入 `.me-bracket` + `.me-matrix` 结构并聚焦内部矩阵左上角单元格，四种源码往返原样。中英文案同步（`formula.matrix.bracketTitle` 与 4 张卡标题）。`HeFormulaEditor.matrix.test.ts` 扩充至 33 例（弹层 20 卡四板块 + 定界符预览、圆括号卡插入与光标落点、四种定界符往返）。
- 矩阵弹层新增「稀疏矩阵」板块 2 张定界符卡（两列网格）：圆括号 / 方括号 `\left...\right` 包裹带省略号的 3×3 空矩阵（四角空格、上下 `\cdots`、左右 `\vdots`、中心 `\ddots`）；卡片预览为定界符 + 3×3 省略号网格（复用 `.bracket-preview` 定界符与 `.dots-preview` 点号字形），点击插入 `.me-bracket` + `.me-matrix`（9 格，省略号各为独立点号节点）结构并聚焦内部矩阵左上角单元格，两种源码往返原样。中英文案同步（`formula.matrix.sparseTitle` 与 2 张卡标题）。`HeFormulaEditor.matrix.test.ts` 扩充至 35 例（弹层 22 卡五板块 + 省略号字形预览、圆括号稀疏卡插入与光标落点、两种定界符往返）。

### 变更

- 提高可编辑公式区选中态的可见度：文本选中改用明显的蓝色高亮（`::selection` / `::-moz-selection`，`rgba(59, 110, 245, 0.38)`），槽位聚焦背景由几乎看不见的 `#eef3ff` 加深为 `#d9e6ff`（分式、上下标、根式、积分、大型运算符、括号、堆栈、函数与导数参数等全部槽位）；工具栏与符号面板的 hover 底色保持不变。

- ⚠️ **迁移为 pnpm monorepo（Breaking）**：
  - 新增 `packages/editor`（npm 包 `he-math-editor`，version 0.1.0）：独立库包，含 `vite.lib.config.ts` 库构建（双入口 `index` / `full`，`vite-plugin-dts` 生成类型声明，单一 `style.css` 样式产物，`vue` / `vue-i18n` 为 peerDependencies，codemirror / markdown-it / mathlive / highlight.js 保持外部引用）；`package.json` 注册 `exports`：`.` / `./full` / `./style.css`。
  - 新增 `he-math-editor/full` 离线入口：构建期通过虚拟模块把包内 `tex-svg.js`（MathJax 3.2.2）emit 为独立资产并自动 `configure`，宿主构建随包部署，不依赖任何 CDN。
  - 新增 `apps/demo`（`@hemath/demo`）：演示站通过 `workspace:*` 依赖库，vite alias 直连 `packages/editor/src/index.ts` 实现跨包热更新，`publicDir` 复用库的 `public/mathjax`。
  - 文案按归属拆分：库内 `packages/editor/src/i18n` 只保留组件文案（common / formula / markdown）；demo 文案（导航、页面说明）移至 `apps/demo/src/i18n`，启动时 `mergeLocaleMessage` 合并进库实例。
  - 样式按归属拆分：库全局样式入口 `packages/editor/src/styles/global.scss`（数学字体 + Markdown 排版 + MathLive 键盘层级，打进 `dist-lib/style.css`）；demo 自有 `index.scss` / `demo.scss`。
  - 库内部 `@` 别名全部改为相对导入；根 `package.json` 改为 monorepo 脚本（`pnpm dev` / `build` / `build:lib` / `preview`，`packageManager` 固定 pnpm@12.15.0），删除 `package-lock.json`，新增 `pnpm-workspace.yaml` 与 `pnpm-lock.yaml`。原根目录 `src/` / `index.html` / `vite.config.ts` 均移入对应包，仓库结构变化需同步 IDE 打开路径与脚本调用方式。
- 公式弹窗 LaTeX 原文区从只读展示改为可编辑 textarea：源码框输入实时重建下方结构化编辑区（`watch(modelValue)` + `renderEditor`），编辑区修改实时回写源码框（`syncFromEditor` 更新 `lastSerialized` 防止循环），双向同步。
- MathJax 加载策略调整：脚本改为懒加载（首次渲染才注入）；来源三级优先 `mathJaxService.configure({ source })` > `full` 入口内置 > 默认（开发环境本地 `public/mathjax`，生产环境 npmmirror CDN）；宿主已自行加载完整 MathJax 时直接复用。

- 抽取共享内核 `src/core`，统一公式解析与 Markdown 渲染：
  - 新增 `src/core/formula`：`matchFormulaAt` / `scanFormulas`，作为公式识别的唯一实现。
  - 新增 `src/core/renderer`：统一 `markdownRenderer`、`renderMarkdownHtml`、`renderMarkdownInto`。
  - `src/editor/formulaAtom.ts` 改为复用 core 的扫描逻辑，消除原先编辑器与 markdown-it 两份重复规则；保留 `scanFormulas` 导出。
  - `HeMdEditor` 预览改用 `renderMarkdownInto`，界面与交互行为不变。
  - 桶文件 `src/index.ts` 新增 core 相关导出。
- 编辑器预览与只读展示共用 `.he-markdown-body` 排版样式，`HeMdEditor` 内重复的预览排版规则移至 `src/styles/markdown-body.scss`。
- 演示应用从单一 `App.vue` 拆分为应用外壳 + 三个展示页，`App.vue` 只负责顶部导航与 hash 路由；演示页公共样式移至 `src/styles/demo.scss`。
- 拆分公式编辑弹窗：`HeFormulaDialog` 现在只负责遮罩、标题、底部按钮与开关状态，编辑内容抽为 `HeFormulaEditor` UI 组件。
- 公式弹窗编辑区由 MathLive 切换为自研可编辑公式区（contenteditable 槽位）；符号面板改为插入 Unicode 数学符号；`HeFormulaEditor` 同时用于 `#/input` 页面直接展示。
- `HeFormulaEditor` 改为三段展示：LaTeX 原文、自研可编辑渲染公式、只读 MathJax 实时预览。
- 可编辑区支持 `\frac{...}{...}` / `\tfrac{...}{...}` 结构化分式：`.me-frac` 下分 `.me-frac__num` / `.me-frac__den` 容器，容器内为 contenteditable 文本槽；点击即可编辑，LaTeX 原文与预览实时同步；插入竖式/小型/常用分式后默认选中分子。
- 分式解析改为递归：分子、分母中可继续嵌套分式；光标在分子/分母内再次插入竖式即可写任意层级连分式，`\tfrac` 序列化为带 `.me-frac--small` 的小型分式。
- 分式浮层第一排调整为「分数（竖式）/ 分数（横式）/ 分数（斜式）/ 分数（小型分数）」，移除单独的连分式卡片；卡片只显示图形，名称放在鼠标悬浮提示中。
- 键盘导航与删除逻辑改为按容器作用域递归处理（`moveSibling` / `getEdgeSlot`），同时适配嵌套分式。
- 引入 vue-i18n（Composition API）做中英文国际化：新增 `src/i18n`（实例、语言检测、`getLocale` / `setLocale` / `toggleLocale`）与 `locales/zh-CN.ts`、`locales/en-US.ts` 消息包；导航栏新增 `EN` / `中文` 切换按钮，选择持久化到 `localStorage`，并同步 `<html lang>` 与浏览器标题。
- 公式编辑器、公式弹窗、Markdown 工具栏、四个演示页的界面文案全部改为 `t()`；分式卡片不再显示常驻名称，改为鼠标悬浮时按当前语言显示名称。
- 分数（斜式）改为结构化分式：插入 `{}^{a}\!/\!_{b}` 时渲染为可编辑的上标分子/下标分母（`.me-frac--skewed` + `.me-frac__slash`），支持与竖式一致的点击编辑、方向键互跳、嵌套和整块删除，序列化仍输出 `{}^{...}\!/\!_{...}`。
- 「行间公式（独立成行）」默认勾选：`HeFormulaEditor` / `HeFormulaDialog` 的 `display` 默认值改为 `true`，新建公式默认插入 `$$...$$`；点击已有公式时仍沿用其原有 display。
- 可编辑公式把每座分式视为整体：公式外部按 `←` / `→` 跨过整座公式并落到相邻文本槽，不再进入分子/分母；只有点击进入公式后，方向键才在分子、分母等内部元素间移动。从公式内部向外移动时仍落在紧邻位置，两座相邻公式之间会自动补一个文本槽。
- 新增公式工具栏「上下标」弹层：第一排提供上标 `x^{}`、下标 `x_{}`、上下标 `x_{}^{}`、前置上下标 `{}_{}^{}x` 四种格式，第二排提供 `x_{y^2}`、`e^{-iωt}`、`x^2`、`{}_{1}^{n}Y` 四个常用模板；插入后自动聚焦对应槽位。
- 可编辑区支持结构化上下标：解析 `^{...}`、`_{...}` 与前置 `{}_{1}^{n}`，渲染为 `.me-script`（`.me-script__sup` / `.me-script__sub`）；上下标内可继续嵌套上下标与分式。上标槽按 `↓` 进入下标槽、下标槽按 `↑` 回到上标槽；在槽位边界按 `Backspace` / `Delete` 可整块删除，外部左右键将上下标视为整体跨越。
- 新增公式工具栏「根式」弹层：第一排提供平方根 `\sqrt{}`、n 次根 `\sqrt[n]{}`、二次根 `\sqrt[2]{}`、立方根 `\sqrt[3]{}` 四种格式，第二排提供求根公式与 `\sqrt{a^{2}+b^{2}}` 两个常用根式；插入后自动聚焦根指数或被开方数。
- 可编辑区支持结构化根式：解析 `\sqrt{...}` 与 `\sqrt[n]{...}`，渲染为 `.me-root`（`.me-root__index` / `.me-root__sign` / `.me-root__radicand`）；被开方数上方绘制横线，根指数显示在根号左上角。根指数按 `↓` / `→` 进入被开方数，被开方数按 `↑` / `←` 回到根指数；槽位边界可整块删除，外部左右键将根式视为整体跨越；根式内可继续嵌套根式、分式与上下标。
- 新增公式工具栏「积分」弹层：3×3 网格 9 种格式（∫ / ∬ / ∭ × 无限界 / 仅上限 / 上下限）；插入后自动聚焦下限（上下限）/ 上限（仅上限）/ 被积函数（无限界）。
- 可编辑区支持结构化积分：解析 `\int` / `\iint` / `\iiint`（最长优先匹配，兼容 `\limits` 修饰符），渲染为 `.me-int`（`.me-int__sub` / `.me-int__sup` / `.me-int__sign` / `.me-int__integrand`，CSS grid 命名区域排版）。下限按 `↑` 到上限、上限按 `↓` 回下限、限界按 `↓` 进被积函数；限界开头 `Backspace` / 被积函数末尾 `Delete` 整块删除，外部左右键将积分视为整体跨越；限界与被积函数内可继续嵌套分式、根式与上下标。序列化输出 `\int_{下}^{上}{被积函数}`，被积函数花括号始终保留（省略会在源码往返时吞掉后续文本）。
- 积分弹层扩展为左右双栏，新增「围道积分」栏：∮（`\oint`）/ ∯（`\oiint`）/ ∰（`\oiiint`）× 无限界 / 仅上限 / 上下限共 9 种格式，弹层加宽至 560px。围道积分复用普通积分的 `me-int` 结构，解析最长优先匹配 `\oiiint` > `\oiint` > `\oint`，序列化按积分号反查命令；键盘互跳、整块删除与嵌套行为与普通积分一致。`\oiint` / `\oiiint` 预览经 MathJax 自定义宏（◯ 叠加）渲染。
- 积分弹层新增底部「微分」通栏：dx / dy / dθ 三张纯文本模板卡，点击后在当前光标所在槽位按普通文本插入（不生成结构化槽位）并关闭弹层；θ 用 Unicode 而非 `\theta`（可编辑区不解析未知命令，与常用根式的 `±` 约定一致）。弹层结构调整：外层 `__body` 统一包裹双栏与底部通栏，全部复用既有卡片样式，无新增 CSS；积分单元测试同步覆盖微分（共 41 个用例）。
- 新增公式工具栏「极限和对数」弹层：第一板块 6 张基础卡（带底数的 log `\log_{}{}`、log `\log{}`、lim `\lim_{}{}`、min `\min_{}{}`、max `\max_{}{}`、ln `\ln{}`），第二板块 2 张常用函数宽卡（重要极限 `\lim_{n→∞}{\left(1+\frac{1}{n}\right)^{n}}`、最大值 `\max_{0≤x≤1}{xe^{-x^{2}}}`）；复用 `.me-func` 节点并扩展可选下标槽 `.me-func__sub`（节点带 `.me-func--with-sub`，lim / min / max 另有 `.me-func--sub-under` 网格布局把条件排在函数名正下方），插入时带下标卡聚焦下标、log / ln 聚焦参数。
- 函数节点支持下标槽导航与分级删除：下标末尾 `→` / `↓` 进入参数，参数 `↑` 或开头 `←` 回到下标；参数开头 `Backspace`、下标末尾 `Delete` 先回另一槽位，下标开头 `Backspace` / 参数末尾 `Delete` 才整块删除；`getEdgeSlot`、槽位容器、`aria-label` 与中英文文案同步补充 `funcSub`。
- 可编辑区解析新增 `\log` / `\ln` / `\lim` / `\min` / `\max`，命令后可选 `_{...}` 下标再跟参数，序列化为 `\log_{底数}{参数}` / `\lim_{条件}{参数}`，下标与参数花括号始终保留（空槽为 `\log_{}{}`）；`\lim` 与 `\ln` 按命令边界匹配，互不误判。
- 当前 `\frac` / `\tfrac` / 斜式 `{}^{a}\!/\!_{b}` / 上下标 `^`、`_` / 根式 `\sqrt` / 积分 `\int`、`\iint`、`\iiint` 与围道积分 `\oint`、`\oiint`、`\oiiint` / 三角函数 `\sin`、`\cos`、`\tan`、`\csc`、`\sec`、`\cot` / 反函数 `\sin^{-1}` 等 / 双曲函数 `\sinh`、`\cosh`、`\tanh`、`\csch`、`\sech`、`\coth` / 反双曲函数 `\sinh^{-1}` 等 / 对数与极限 `\log`、`\ln`、`\lim`、`\min`、`\max`（可选 `_{...}` 下标）/ 导数符号 `\dot`、`\ddot`、`\dddot`、`\hat`、`\check`、`\acute`、`\grave`、`\tilde`、`\breve`、`\bar`、`\overbrace`、`\underbrace`（含带标签的 `\overbrace{...}^{...}` / `\underbrace{...}_{...}`）、`\overline`、`\underline`、`\boxed`、`\overleftarrow`、`\overrightarrow`、`\overleftrightarrow`、`\overleftharpoon`、`\overrightharpoon` 与双层横线 `\bar{\bar{...}}` 已结构化；`\cfrac` / `\dfrac` 等命令在可编辑区仍显示为文本，实时预览会正确渲染。
- `HeMathInput`（MathLive）仅保留在 EditorPage 的内嵌示例中，不再用于公式弹窗。

### 修复

- 修复运算符弹层「运算符结构」12 张卡预览缺少虚线占位框的问题：预览由 `v-html` 注入，而 `.arrow-preview__*` 规则写在 scoped 样式块里未加 `:deep()`，编译后的属性选择器匹配不到注入节点，空标注框 `span` 宽高为 0、卡片上只剩箭头。改为 `.he-tool-card__preview :deep(...)`，占位框按参考图改为 16×16 方形（虚线 `currentColor`、0.45 透明度、2px 圆角），与三角函数卡参数框观感一致。
- 修复可编辑公式内容超出一行宽度时文字与结构化节点重叠错位的问题：`.he-formula-editable` 是 flex 容器而文本槽为 `white-space: pre`，默认 `flex-shrink: 1` 会把它压缩，超出的文字直接画到相邻节点上（如长串数字压住 `\max` 节点）；改为 flex 项 `flex: 0 0 auto`、文本槽 `flex-shrink: 0`，超宽时由容器横向滚动，节点与文字不再互相覆盖。
- 修复 monorepo 迁移后 `pnpm build`（demo 侧 `vue-tsc --noEmit`）报 `Property 'env' does not exist on type 'ImportMeta'` 的问题：demo 通过 `paths` 直连库源码检查时缺少 Vite 类型声明，新增 `apps/demo/src/vite-env.d.ts`（`/// <reference types="vite/client" />`）。

- 修复行间公式 `$$\n...\n$$` 无法识别的问题：`$$` 后允许换行与首尾空白，LaTeX 首尾空白会被裁剪；行内公式规则保持不变。
- 公式原子化装饰改由 `StateField` 提供，修复跨行公式块级装饰无法通过 `ViewPlugin` 注入、导致编辑器挂载失败的问题。
- 修复演示页 `String.raw` 保留反斜杠导致行内代码示例失效的问题，改为普通模板字符串并转义 LaTeX 反斜杠。
- 修复 HeMdEditor 预览与 HeMdViewer 中围栏代码块无语法高亮的问题，接入 highlight.js。
- 修复 KeepAlive 页面切换时公式弹窗通过 Teleport 残留在其他页面的问题：EditorPage 在 `onDeactivated` 时关闭弹窗。
- 修复可编辑分式无法用键盘在分子/分母之间移动、也无法跳出分式的问题：`focusSlot` 将光标直接落到文本节点内部；新增 `getActiveSlot` / `handleArrow` / `moveSibling`，支持分子末尾 `↓` / `→` 进入分母、分母开头 `↑` / `←` 回到分子，以及分母末尾 `↓` / `→` 或分子开头 `↑` / `←` 跳出分式并自动创建外层文本槽，可直接输入 `\frac{a}{b}+c`。
- 修复可编辑区中结构化分式无法删除的问题：新增 `handleDelete` / `removeFractionNode`，分子开头按 `Backspace`、分母末尾按 `Delete`，或在相邻文本槽边界按 `Backspace` / `Delete` 可删除整个分式，并保留可落光标的文本槽。
- 修复点击可编辑区空白处时光标总是跳到分式内部（渲染结果之前）的问题：新增 `focusByPoint`，按点击位置在分式前后创建或进入文本槽，点击分式本体时聚焦分子。
- 修复竖式分式的分子/分母无法与整数等文本混排的问题：新增 `ensureDirectTextSlot`，点击分子/分母容器留白时聚焦或创建同级文本槽，不再强制进入嵌套分式；分子内在嵌套分式边界按 `←` / `→` 也会创建同级文本槽，支持 `\frac{2\frac{a}{b}}{b}` 这类混排。
- 修复嵌套插入分式时选中内容残留空文本槽、编辑区上方出现多余空白块的问题：插入时先删除选区再切分文本；空槽用零宽空格占位以校正光标位置，槽位被删空后自动补回，并在失焦时清理分子/分母中的空槽；粘贴时移除换行。

- 修复函数弹层「常用函数」正切恒等式宽卡预览中 `tan θ`、`=` 与分式未纵向居中的问题：预览整体包进 `.func-preview__row`（`inline-flex` + `align-items: center`），等号左右两侧与分式中线对齐（可编辑区 `.me-frac` 本就带 `vertical-align: middle`，不受影响）。
- 修正导数符号弹层第 14 / 15 张卡的内容：Word 画廊这里是带标记的上方 / 下方括号，不是多行方括号。两张卡改为插入 `\overbrace{}^{}` / `\underbrace{}_{}`，节点新增 `.me-deriv__label` 标签槽（上方括号标签在记号前、下方括号标签在记号后，节点带 `.me-deriv--labeled`）；参数槽与标签槽按 `↑` / `↓` 互跳，标签槽边界同样可整块删除，序列化输出 `\overbrace{参数}^{标签}` / `\underbrace{参数}_{标签}`，解析侧把紧跟的 `^{...}` / `_{...}` 收进标签槽；移除不可用的 `\overbracket` / `\underbracket` 命令及其 CSS 括号方案。
- 修复可编辑公式中嵌套结构按 `←` / `→` 一次跳出最外层的问题：新增槽位容器判定（`isSlotContainer` / `SLOT_CONTAINER_SELECTOR`），嵌套节点向外移动时先在外层容器的起点 / 终点创建并聚焦同级文本槽，再按一次才离开外层，`\bar{\bar{x}}`、`\overline{\overline{x}}`、`\sin{\sin{x}}`、`\left(\left[x\right]\right)` 等逐层退出；分子 / 分母、限界、根指数等既有互跳与跳出行为保持不变。

### 文档

- 新增库包级 `packages/editor/README.md`（npm 包主页说明）：安装、`he-math-editor` / `full` / `style.css` 三个入口、`app.use` 与按需引入示例、MathJax 来源配置、i18n、环境要求与双许可说明。
- TOOLBAR.md 新增第 10 节「导数符号弹层」（20 张重音符号卡片表与上下方位、序列化与解析规则、交互说明），导数符号按钮状态改为已支持；可编辑区能力表补充结构化导数符号及点击、方向键与整块删除说明，原第 10–12 节顺延为第 11–13 节；README.ai.md 同步导数符号节点的解析、渲染、序列化说明与回归项、测试文件清单。
- TOOLBAR.md 导数符号章节扩充为三板块 24 卡（带框公式与顶线 / 底线卡片表、预填宽带卡与 CSS 横线说明），按钮矩阵与可编辑区能力表的命令数同步；README.ai.md 同步 `\boxed` / `\overline` / `\underline` 的解析、渲染、序列化与易错点。
- TOOLBAR.md 导数符号章节扩至四板块 27 卡（新增「常用导数对象」卡片表、宽带卡与 Unicode `⊕` 交互说明、预览差异），更新记录追加一行；README.ai.md 同步弹层说明、测试文件清单与常用导数对象回归项。
- TOOLBAR.md 新增第 11 节「极限和对数弹层」（6 张基础卡与 2 张常用函数宽卡、下标槽布局与导航 / 分级删除规则），按钮矩阵改为已支持；可编辑区能力表的结构化函数、方向键与整块删除说明补充下标槽，原第 11–13 节顺延为第 12–14 节；README.ai.md 同步函数下标槽的解析、渲染、序列化、槽位角色、原子导航、删除与点击说明、测试文件清单与回归项。
- README.ai.md 文件地图补充 `vitest.config.ts` 与 `src/components/__tests__/`，验证方式新增 `pnpm test` 及 jsdom 焦点 / contenteditable 的测试注意事项。
- README.md / README.zh-CN.md 同步 monorepo 现状：快速开始改为 pnpm 命令（`pnpm dev` / `build` / `build:lib` / `preview`）、目录结构改为 `packages/editor` + `apps/demo`、组件示例导入路径从 `@/index` 改为 `he-math-editor`、新增「作为 npm 包使用」与「许可证」章节、MathJax 服务说明更新为三级来源策略、国际化说明按库 / demo 文案拆分更新、开发约定与分支流程命令同步。
- README.ai.md 同步 monorepo 现状：架构分层图、文件地图（全部路径改为 `packages/editor/src/*` / `apps/demo/src/*`）、常见改动路径、验证命令改为 pnpm、易错点补充 pnpm 安装 / 库内禁用 `@` 别名 / 库依赖归属 / full 入口资产重建等条目；手工回归清单新增 LaTeX 源码双向同步与 `pnpm build:lib` 产物完整性两项。
- README 支持中英文：`README.md` 为英文默认，`README.zh-CN.md` 为中文，两份顶部均提供语言切换；同步补充 GitHub 仓库地址。
- README / README.ai.md 补充自研输入实验页、`#/input` 路由、KaTeX 字体与键盘符号映射说明。
- README / README.ai.md 补充 `HeFormulaDialog` 容器与 `HeFormulaEditor` UI 的拆分、API 与共用方式说明。
- README / README.ai.md 补充三段展示、自研可编辑分式与当前限制说明。
- README / README.ai.md 补充可编辑分式的键盘导航说明与验证项（分子/分母互跳、跳出分式输入 `\frac{a}{b}+c`）。
- README / README.ai.md 补充分式删除方式与点击空白处定位光标的说明和验证项。
- README / README.ai.md 补充分数浮层新命名、小型分数 `\tfrac` 与嵌套竖式（连分式）的说明和验证项。
- README.ai.md 补充空文本槽零宽占位、选区替换与空槽清理的实现说明和验证项。
- README / README.ai.md 补充 vue-i18n 架构、语言切换、消息包维护与新增语言的说明和验证项。
- README / README.ai.md 补充斜式结构化分式的渲染、解析、键盘导航与验证说明。
- README / README.ai.md 补充分子/分母与整数等文本混排、嵌套分式边界文本槽的说明和验证项。
- 新增 [TOOLBAR.md](TOOLBAR.md)：集中记录 Markdown / 公式工具栏按钮状态、分数格式、可编辑区能力与逐次更新记录；README / README.zh-CN / README.ai 增加入口，并约定工具栏变更必须同步更新该文件与版本说明。
- TOOLBAR.md 补充上下标弹层章节（4 种格式 + 4 个常用模板、交互说明），上下标按钮状态改为已支持，可编辑区能力表补充结构化上下标、上下标方向键与整块删除。
- TOOLBAR.md 补充根式弹层章节（4 种格式 + 2 个常用根式、交互说明），根式按钮状态改为已支持，可编辑区能力表补充结构化根式与根指数 / 被开方数互跳。
- README / README.zh-CN / README.ai 补充结构化根式、根式弹层、根指数与被开方数的导航 / 删除方式、常用模板使用 Unicode `±` 的说明与验证项。
- TOOLBAR.md 补充积分弹层章节（9 种格式与交互说明），积分按钮状态改为已支持，可编辑区能力表补充结构化积分、限界互跳与整块删除。
- README / README.zh-CN / README.ai 补充结构化积分、积分弹层、限界与被积函数的导航 / 删除方式与验证项。
- TOOLBAR.md 补充积分弹层底部「微分」通栏章节（dx / dy / dθ 三张纯文本卡），积分按钮说明更新为「双栏 18 种积分格式 + 底部微分栏 3 张纯文本卡」。
- README / README.zh-CN / README.ai 补充结构化上下标、上下标弹层、上下标导航与删除方式、当前结构化范围与验证项。
- TOOLBAR.md 补记大型运算符弹层章节（5 板块 40 卡、交互与序列化），大型运算符按钮状态改为已支持，可编辑公式区能力表补充结构化大型运算符及括号 / 堆栈的点击、方向键与整块删除说明。
- TOOLBAR.md 新增第 9 节「函数弹层」（三角函数 6 卡与交互），函数按钮状态改为已支持；可编辑区能力表补充结构化函数及点击、方向键与整块删除说明，后续章节顺延为第 10 / 11 / 12 节。
- README.ai.md 补充结构化三角函数与函数弹层的解析、渲染、序列化、点击和键盘导航说明；工具栏绑定状态、测试文件清单、当前结构化范围与手工回归清单同步更新。
- TOOLBAR.md 函数弹层章节扩展为三板块 18 卡（三角函数 / 反函数 / 双曲函数卡片表与交互、序列化说明），函数按钮说明与可编辑区能力表的结构化函数行同步，更新记录追加一行；README.ai.md 同步反函数 / 双曲函数的解析与回归项。
- TOOLBAR.md 函数弹层章节扩展为五板块 27 卡（新增反双曲函数与常用函数卡片表、常用模板交互与 θ Unicode 约定说明），更新记录追加一行；README.ai.md 同步反双曲函数解析与常用函数模板的回归项。
- README.ai.md 补充大型运算符 / 括号 / 堆栈的结构化解析、渲染、序列化、点击与键盘导航说明；工具栏绑定状态、测试文件清单与当前结构化范围同步更新，手工回归清单新增大运算符 4 项。
- README / README.zh-CN / README.ai 补充分支与提交流程：按风险选择直接提交 `master` 或 `feat/*`，包含标准命令、`--no-ff` 本地合并与双远程同步说明。
- 新增 [README.md](README.md) / [README.zh-CN.md](README.zh-CN.md)：项目介绍、快速开始、目录结构、组件 API、公式规则与实现说明。
- 新增 [README.ai.md](README.ai.md)：面向 AI 的架构速读、数据契约、核心机制、改动路径与易错点。
- 新增 CHANGELOG.md（本文件），确立「每次提交同步更新版本说明」的维护规则。
- TOOLBAR.md 可编辑区方向键说明补充嵌套结构逐层退出规则并追加一行更新记录；README.ai.md 补充嵌套符号方向键回归项与易错点说明。

### 新增

- 新增公式工具栏「导数符号」弹层：四列网格 20 张卡，与 Word「导数符号」画廊一致——点 / 双点 / 三点、帽形 / 钩形、锐音符 / 钝音符、波浪线 / 短音符、横线 / 双横线、上花括号 / 下花括号、带标记的上 / 下方括号（`\overbrace{}^{}` / `\underbrace{}_{}`）、左 / 右 / 左右箭头、左 / 右鱼叉；卡片预览为记号 + 虚线占位框，带标记花括号卡显示两个占位框；点击后插入结构化重音节点并聚焦参数槽，下置记号渲染在参数下方。
- 可编辑区支持 19 种结构化重音命令：`\dot` / `\ddot` / `\dddot` / `\hat` / `\check` / `\acute` / `\grave` / `\tilde` / `\breve` / `\bar` / `\overbrace` / `\underbrace` / `\overleftarrow` / `\overrightarrow` / `\overleftrightarrow` / `\overleftharpoon` / `\overrightharpoon`，命令表最长优先（`\overleftrightarrow` 不被 `\overleftarrow` 误判，`\dots` / `\hats` 不被短命令误判）；渲染 `.me-deriv`（`.me-deriv__mark` 记号不可编辑 / `.me-deriv__arg` 参数槽，下置记号加 `--under` 并把参数排在记号之前）；带标记花括号多一个 `.me-deriv__label` 标签槽（节点带 `--labeled`，上方括号标签在记号前、下方括号标签在记号后）；双横线卡插入 `\bar{\bar{}}` 两层嵌套并聚焦最内层参数槽；参数槽 `←` / `↑` 在开头跳出左侧、`→` / `↓` 在末尾跳出右侧，带标记花括号的参数 / 标签槽按 `↑` / `↓` 互跳；参数 / 标签槽开头 `Backspace` / 末尾 `Delete` 整块删除；序列化 `\命令{参数}`（花括号始终保留，空参数为 `\命令{}`），带标记花括号为 `\overbrace{参数}^{标签}` / `\underbrace{参数}_{标签}`，`\hat x` 单字符参数往返为 `\hat{x}`。
- 新增 `HeFormulaEditor.derivative.test.ts` 共 64 个用例：覆盖 20 卡弹层结构与标题、开关与函数弹层互斥、17 种单记号插入与上下方位、双横线嵌套 `\bar{\bar{}}`、带标记花括号插入与标签槽、19 种命令解析往返、`\overbrace{2}^{1}` / `\underbrace{1}_{2}` 标签解析、`\bar{\bar{x}}` 嵌套往返、`\hat x` 单字符参数、`\dots` / `\hats` 与 `\overleftrightarrow` 前缀冲突、嵌套分式与函数、空参数、参数与标签槽改写、方向键跳出 / 互跳与整块删除（含相邻文本槽边界）。
- 导数符号弹层新增「带框公式」板块（空框 `\boxed{}`、预填勾股定理的宽带卡 `\boxed{a^{2}=b^{2}+c^{2}}`）与「顶线和底线」板块（`\overline{}` / `\underline{}`），共 24 张卡；节点新增 `.me-deriv--boxed` 边框与 `.me-deriv__mark--rule` CSS 横线（随参数宽度拉伸），带框卡没有记号、宽带卡插入后光标落在预填内容末尾；弹层改为三板块并启用内部滚动，解析 / 序列化支持 `\boxed` / `\overline` / `\underline`。
- `HeFormulaEditor.derivative.test.ts` 由 64 例扩至 76 例：新增三板块结构与 24 卡标题断言、空框与预填宽带框插入 / 序列化 / 光标位置、顶线 / 底线节点结构与横线类名、`\boxed` / `\overline` / `\underline` 解析往返、`\underline` 不误判为 `\underbrace`、空框不吞后续文本与顶线内嵌分式用例。
- 导数符号弹层新增第四板块「常用导数对象」3 张预填顶线卡：`\overline{A}`、`\overline{ABC}` 与宽带卡 `\overline{x⊕y}`（跨两列）；复用既有 `.me-deriv` 顶线节点，解析后插入并聚焦参数末尾，预填内容可继续编辑；`⊕` 用 Unicode（可编辑区不解析 `\oplus`），卡片预览直接显示带横线的对象而非虚线占位框。导数符号弹层共 27 张卡。
- `HeFormulaEditor.derivative.test.ts` 由 76 例扩至 84 例：新增四板块 27 卡结构与标题断言、常用导数对象宽带卡布局、3 张预填卡插入 / 序列化 / 光标落点与解析往返用例。
- 新增公式工具栏「函数」弹层第一部分「三角函数」：sin / cos / tan / csc / sec / cot 共 6 张卡，卡片预览为直立函数名 + 虚线参数框；点击后插入结构化 `.me-func` 并聚焦参数槽。
- 可编辑区支持结构化三角函数：解析 `\sin` / `\cos` / `\tan` / `\csc` / `\sec` / `\cot`（`isCommandAt` 保证不误判 `\sinh` 等更长命令），渲染 `.me-func`（`.me-func__name` 直立不可编辑 / `.me-func__arg` 可编辑参数槽）；参数槽 `←` / `↑` 在开头跳出左侧、`→` / `↓` 在末尾跳出右侧，开头 `Backspace` / 末尾 `Delete` 整块删除；序列化 `\sin{参数}`，参数花括号始终保留（空参数为 `\sin{}`）。
- 新增 `HeFormulaEditor.function.test.ts`：覆盖三角函数弹层 6 卡结构与标题、六种函数插入 / 序列化 / 光标落点、解析往返与嵌套、`\sinh` 不误判、参数槽输入、跳出导航与整块删除。
- 函数弹层新增「反函数」「双曲函数」两个板块共 12 张卡（sin⁻¹ / cos⁻¹ / tan⁻¹ / csc⁻¹ / sec⁻¹ / cot⁻¹ 与 sinh / cosh / tanh / csch / sech / coth），卡片总数增至 18 张；反函数在卡片预览与编辑区渲染为直立函数名 + `−1` 上标（`.me-func__sup`，不可编辑），序列化为 `\sin^{-1}` 等规范命令，双曲函数序列化为 `\sinh{}` 等；弹层内容增多后改用 `__body--scroll` 滚动布局，函数卡统一为标准高度。
- 可编辑区函数解析扩展：新增反函数 `\sin^{-1}` / `\cos^{-1}` / `\tan^{-1}` / `\csc^{-1}` / `\sec^{-1}` / `\cot^{-1}` 与双曲 `\sinh` / `\cosh` / `\tanh` / `\csch` / `\sech` / `\coth`；反函数命令在命令表中先于普通命令登记，保证 `\sin^{-1}{x}` 不会被 `\sin` 抢先拆成参数 `-1`；`\sinh` / `\coth` 等更长命令仍由 `isCommandAt` 保证不被短命令误判；键盘导航、整块删除与嵌套行为与三角函数一致。
- `HeFormulaEditor.function.test.ts` 由 23 例扩至 56 例：新增三板块 18 卡结构与标题断言、12 种新函数的插入 / 序列化 / 光标落点、反函数与双曲解析往返、`\sin^{-1}{x}` 不误判、`\sinc` 等未知命令保持文本、空参数不吞后续文本、分式嵌套、参数槽跳出与整块删除用例。
- 函数弹层新增第四板块「反双曲函数」6 张卡（sinh⁻¹ / cosh⁻¹ / tanh⁻¹ / csch⁻¹ / sech⁻¹ / coth⁻¹）：序列化为 `\sinh^{-1}` 等规范命令，命令表先于 `\sinh` 登记保证 `\sinh^{-1}{x}` 不被拆成 `\sinh` + `^{-1}`；编辑区渲染复用 `.me-func` + `−1` 上标（`.me-func__sup`）。
- 函数弹层新增第五板块「常用函数」3 张预填模板卡：sin θ（`\sin{θ}`）、cos 2x（`\cos{2x}`）与正切恒等式宽卡（`\tan{θ}=\frac{\sin{θ}}{\cos{θ}}`，含结构化分式，卡片跨两列）；θ 用 Unicode 保持既有约定；常用模板解析后插入并聚焦首个可编辑槽，函数弹层卡片总数增至 27 张。
- `HeFormulaEditor.function.test.ts` 由 56 例扩至 76 例：新增五板块 27 卡结构断言、6 种反双曲函数插入 / 序列化 / 解析往返、`\sinh^{-1}{x}` 不被 `\sinh` 抢先匹配、反函数与反双曲混排往返、3 张常用模板插入与恒等式结构（分式内嵌函数）、预填参数继续编辑用例。
- 新增可编辑竖向堆栈结构节点 `.me-stack`：支持 `\begin{cases}...\end{cases}`（左侧花括号、随行数拉伸）与 `\begin{matrix}...\end{matrix}`（无定界符）两种样式，每个 `.me-stack__row` 是独立行容器，行内可继续嵌套分式 / 上下标 / 根式 / 积分 / 括号 / 堆栈；解析时只在环境顶层按 `\\` 切行，序列化输出 `\begin{...}...\end{...}`；行间 `↑` / `↓` 上下移动，首行 `↑` / 末行 `↓` 跳出整座堆栈，首行开头 `Backspace` / 末行末尾 `Delete` 整块删除，点击留白按纵向位置聚焦最近一行。
- 新增括号弹层第四板块「事例和堆栈」4 张卡（花括号两行事例、花括号三行事例、两行堆栈、圆括号两行堆栈）与第五板块「常用方括号」3 张宽卡（分段函数、圆括号组合数、尖括号组合数），括号按钮卡片数由 34 张增至 41 张；`HeFormulaEditor.bracket.test.ts` 同步更新卡片总数与分区断言，并新增堆栈插入、`\begin{cases}` / `\begin{matrix}` 解析往返、行间导航与整块删除用例。
- 新增公式工具栏「大型运算符」弹层：五个板块共 40 张卡（求和 5 / 乘积和副积 10 / 并集和交集 10 / 其他大型运算符 10 / 常用模板 5）；格式卡插入结构化 `.me-bigop` 并聚焦对应限界或表达式，带上下标卡为 `\nolimits` 行内式，弹层内卡片复用既有 `.he-tool-card--tall` / `--wide` 样式。
- 可编辑区支持结构化大型运算符：解析 `\sum` / `\prod` / `\coprod` / `\bigcup` / `\bigcap` / `\bigvee` / `\bigwedge`（最长优先匹配，兼容 `\limits` / `\nolimits`），渲染 `.me-bigop`（`.me-bigop__sub` / `__sup` / `__sign` / `__operand`）；限界 `↑` / `↓` 互跳、限界 `↓` 进表达式、表达式 `↑` / 开头 `←` 回最近限界；限界开头 `Backspace`、表达式末尾 `Delete` 整块删除；序列化 `\sum_{下}^{上}{表达式}`，行内式保留 `\nolimits`、`\limits` 往返规整，表达式花括号始终保留。
- 大型运算符弹层新增「常用大型运算符」5 张预填模板卡（组合数求和、上下限求和、多条件求和、上下限乘积、上下限并集），解析后插入并优先聚焦第一个空槽。
- 新增大型运算符单元测试：`HeFormulaEditor.sum.test.ts` / `prod.test.ts` / `union.test.ts` / `veeWedge.test.ts` / `commonBigop.test.ts` / `delete.test.ts`，覆盖 5 板块 40 卡结构、格式卡插入与序列化、解析往返（`\limits` 规整 / `\nolimits` 保留）、限界与表达式方向键导航、整块删除及常用模板。
- 新增组件单元测试设施与积分弹层测试：`packages/editor` 引入 vitest 5 + @vue/test-utils + jsdom（新增 `vitest.config.ts`，根与包 `package.json` 注册 `test` 脚本）；新增 `HeFormulaEditor.integral.test.ts` 30 个用例，覆盖积分弹层 9 卡结构、五类积分插入的 DOM 结构 / 序列化 / 光标落点、`\int` / `\iint` / `\iiint` 解析（含 `\limits` 兼容与最长优先匹配）、LaTeX 序列化往返（`\limits` 规整、被积函数花括号始终保留）、限界与被积函数的方向键导航、限界开头 `Backspace` / 被积函数末尾 `Delete` 整块删除。
- 新增自研公式输入实验页 `#/input`：直接展示 `HeFormulaEditor` UI 组件，支持键盘数字、字母与符号；`*`、`-`、`/` 在 keydown 时自动映射为 `×`、`−`、`÷`。
- 新增 `HeFormulaEditor` UI 组件：三段展示与自研可编辑公式区、MathJax 预览、行间开关、Unicode 符号面板与校验；暴露 `focus` / `validate` / `clear`，由 `HeFormulaDialog` 与 `#/input` 共用。
- `HeFormulaEditor` 新增顶部公式工具栏 UI：最左侧「符号」按钮（Ω）+ 分数、上下标、根式、积分、大型运算符、括号、函数、导数符号、极限和对数、运算符、矩阵，共 12 个按钮；分数、上下标、根式、积分按钮已接入弹层；大型运算符、括号与函数弹层见后续条目，其余暂未绑定行为。
- 新增分数格式弹窗：标准分式、线性分式、斜分式、连分式，以及常用分数 `dy/dx`、`Δy/Δx`、`∂y/∂x`、`δy/δx`、`π/2`；标准和常用分数插入结构化分式并默认选中分子，其余格式插入文本模板。
- 新增 KaTeX 字体资源 `src/assets/fonts/katex` 与 `src/styles/math-font.scss`，通过 `unicode-range` 组合 `HeMathFont`：数字/运算符使用 `KaTeX_Main`，字母/希腊字母使用 `KaTeX_Math Italic`。
- 顶部导航新增「公式输入」页面，路由 `#/input`。
- 围栏代码块支持 highlight.js 语法高亮：按语言注册 `bash`、`css`、`java`、`javascript`、`json`、`markdown`、`python`、`sql`、`typescript`、`xml`，未知语言回退纯文本；主题色内置在 `markdown-body.scss`。
- 演示页新增 TypeScript 代码块示例。
- 新增顶部导航与 hash 路由，支持 HeMdEditor（首页）、公式输入、HeMdViewer、HeMdWysiwyg 四个展示页切换，并同步页面标题与浏览器前进 / 后退。
- 新增 `src/pages/EditorPage.vue`、`InputPage.vue`、`ViewerPage.vue`、`WysiwygPage.vue`；`WysiwygPage` 当前为占位页，单栏所见即所得组件尚未实现。
- 新增 `src/styles/demo.scss`，承载演示页的卡片、按钮、标签与符号面板样式。
- 新增只读展示组件 `HeMdViewer`：接收后端返回的 Markdown 源码，复用共享渲染器与 MathJax，不依赖 CodeMirror / MathLive；支持 `emptyText` 空状态。
- 新增 `src/viewer/index.ts` 子路径入口，演示页通过 `@/viewer` 引入；后续打包对应 `he-math-editor/viewer`。
- 新增 `src/styles/markdown-body.scss`，统一编辑器预览与只读展示的 Markdown 排版。
- 演示页新增只读展示示例。
- 新增第一层 Markdown 编辑器 `HeMdEditor`（对应提交 `0a9052c`）：
  - 基于 CodeMirror 6，集成 Markdown 语法高亮、历史记录、`Mod-b` / `Mod-i` 快捷键。
  - 工具栏覆盖标题、加粗、斜体、删除线、行内代码、引用、无序/有序/任务列表、代码块、链接、图片、表格、分割线、插入公式。
  - 右侧分栏实时预览：markdown-it 渲染 + 自定义数学规则，输入防抖 250ms。
  - 公式以整体标签嵌入正文，点击标签打开公式弹窗，确认后原位替换。
- 新增公式原子化扩展 `formulaAtom`：
  - `scanFormulas` 扫描 `$...$` / `$$...$$`，支持 `\$` 转义、跳过代码区域、行内公式不跨行。
  - `Decoration.replace` + `WidgetType` 渲染公式标签，配合 `EditorView.atomicRanges` 实现不可局部编辑、整体删除。
  - 跨行公式使用块级装饰；点击标签通过回调回传 `FormulaRef`。
- 新增 Markdown 命令模块 `mdCommands.ts`：标题切换、行前缀切换、内联包裹切换、块级插入等工具函数。
- 新增组件库桶文件 `src/index.ts`，统一导出组件、`formulaAtom`、相关类型与 MathJax 服务。

### 工程

- 发布 `he-math-editor@0.2.0` 到 npm 官方源：移除包 `private` 标记；`files` 移除与 `dist-lib/mathjax` 重复的 `public/mathjax`（包体积减少约 2.1MB）；补齐 `repository` / `homepage` / `bugs` / `keywords` / `author` / `publishConfig` 元数据；新增 `prepublishOnly` 发布前自动构建；`vite-plugin-dts` 限定 `src` 且排除 `__tests__`，类型产物不再包含测试声明。
- 拆分 `HeFormulaEditor.vue` 的解析 / 渲染 / 序列化：新增 `packages/editor/src/components/formula/`——`types.ts`（`ParsedNode`）、`commands.ts`（分式 / 积分 / 大型运算符 / 函数 / 导数命令表与序列化反查表）、`parser.ts`（`parseLatex` 与全部读取器）、`renderer.ts`（`createFormulaRenderer(t)` 工厂 + 全部 `create*Element` / `appendNodes` / `renderInto`）、`serializer.ts`（`serializeNodes`）、`dom.ts`（槽位文本、括号段 / 堆栈行查询、`bigOpAriaKey`）与 `index.ts` barrel；SFC 只保留 `renderEditor` / `serializeEditor` 薄封装与交互逻辑，由 5765 行降至约 4386 行。渲染器通过工厂注入 `t`，不引入全局翻译状态；对外行为、DOM 结构与 LaTeX 往返不变，纯重构无 Breaking。
- 工具栏目录数据与类型抽离到 `packages/editor/src/components/toolbar/catalog/`：原 `HeFormulaEditor.vue` 中的工具列表、符号表、10 个弹层的卡片数组与预览构建函数按模块拆为 `types.ts` / `tools.ts` / `previewUtils.ts` / 12 个模块文件 + `index.ts` barrel，SFC 由 6949 行降至约 5760 行，只保留解析 / 渲染 / 序列化与交互；对外行为、样式与导出不变，纯重构无 Breaking。
- 工具栏弹层状态收敛为单一 `activeTool: ToolId | null`：替换原有 10 个独立布尔 ref（`fractionOpen` / `scriptsOpen` / … / `operatorOpen`），新增 `popoverToolIds` 标记已接入弹层的工具；`onToolClick` 只负责打开 / 切换 / 关闭，`onDocumentClick` 只需判断 `activeTool`，各 `pickXxx` 插入后统一置空，行为不变。
- 工具栏弹层卡片统一抽为 `packages/editor/src/components/toolbar/ToolCard.vue`：10 个弹层的全部卡片循环改为 `<ToolCard>`（`title` + `html` / `text` + `tall` / `wide` / `span2` / `mathFont`，`pick` 事件），`.he-tool-card*` 样式与各预览族的 `:deep()` 规则一并迁入组件 scoped 样式；SFC 删除约 470 行重复卡片模板与样式，卡片外观、变体与点击行为不变。
- 可编辑区导航改为声明式表驱动：`SLOT_ROLE_BY_CLASS` 反查槽位角色并派生 `SLOT_CONTAINER_SELECTOR` / `ATOM_SELECTOR`，`EDGE_PARTS`（`EdgeQuery`）驱动 `getEdgeSlot`，`ARROW_NAV` / `DELETE_NAV`（键 + 可选条件 → `NavTarget` / `DeleteAction`）驱动 `handleArrow` / `handleDelete`，`focusPart` 统一 `focusXxxSlot` 包装，`moveSibling` 只保留跨同级节点逻辑；新增槽位只需补表项，不再新增并列 `if` 分支。SFC 由约 4386 行降至 3727 行，方向键、分级删除与 LaTeX 往返行为不变。
- 新增测试依赖（仅 devDependencies）：`vitest@^5`、`@vue/test-utils@^2.5`、`jsdom@^30`；根 `package.json` 新增 `test`（转发 `pnpm --filter he-math-editor test`）。
- `createTextSlot` 的 `contenteditable` 改为 `setAttribute` 写入：浏览器行为不变；jsdom 不做 `contentEditable` property → attribute 反射，attribute 写法是单元测试中 `[contenteditable]` 选择器生效的前提。
- 采用 **AGPL-3.0 / 商业双许可**：`packages/editor/LICENSE` 含 AGPL-3.0 全文与双许可声明（开源使用遵循 AGPL-3.0-or-later，闭源商用需购买商业授权）及第三方依赖许可清单；`packages/editor/package.json` 增加 `license` 字段。
- 迁移包管理器为 pnpm：`packageManager` 固定 pnpm@12.15.0，删除 `package-lock.json`，新增 `pnpm-lock.yaml` 与 `pnpm-workspace.yaml`（`packages/*` + `apps/*`，`onlyBuiltDependencies` 仅放行 esbuild 与 @parcel/watcher）。
- 新增依赖 `highlight.js@^11.12.0`（core 构建 + 按需语言模块）。
- KaTeX 字体文件复制自 `mathlive@0.100.0`，未新增 npm 依赖。
- 新增项目级 Qoder skill `.qoder/skills/formula-toolbar-module/`：把公式工具栏模块的开发流程固化为可调用 skill（`SKILL.md` + 结构化节点集成清单 + 测试/文档/验证参考），补充结构化节点 A–J 集成项、弹层状态接线、i18n aria 刷新、jsdom 与浏览器验收注意事项。

## [0.1.0] - 2026-10-19

对应提交：`ffb02ce`（init）

### 新增

- 初始化 heMathEditor 项目：Vue 3 + Vite 6 + TypeScript + SCSS。
- 新增 `HeMathInput`：基于 MathLive 的所见即所得公式输入，支持 `v-model`、`focus` / `insert` / `getValue`。
- 新增 `HeMathPreview`：基于 MathJax 的公式预览，支持行内/行间模式。
- 新增 `HeFormulaDialog`：公式编辑弹窗，集成输入、实时预览、行间开关、常用符号面板与空值校验。
- 新增 `mathJaxService` 单例：
  - 按需加载本地 `public/mathjax/tex-svg.js`（MathJax 3.2.2）。
  - 关闭自动排版，按元素 `typesetClear` + `typesetPromise`。
  - 加载完成前的渲染请求自动排队。
  - 注册 `\oiint` / `\oiiint` 宏。
- 新增全局样式与 MathLive 虚拟键盘层级修正（`z-index: 3000`）。
- 新增演示页 `App.vue`，展示三层示例：Markdown 编辑器、公式弹窗、内嵌输入 + 实时预览。

## 提交记录对照

| 提交 | 日期 | 说明 | 归属版本 |
| --- | --- | --- | --- |
| `ffb02ce` | 2026-10-19 | init: heMathEditor 初始版本（MathLive 输入 + MathJax 渲染） | 0.1.0 |
| `0a9052c` | 2026-10-20 | feat: 新增第一层 Markdown 编辑器 HeMdEditor（公式原子化 + 分栏预览） | 未发布（0.2.0） |
| `f4ecb8f` | 2026-10-23 | feat: 公式弹窗 LaTeX 原文改为可编辑输入框 | 未发布（0.2.0） |
| `418326f` | 2026-10-23 | chore: 采用 AGPL-3.0 / 商业双许可（dual licensing） | 未发布（0.2.0） |
| `ffea919` | 2026-10-23 | refactor!: 迁移为 pnpm monorepo（packages/editor 库 + apps/demo 演示站） | 未发布（0.2.0） |
