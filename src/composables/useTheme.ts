import { computed, readonly, ref } from 'vue'

/** 全站只有深色主题，这两个类型仅为兼容旧引用保留 */
export type ThemePreference = 'dark'
export type ResolvedTheme = 'dark'

const DARK_THEME_COLOR = '#05070c'

const preference = ref<ThemePreference>('dark')
const resolved = ref<ResolvedTheme>('dark')

let initialized = false

function applyDark(): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.theme = 'dark'
  root.style.colorScheme = 'dark'
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', DARK_THEME_COLOR)
}

/** 兼容旧调用：主题已锁定为深色，只做幂等的 DOM 加固。 */
function initTheme(): void {
  if (initialized) return
  initialized = true
  applyDark()
  // 旧版本可能把 light/system 写进过 localStorage，清掉避免残留
  try {
    localStorage.removeItem('deploygo-theme')
  } catch {
    /* 隐私模式下 localStorage 不可用，忽略 */
  }
}

export function useTheme() {
  initTheme()

  return {
    preference: readonly(preference),
    resolved: readonly(resolved),
    isDark: computed(() => true),
    isSystem: computed(() => false),
    setPreference: (_value?: ThemePreference): void => applyDark(),
  }
}
