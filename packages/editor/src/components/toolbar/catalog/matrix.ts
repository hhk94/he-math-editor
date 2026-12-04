import type {
	MatrixBracketFormat,
	MatrixDotFormat,
	MatrixFormat,
	MatrixIdentityFormat,
	MatrixSparseFormat
} from './types'

/** 生成矩阵预览：rows×cols 虚线空框网格，仅用于工具栏弹窗 */
export const matrixPreview = (rows: number, cols: number) => {
	const cells = Array.from({ length: rows * cols }, () => '<span class="matrix-preview__box"></span>').join('')
	return `<span class="matrix-preview"><span class="matrix-preview__grid" style="grid-template-columns: repeat(${cols}, minmax(1.1em, auto)); grid-template-rows: repeat(${rows}, minmax(1.2em, auto))">${cells}</span></span>`
}

/** 8 种空矩阵模板，顺序即弹层 2 行 × 4 列的展示顺序 */
export const matrixFormats: MatrixFormat[] = [
	{ id: 'm1x2', preview: matrixPreview(1, 2), rows: 1, cols: 2 },
	{ id: 'm2x1', preview: matrixPreview(2, 1), rows: 2, cols: 1 },
	{ id: 'm1x3', preview: matrixPreview(1, 3), rows: 1, cols: 3 },
	{ id: 'm3x1', preview: matrixPreview(3, 1), rows: 3, cols: 1 },
	{ id: 'm2x2', preview: matrixPreview(2, 2), rows: 2, cols: 2 },
	{ id: 'm2x3', preview: matrixPreview(2, 3), rows: 2, cols: 3 },
	{ id: 'm3x2', preview: matrixPreview(3, 2), rows: 3, cols: 2 },
	{ id: 'm3x3', preview: matrixPreview(3, 3), rows: 3, cols: 3 }
]

/** 生成省略号预览：单个点号字形，仅用于工具栏弹窗 */
export const matrixDotPreview = (glyph: string) => `<span class="dots-preview">${glyph}</span>`

/** 「点」板块 4 张卡：横排（中置 / 基线）、竖排、斜排 */
export const matrixDots: MatrixDotFormat[] = [
	{ id: 'cdots', latex: '\\cdots', glyph: '⋯', preview: matrixDotPreview('⋯') },
	{ id: 'ldots', latex: '\\ldots', glyph: '…', preview: matrixDotPreview('…') },
	{ id: 'vdots', latex: '\\vdots', glyph: '⋮', preview: matrixDotPreview('⋮') },
	{ id: 'ddots', latex: '\\ddots', glyph: '⋱', preview: matrixDotPreview('⋱') }
]

/** 生成单位矩阵预览：复用虚线网格，单元格预填数字（null 为空白占位），仅用于工具栏弹窗 */
export const matrixIdentityPreview = (entries: (string | null)[][]) => {
	const cols = Math.max(...entries.map((row) => row.length))
	const cells = entries
		.map((row) =>
			row.map((value) => `<span class="matrix-preview__cell">${value ?? ''}</span>`).join('')
		)
		.join('')
	return `<span class="matrix-preview"><span class="matrix-preview__grid" style="grid-template-columns: repeat(${cols}, minmax(1.1em, auto)); grid-template-rows: repeat(${entries.length}, minmax(1.2em, auto))">${cells}</span></span>`
}

/** 「单位矩阵」板块 4 张卡：单位矩阵（含 0）与对角 / 反对角矩阵（空格保留分隔符） */
export const matrixIdentities: MatrixIdentityFormat[] = [
	{
		id: 'identity2',
		latex: '\\begin{matrix}1&0\\\\0&1\\end{matrix}',
		preview: matrixIdentityPreview([
			['1', '0'],
			['0', '1']
		])
	},
	{
		id: 'diag2',
		latex: '\\begin{matrix}1\\\\&1\\end{matrix}',
		preview: matrixIdentityPreview([
			['1', null],
			[null, '1']
		])
	},
	{
		id: 'identity3',
		latex: '\\begin{matrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{matrix}',
		preview: matrixIdentityPreview([
			['1', '0', '0'],
			['0', '1', '0'],
			['0', '0', '1']
		])
	},
	{
		id: 'antiDiag3',
		latex: '\\begin{matrix}&&1\\\\&1&\\\\1&&\\end{matrix}',
		preview: matrixIdentityPreview([
			[null, null, '1'],
			[null, '1', null],
			['1', null, null]
		])
	}
]

