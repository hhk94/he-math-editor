import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { nextTick } from 'vue'
import HeFormulaEditor from '../HeFormulaEditor.vue'
import { i18n } from '../../i18n'

/**
 * 矩阵（\begin{matrix} 行列用 & 与 \\ 分隔）的单元测试
 * 覆盖：8 张空矩阵卡弹层 / 插入与序列化 / LaTeX 解析与往返 / 跨格导航 / 删除
 */

// ============ 挂载与操作辅助 ============

const mountEditor = (modelValue = '') =>
	mount(HeFormulaEditor, {
		props: { modelValue },
		global: {
			plugins: [i18n],
			stubs: { HeMathPreview: true }
		},
		attachTo: document.body
	})

/** 最后一次 update:modelValue（可编辑区序列化后的 LaTeX） */
const lastEmitted = (wrapper: VueWrapper<any>): string => {
	const events = wrapper.emitted('update:modelValue')
	return events?.length ? (events[events.length - 1]![0] as string) : ''
}

/** 打开矩阵弹层 */
const openMatrix = async (wrapper: VueWrapper<any>) => {
	await wrapper.find('button[title="矩阵"]').trigger('click')
}

/** 点击矩阵弹层里的第 n 张卡 */
const pickCard = async (wrapper: VueWrapper<any>, index: number) => {
	const cards = wrapper.find('[role="dialog"]').findAll('.he-tool-card')
	await cards[index]!.trigger('click')
}

/** selection 起点对应的元素（文本节点则取父元素） */
const rangeAnchor = (range: Range): HTMLElement | null =>
	range.startContainer.nodeType === Node.TEXT_NODE
		? range.startContainer.parentElement
		: (range.startContainer as HTMLElement)

/** 当前光标所在的 contenteditable 槽位 */
const currentSlot = (): HTMLElement | null => {
	const selection = window.getSelection()
	if (!selection?.rangeCount) return null
	return (rangeAnchor(selection.getRangeAt(0))?.closest('[contenteditable]') as HTMLElement) ?? null
}

/** 当前光标（selection 起点）是否落在指定区域 */
const selectionIn = (selector: string): boolean => {
	const selection = window.getSelection()
	if (!selection?.rangeCount) return false
	return rangeAnchor(selection.getRangeAt(0))?.closest(selector) != null
}

/** 把光标放到槽位内指定字符偏移处 */
const placeCaret = (slot: HTMLElement, offset: number) => {
	const range = document.createRange()
	const textNode = slot.firstChild
	if (textNode && textNode.nodeType === Node.TEXT_NODE) range.setStart(textNode, offset)
	else range.setStart(slot, 0)
	range.collapse(true)
	const selection = window.getSelection()
	selection?.removeAllRanges()
	selection?.addRange(range)
}

/** 在当前光标槽位上派发键盘事件（冒泡到可编辑区根节点） */
const pressKey = (key: string) => {
	const target = currentSlot() ?? document.body
	target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))
}

/** 派发 input 事件，触发可编辑区同步序列化 */
const resyncFromDom = async (wrapper: VueWrapper<any>) => {
	;(wrapper.find('.he-formula-editable').element as HTMLElement).dispatchEvent(new Event('input'))
	await nextTick()
}

/** 取第 n 个单元格里的文本槽 */
const cellSlot = (wrapper: VueWrapper<any>, index: number): HTMLElement =>
	wrapper.findAll('.me-matrix__cell')[index]!.find('.me-text-slot').element as HTMLElement

let wrapper: VueWrapper<any> | null = null

beforeEach(() => {
	document.body.innerHTML = ''
	window.getSelection()?.removeAllRanges()
})

afterEach(() => {
	wrapper?.unmount()
	wrapper = null
})

// ============ 弹层 ============

