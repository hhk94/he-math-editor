import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import DocsPage from '@/pages/DocsPage.vue'
import ExamplesPage from '@/pages/ExamplesPage.vue'

/**
 * 官网使用 hash 路由：纯静态托管（GitHub Pages / 对象存储等）无需服务器 rewrite 规则。
 */
export const router = createRouter({
	history: createWebHashHistory(),
	routes: [
		{ path: '/', name: 'home', component: HomePage },
		{ path: '/docs', name: 'docs', component: DocsPage },
		{ path: '/examples', name: 'examples', component: ExamplesPage },
		{ path: '/:pathMatch(.*)*', redirect: '/' }
	],
	scrollBehavior(to) {
		// 带锚点时滚动到对应小节（文档页侧边目录）
		if (to.hash) return { el: to.hash, top: 76 }
		return { top: 0 }
	}
})
