import { i18n } from 'he-math-editor'
import zhCN from './locales/zh-CN'
import enUS from './locales/en-US'

/** 把官网专属文案（导航、首页、文档、示例）合并进库的 i18n 实例 */
export const installWebsiteMessages = () => {
	i18n.global.mergeLocaleMessage('zh-CN', zhCN)
	i18n.global.mergeLocaleMessage('en-US', enUS)
}

export { i18n, setLocale, getLocale, toggleLocale } from 'he-math-editor'