describe('矩阵弹层', () => {
	it('点击工具栏按钮打开弹层，标题为矩阵，「空矩阵」「点」「单位矩阵」「括号矩阵」「稀疏矩阵」五个板块共 22 张卡', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)

		const dialog = wrapper.find('[role="dialog"]')
		expect(dialog.exists()).toBe(true)
		expect(dialog.attributes('aria-label')).toBe('矩阵')
		expect(dialog.findAll('.he-tool-popover__section').map((el) => el.text())).toEqual([
			'空矩阵',
			'点',
			'单位矩阵',
			'括号矩阵',
			'稀疏矩阵'
		])
		expect(dialog.findAll('.he-tool-card')).toHaveLength(22)
	})

	it('空矩阵 8 卡按 1×2 到 3×3 排列，预览框总数与行列数一致；「点」板块 4 卡为省略号字形；「单位矩阵」板块 4 卡预填数字；「括号矩阵」板块 4 卡定界符包 2×2；「稀疏矩阵」板块 2 卡定界符包省略号网格', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)

		const cards = wrapper.find('[role="dialog"]').findAll('.he-tool-card')
		expect(cards.slice(0, 8).map((card) => card.attributes('title'))).toEqual([
			'1×2 矩阵',
			'2×1 矩阵',
			'1×3 矩阵',
			'3×1 矩阵',
			'2×2 矩阵',
			'2×3 矩阵',
			'3×2 矩阵',
			'3×3 矩阵'
		])
		const boxes = wrapper.findAll('.matrix-preview__box')
		expect(boxes).toHaveLength(2 + 2 + 3 + 3 + 4 + 6 + 6 + 9 + 4 * 4 + 2 * 4)
		expect(cards.slice(8, 12).map((card) => card.attributes('title'))).toEqual([
			'中置省略号',
			'基线省略号',
			'竖直省略号',
			'对角省略号'
		])
		const glyphs = wrapper.findAll('.dots-preview').map((el) => el.text())
		expect(glyphs).toEqual([
			'⋯', '…', '⋮', '⋱',
			'⋯', '⋮', '⋱', '⋮', '⋯',
			'⋯', '⋮', '⋱', '⋮', '⋯'
		])
		expect(cards.slice(12, 16).map((card) => card.attributes('title'))).toEqual([
			'2×2 单位矩阵',
			'2×2 对角矩阵',
			'3×3 单位矩阵',
			'3×3 反对角矩阵'
		])
		const cells = wrapper.findAll('.matrix-preview__cell').map((el) => el.text())
		expect(cells).toEqual([
			'1', '0', '0', '1',
			'1', '', '', '1',
			'1', '0', '0', '0', '1', '0', '0', '0', '1',
			'', '', '1', '', '1', '', '1', '', ''
		])
		expect(cards.slice(16, 20).map((card) => card.attributes('title'))).toEqual([
			'圆括号矩阵',
			'方括号矩阵',
			'花括号矩阵',
			'双竖线矩阵'
		])
		const delims = wrapper.findAll('.bracket-preview__delim').map((el) => el.text())
		expect(delims).toEqual(['(', ')', '[', ']', '{', '}', '‖', '‖', '(', ')', '[', ']'])
		expect(cards.slice(20).map((card) => card.attributes('title'))).toEqual([
			'圆括号稀疏矩阵',
			'方括号稀疏矩阵'
		])
	})
})

// ============ 插入与序列化 ============

describe('矩阵插入与序列化', () => {
	it('2×2 卡片插入四格矩阵并聚焦左上角单元格', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, 4)

		const matrix = wrapper.find('.me-matrix')
		expect(matrix.exists()).toBe(true)
		expect(matrix.findAll('.me-matrix__cell')).toHaveLength(4)
		expect(selectionIn('.me-matrix__cell')).toBe(true)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}&\\\\&\\end{matrix}')
	})

	it.each([
		[0, 1, 2],
		[1, 2, 1],
		[2, 1, 3],
		[3, 3, 1],
		[5, 2, 3],
		[6, 3, 2],
		[7, 3, 3]
	])('第 %i 张卡插入 %i 行 %i 列矩阵', async (index, rows, cols) => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, index)

		const cells = wrapper.findAll('.me-matrix__cell')
		expect(cells).toHaveLength(rows * cols)
		const rowSet = new Set(cells.map((cell) => (cell.element as HTMLElement).dataset.row))
		expect(rowSet.size).toBe(rows)
	})
})

// ============ 解析与往返 ============

