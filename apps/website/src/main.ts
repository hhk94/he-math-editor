import { createApp } from 'vue'
// 按 npm 流程引入：registry 安装的 he-math-editor，full 入口内置 MathJax（离线可用）
import HeMathEditor from 'he-math-editor/full'
import 'he-math-editor/style.css'
import App from './App.vue'
import { installWebsiteMessages } from './i18n'
import { router } from './router'
import './styles/website.scss'

// 官网文案合并进库 i18n 后，整体安装库：自动注册 i18n 与全部组件
installWebsiteMessages()
createApp(App).use(HeMathEditor).use(router).mount('#app')
