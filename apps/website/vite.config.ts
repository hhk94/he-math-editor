import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

/**
 * 官网构建配置：
 * - `he-math-editor` 按 npm 流程引入（registry 安装的 dist-lib 产物），
 *   这里刻意不设置任何 alias —— 与 apps/demo 的源码直连方式区分开。
 * - MathJax 由 `he-math-editor/full` 入口内置，无需额外的 public 目录。
 */
export default defineConfig({
	plugins: [
		vue({
			template: {
				compilerOptions: {
					// MathLive 的 <math-field> 是浏览器原生 Web Component，交给原生处理
					isCustomElement: (tag) => tag.startsWith('math-')
				}
			}
		})
	],
	resolve: {
		alias: {
			'@': resolve(__dirname, './src')
		}
	},
	server: {
		host: '0.0.0.0',
		port: 3200,
		open: false
	}
})