describe('矩阵解析与往返', () => {
	it('标准矩阵解析为四个单元格并原样序列化', async () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		const cells = wrapper.findAll('.me-matrix__cell')
		expect(cells).toHaveLength(4)
		expect(cells.map((cell) => cell.text())).toEqual(['a', 'b', 'c', 'd'])
		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
	})

	it('参差矩阵的短行照原样还原', async () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c\\end{matrix}')
		expect(wrapper.findAll('.me-matrix__cell')).toHaveLength(3)
		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}a&b\\\\c\\end{matrix}')
	})

	it('配对括号内的矩阵照常解析并往返', async () => {
		wrapper = mountEditor('\\left(\\begin{matrix}n\\\\k\\end{matrix}\\right)')
		expect(wrapper.find('.me-bracket').exists()).toBe(true)
		expect(wrapper.findAll('.me-matrix__cell')).toHaveLength(2)
		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('\\left(\\begin{matrix}n\\\\k\\end{matrix}\\right)')
	})

	it('单元格内的复杂结构（上下标与分式）照常解析', async () => {
		wrapper = mountEditor('\\begin{matrix}a^{2}&\\frac{1}{2}\\\\c&d\\end{matrix}')
		expect(wrapper.find('.me-script').exists()).toBe(true)
		expect(wrapper.find('.me-frac').exists()).toBe(true)
		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}a^{2}&\\frac{1}{2}\\\\c&d\\end{matrix}')
	})

	it('嵌套环境里的 & 不参与外层切格', async () => {
		const latex = '\\begin{matrix}\\begin{matrix}a&b\\end{matrix}&c\\end{matrix}'
		wrapper = mountEditor(latex)
		expect(wrapper.findAll('.me-matrix')).toHaveLength(2)
		const outer = wrapper.find('.me-matrix')
		expect(outer.findAll(':scope > .me-matrix__grid > .me-matrix__cell')).toHaveLength(2)
		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe(latex)
	})
})

// ============ 跨格导航 ============

describe('矩阵跨格导航', () => {
	it('← 在非首格开头跳到上一格末尾，首格开头跳出矩阵', () => {
		wrapper = mountEditor('x\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		const cells = wrapper.findAll('.me-matrix__cell')

		placeCaret(cellSlot(wrapper, 2), 0)
		pressKey('ArrowLeft')
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[1]!.element)

		placeCaret(cellSlot(wrapper, 0), 0)
		pressKey('ArrowLeft')
		expect(currentSlot()?.closest('.me-matrix')).toBeNull()
	})

	it('→ 在格尾跳到下一格开头', () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		const cells = wrapper.findAll('.me-matrix__cell')

		placeCaret(cellSlot(wrapper, 0), 1)
		pressKey('ArrowRight')
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[1]!.element)

		placeCaret(cellSlot(wrapper, 1), 1)
		pressKey('ArrowRight')
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[2]!.element)
	})

	it('↑ ↓ 在行间按同列移动', () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		const cells = wrapper.findAll('.me-matrix__cell')

		placeCaret(cellSlot(wrapper, 0), 1)
		pressKey('ArrowDown')
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[2]!.element)

		pressKey('ArrowUp')
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[0]!.element)
	})

	it('↑ 在首行跳出矩阵', () => {
		wrapper = mountEditor('x\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		placeCaret(cellSlot(wrapper, 0), 0)
		pressKey('ArrowUp')
		expect(currentSlot()?.closest('.me-matrix')).toBeNull()
	})

	it('↓ 在末行跳出矩阵', () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}y')
		placeCaret(cellSlot(wrapper, 2), 1)
		pressKey('ArrowDown')
		expect(currentSlot()?.closest('.me-matrix')).toBeNull()
	})
})

// ============ 删除 ============

describe('矩阵删除', () => {
	it('非首格开头退格跳到上一格末尾，矩阵保留', () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		const cells = wrapper.findAll('.me-matrix__cell')
		placeCaret(cellSlot(wrapper, 2), 0)

		pressKey('Backspace')
		expect(wrapper.findAll('.me-matrix')).toHaveLength(1)
		expect(currentSlot()?.closest('.me-matrix__cell')).toBe(cells[1]!.element)
	})

	it('首格开头退格整块删除矩阵', () => {
		wrapper = mountEditor('\\begin{matrix}a&b\\\\c&d\\end{matrix}')
		placeCaret(cellSlot(wrapper, 0), 0)

		pressKey('Backspace')
		expect(wrapper.findAll('.me-matrix')).toHaveLength(0)
	})
})

// ============ 点（省略号） ============