/** 生成括号矩阵预览：左右定界符包裹 2×2 虚线空框网格，仅用于工具栏弹窗 */
export const matrixBracketPreview = (left: string, right: string) =>
	`<span class="bracket-preview"><span class="bracket-preview__delim">${left}</span>${matrixPreview(2, 2)}<span class="bracket-preview__delim">${right}</span></span>`

/** 「括号矩阵」板块 4 张卡：四种 \left...\right 定界符包裹 2×2 空矩阵 */
export const matrixBracketFormats: MatrixBracketFormat[] = [
	{
		id: 'parenMatrix',
		latex: '\\left(\\begin{matrix}&\\\\&\\end{matrix}\\right)',
		preview: matrixBracketPreview('(', ')')
	},
	{
		id: 'bracketMatrix',
		latex: '\\left[\\begin{matrix}&\\\\&\\end{matrix}\\right]',
		preview: matrixBracketPreview('[', ']')
	},
	{
		id: 'braceMatrix',
		latex: '\\left\\{\\begin{matrix}&\\\\&\\end{matrix}\\right\\}',
		preview: matrixBracketPreview('{', '}')
	},
	{
		id: 'parallelMatrix',
		latex: '\\left\\|\\begin{matrix}&\\\\&\\end{matrix}\\right\\|',
		preview: matrixBracketPreview('‖', '‖')
	}
]

/** 生成稀疏矩阵预览：定界符包裹 3×3 网格（四角空框，上下 ⋯、左右 ⋮、中心 ⋱），仅用于工具栏弹窗 */
export const matrixSparsePreview = (left: string, right: string) => {
	const cells = [
		'<span class="matrix-preview__box"></span>',
		'<span class="dots-preview">⋯</span>',
		'<span class="matrix-preview__box"></span>',
		'<span class="dots-preview">⋮</span>',
		'<span class="dots-preview">⋱</span>',
		'<span class="dots-preview">⋮</span>',
		'<span class="matrix-preview__box"></span>',
		'<span class="dots-preview">⋯</span>',
		'<span class="matrix-preview__box"></span>'
	].join('')
	return `<span class="bracket-preview"><span class="bracket-preview__delim">${left}</span><span class="matrix-preview"><span class="matrix-preview__grid" style="grid-template-columns: repeat(3, minmax(1.1em, auto)); grid-template-rows: repeat(3, minmax(1.2em, auto))">${cells}</span></span><span class="bracket-preview__delim">${right}</span></span>`
}

/** 稀疏矩阵矩阵体：四角空格，上下 ⋯、左右 ⋮、中心 ⋱ */
const sparseMatrixBody = '&\\cdots&\\\\\\vdots&\\ddots&\\vdots\\\\&\\cdots&'

/** 「稀疏矩阵」板块 2 张卡：圆 / 方定界符包裹带省略号的 3×3 空矩阵 */
export const matrixSparseFormats: MatrixSparseFormat[] = [
	{
		id: 'parenSparse',
		latex: `\\left(\\begin{matrix}${sparseMatrixBody}\\end{matrix}\\right)`,
		preview: matrixSparsePreview('(', ')')
	},
	{
		id: 'bracketSparse',
		latex: `\\left[\\begin{matrix}${sparseMatrixBody}\\end{matrix}\\right]`,
		preview: matrixSparsePreview('[', ']')
	}
]