describe('矩阵弹层的「点」板块', () => {
	it('点击中置省略号卡插入点号节点，序列化为 \\cdots', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, 8)

		const dots = wrapper.find('.me-dots')
		expect(dots.exists()).toBe(true)
		expect(dots.text()).toBe('⋯')
		expect((dots.element as HTMLElement).dataset.glyph).toBe('⋯')
		expect(lastEmitted(wrapper)).toBe('\\cdots')
	})

	it('四种省略号命令解析为点号节点并原样往返', async () => {
		wrapper = mountEditor('')
		for (const latex of ['\\cdots', '\\ldots', '\\vdots', '\\ddots']) {
			await wrapper.setProps({ modelValue: latex })
			await nextTick()

			const dots = wrapper.find('.me-dots')
			expect(dots.exists(), latex).toBe(true)
			expect(dots.text(), latex).not.toBe('')

			await resyncFromDom(wrapper)
			expect(lastEmitted(wrapper)).toBe(latex)
		}
	})

	it('四种点号字形与命令一一对应', async () => {
		const cases: [string, string][] = [
			['\\cdots', '⋯'],
			['\\ldots', '…'],
			['\\vdots', '⋮'],
			['\\ddots', '⋱']
		]
		wrapper = mountEditor('')
		for (const [latex, glyph] of cases) {
			await wrapper.setProps({ modelValue: latex })
			await nextTick()

			const dots = wrapper.find('.me-dots')
			expect((dots.element as HTMLElement).dataset.glyph, latex).toBe(glyph)
			expect(dots.text(), latex).toBe(glyph)
		}
	})

	it('\\ddots 不会被导数命令 \\ddot 误判，往返保持 \\ddots', async () => {
		wrapper = mountEditor('a\\ddots b')
		await nextTick()

		expect(wrapper.find('.me-dots').exists()).toBe(true)
		expect(wrapper.find('.me-deriv').exists()).toBe(false)

		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('a\\ddots b')
	})

	it('混合文本往返：a\\cdots b 结构保持，点号夹在文本之间', async () => {
		wrapper = mountEditor('a\\cdots b')
		await nextTick()

		const editable = wrapper.find('.he-formula-editable')
		expect(editable.text()).toContain('a')
		expect(editable.text()).toContain('b')
		expect(wrapper.findAll('.me-dots')).toHaveLength(1)

		await resyncFromDom(wrapper)
		expect(lastEmitted(wrapper)).toBe('a\\cdots b')
	})

	it('光标在矩阵首格时点对角省略号，插入后源码含 \\ddots', async () => {
		wrapper = mountEditor('\\begin{matrix}&\\\\&\\end{matrix}')
		placeCaret(cellSlot(wrapper, 0), 0)

		await openMatrix(wrapper)
		await pickCard(wrapper, 11)

		const firstCell = wrapper.findAll('.me-matrix__cell')[0]!
		expect(firstCell.find('.me-dots').exists()).toBe(true)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}\\ddots&\\\\&\\end{matrix}')
	})
})

// ============ 弹层的「单位矩阵」板块 ============

describe('矩阵弹层的「单位矩阵」板块', () => {
	it('点击 2×2 单位矩阵卡插入四格矩阵并聚焦左上角，序列化原样', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, 12)

		const cells = wrapper.findAll('.me-matrix__cell')
		expect(cells).toHaveLength(4)
		expect(cells.map((cell) => cell.text())).toEqual(['1', '0', '0', '1'])
		expect(selectionIn('.me-matrix__cell')).toBe(true)
		expect(lastEmitted(wrapper)).toBe('\\begin{matrix}1&0\\\\0&1\\end{matrix}')
	})

	it('三张预填卡插入 3×3 及对角 / 反对角矩阵，空单元格保留分隔符并往返原样', async () => {
		const cases: [number, number, string][] = [
			[13, 3, '\\begin{matrix}1\\\\&1\\end{matrix}'],
			[14, 9, '\\begin{matrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{matrix}'],
			[15, 9, '\\begin{matrix}&&1\\\\&1&\\\\1&&\\end{matrix}']
		]
		for (const [index, cellCount, latex] of cases) {
			wrapper?.unmount()
			wrapper = mountEditor()
			await openMatrix(wrapper)
			await pickCard(wrapper, index)

			expect(wrapper.findAll('.me-matrix__cell'), latex).toHaveLength(cellCount)
			await resyncFromDom(wrapper)
			expect(lastEmitted(wrapper), latex).toBe(latex)
		}
	})

	it('四种单位矩阵 LaTeX 直接解析并原样往返', async () => {
		const latexts = [
			'\\begin{matrix}1&0\\\\0&1\\end{matrix}',
			'\\begin{matrix}1\\\\&1\\end{matrix}',
			'\\begin{matrix}1&0&0\\\\0&1&0\\\\0&0&1\\end{matrix}',
			'\\begin{matrix}&&1\\\\&1&\\\\1&&\\end{matrix}'
		]
		wrapper = mountEditor('')
		for (const latex of latexts) {
			await wrapper.setProps({ modelValue: latex })
			await nextTick()

			expect(wrapper.find('.me-matrix').exists(), latex).toBe(true)
			await resyncFromDom(wrapper)
			expect(lastEmitted(wrapper), latex).toBe(latex)
		}
	})
})

// ============ 弹层的「括号矩阵」板块 ============

describe('矩阵弹层的「括号矩阵」板块', () => {
	it('点击圆括号矩阵卡插入 \left(...) 包裹的 2×2 空矩阵并聚焦内部左上角', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, 16)

		expect(wrapper.find('.me-bracket').exists()).toBe(true)
		expect(wrapper.findAll('.me-matrix__cell')).toHaveLength(4)
		expect(selectionIn('.me-matrix__cell')).toBe(true)
		expect(lastEmitted(wrapper)).toBe('\\left(\\begin{matrix}&\\\\&\\end{matrix}\\right)')
	})

	it('四种定界符卡插入后源码往返原样', async () => {
		const cases: [number, string][] = [
			[16, '\\left(\\begin{matrix}&\\\\&\\end{matrix}\\right)'],
			[17, '\\left[\\begin{matrix}&\\\\&\\end{matrix}\\right]'],
			[18, '\\left\\{\\begin{matrix}&\\\\&\\end{matrix}\\right\\}'],
			[19, '\\left\\|\\begin{matrix}&\\\\&\\end{matrix}\\right\\|']
		]
		for (const [index, latex] of cases) {
			wrapper?.unmount()
			wrapper = mountEditor()
			await openMatrix(wrapper)
			await pickCard(wrapper, index)

			expect(wrapper.find('.me-matrix').exists(), latex).toBe(true)
			await resyncFromDom(wrapper)
			expect(lastEmitted(wrapper), latex).toBe(latex)
		}
	})
})

// ============ 弹层的「稀疏矩阵」板块 ============

describe('矩阵弹层的「稀疏矩阵」板块', () => {
	it('点击圆括号稀疏矩阵卡插入 \\left(...) 包裹的 3×3 省略号矩阵并聚焦左上角', async () => {
		wrapper = mountEditor()
		await openMatrix(wrapper)
		await pickCard(wrapper, 20)

		expect(wrapper.find('.me-bracket').exists()).toBe(true)
		expect(wrapper.findAll('.me-matrix__cell')).toHaveLength(9)
		expect(wrapper.findAll('.me-matrix .me-dots')).toHaveLength(5)
		expect(selectionIn('.me-matrix__cell')).toBe(true)
		expect(lastEmitted(wrapper)).toBe(
			'\\left(\\begin{matrix}&\\cdots&\\\\\\vdots&\\ddots&\\vdots\\\\&\\cdots&\\end{matrix}\\right)'
		)
	})

	it('两种定界符稀疏矩阵卡插入后源码往返原样', async () => {
		const cases: [number, string][] = [
			[20, '\\left(\\begin{matrix}&\\cdots&\\\\\\vdots&\\ddots&\\vdots\\\\&\\cdots&\\end{matrix}\\right)'],
			[21, '\\left[\\begin{matrix}&\\cdots&\\\\\\vdots&\\ddots&\\vdots\\\\&\\cdots&\\end{matrix}\\right]']
		]
		for (const [index, latex] of cases) {
			wrapper?.unmount()
			wrapper = mountEditor()
			await openMatrix(wrapper)
			await pickCard(wrapper, index)

			expect(wrapper.find('.me-matrix').exists(), latex).toBe(true)
			await resyncFromDom(wrapper)
			expect(lastEmitted(wrapper), latex).toBe(latex)
		}
	})
})
