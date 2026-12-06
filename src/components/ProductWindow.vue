<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

/**
 * 首页首屏右侧的「产品界面示意」。
 *
 * 这是全站唯一保留动画的地方：首屏停留时间最长，静态画面撑不住注意力。
 *
 * 动画模型：
 * - 三步发布（同步静态资源 → 替换 index.html → 替换 version.json）由定时器推进
 * - 当前步驱动：步骤高亮、进度条宽度、终端日志逐行出现
 * - 播完后停留一会儿展示「发布完成」，再整体重置循环
 *
 * 降级：
 * - document.hidden 时暂停，恢复可见后继续
 * - prefers-reduced-motion: reduce 时停在「三步全部完成」的静态帧
 * - 浏览器 API 只在 onMounted 之后访问，vite-ssg 预渲染阶段安全
 */

interface LogLine {
  time: string
  text: string
  tone: 'dim' | 'normal' | 'ok' | 'accent'
}

interface ReleaseStep {
  name: string
  meta: string
}

/** 单步时长 */
const STEP_MS = 1800
/** 全部完成后的停留时间，留出「发布完成」日志的阅读时间 */
const HOLD_MS = 1400

const releaseSteps: ReleaseStep[] = [
  { name: '同步静态资源', meta: '218 个文件 · 42.6 MB' },
  { name: '替换 index.html', meta: '原子切换' },
  { name: '替换 version.json', meta: '写入中' },
]

/** 日志按「在第几步之后出现」分组 */
const LOG_PHASES: LogLine[][] = [
  [
    { time: '12:04:11', text: '连接服务器 root@47.100.*.34:22', tone: 'dim' },
    { time: '12:04:12', text: '准备发布 release-20261028-120410', tone: 'dim' },
  ],
  [
    { time: '12:04:13', text: '上传 218 个文件（42.6 MB）', tone: 'normal' },
    { time: '12:04:18', text: '静态资源同步完成', tone: 'ok' },
  ],
  [
    { time: '12:04:19', text: '切换 live → releases/20261028-120410', tone: 'accent' },
    { time: '12:04:20', text: '写入 version.json {"version":"1.1.3"}', tone: 'normal' },
  ],
  [{ time: '12:04:20', text: '发布完成，耗时 9.4s', tone: 'ok' }],
]

const history = [
  { tag: 'v1.1.3', time: '12:04', size: '42.6 MB', current: true },
  { tag: 'v1.1.2', time: '09:12', size: '42.5 MB', current: false },
  { tag: 'v1.1.1', time: '昨天', size: '42.1 MB', current: false },
]

const STEP_COUNT = releaseSteps.length

/** -1 = 尚未开始；0..2 = 进行中的步骤；3 = 三步全部完成 */
const step = ref(0)
const reducedMotion = ref(false)
let timer: ReturnType<typeof setTimeout> | null = null
let disposed = false

const allLogs = LOG_PHASES.reduce<LogLine[]>((acc, group) => acc.concat(group), [])

function logCountFor(currentStep: number): number {
  if (currentStep < 0) return LOG_PHASES[0]?.length ?? 0
  return LOG_PHASES.slice(0, currentStep + 1).reduce((sum, group) => sum + group.length, 0)
}

/** 减少动效时直接展示完成态 */
const activeStep = computed(() =>
  reducedMotion.value ? STEP_COUNT - 1 : Math.min(step.value, STEP_COUNT - 1),
)

const isComplete = computed(() => reducedMotion.value || step.value >= STEP_COUNT)

/** 进度条：三步 + 完成帧共 4 段 */
const progressPct = computed(() => {
  if (isComplete.value) return 100
  if (step.value < 0) return 0
  return ((step.value + 1) / (STEP_COUNT + 1)) * 100
})

const visibleLogList = computed(() =>
  reducedMotion.value ? allLogs : allLogs.slice(0, logCountFor(step.value)),
)

const cursorTime = computed(() => {
  const list = visibleLogList.value
  return list.length > 0 ? (list[list.length - 1]?.time ?? '12:04:20') : '12:04:11'
})

function stepState(index: number): 'done' | 'active' | 'pending' {
  if (isComplete.value) return 'done'
  if (index < activeStep.value) return 'done'
  if (index === activeStep.value) return 'active'
  return 'pending'
}

function clearTimer(): void {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

/** 逐帧自排程：每帧时长不同，暂停恢复时不会补发积压的帧 */
function schedule(): void {
  clearTimer()
  if (disposed || reducedMotion.value || document.hidden) return

  const atEnd = step.value >= STEP_COUNT
  const delay = atEnd ? HOLD_MS : STEP_MS
  timer = setTimeout(() => {
    if (step.value >= STEP_COUNT) {
      step.value = -1
      // 重置后立刻开始第一步，避免出现空帧
      timer = setTimeout(() => {
        step.value = 0
        schedule()
      }, 300)
      return
    }
    step.value += 1
    schedule()
  }, delay)
}

function onVisibilityChange(): void {
  if (document.hidden) clearTimer()
  else schedule()
}

onMounted(() => {
  const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mq?.matches ?? false

  if (reducedMotion.value) return

  document.addEventListener('visibilitychange', onVisibilityChange)
  schedule()

  // 用户中途切换「减少动效」时同步停掉
  mq?.addEventListener?.('change', (event) => {
    reducedMotion.value = event.matches
    if (event.matches) clearTimer()
    else schedule()
  })
})

onBeforeUnmount(() => {
  disposed = true
  clearTimer()
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>

<template>
  <div
    class="product-window"
    role="img"
    aria-label="deploygo 桌面端发布界面示意：左侧服务器与项目列表，右侧展示三步发布进度（同步静态资源、替换 index.html、替换 version.json）、终端发布日志和版本历史与回滚"
  >
    <div class="product-window__bar" aria-hidden="true">
      <span class="product-window__lights">
        <i class="light light--red" />
        <i class="light light--yellow" />
        <i class="light light--green" />
      </span>
      <span class="product-window__title mono">deploygo</span>
      <span class="product-window__env mono">production</span>
    </div>

    <div class="product-window__body">
      <aside class="sidebar" aria-hidden="true">
        <div class="sidebar__section">
          <p class="sidebar__label">服务器</p>
          <div class="sidebar__item is-selected">
            <span class="sidebar__dot sidebar__dot--online" />
            <span class="sidebar__text">prod-shanghai</span>
          </div>
          <div class="sidebar__item">
            <span class="sidebar__dot sidebar__dot--idle" />
            <span class="sidebar__text">staging</span>
          </div>
        </div>

        <div class="sidebar__section">
          <p class="sidebar__label">项目</p>
          <div class="sidebar__item is-active">
            <AppIcon name="cube" :size="13" />
            <span class="sidebar__text">deploygo-web</span>
          </div>
          <div class="sidebar__item">
            <AppIcon name="cube" :size="13" />
            <span class="sidebar__text">admin-console</span>
          </div>
          <div class="sidebar__item">
            <AppIcon name="cube" :size="13" />
            <span class="sidebar__text">campaign-page</span>
          </div>
        </div>

        <div class="sidebar__footer">
          <span class="sidebar__state">已连接</span>
          <span class="sidebar__ssh mono">SSH · 22</span>
        </div>
      </aside>

      <div class="workspace">
        <header class="workspace__head">
          <div class="workspace__title">
            <p class="workspace__eyebrow mono">项目</p>
            <p class="workspace__name">deploygo-web</p>
          </div>
          <div class="workspace__actions">
            <span class="workspace__path mono">/mnt/data/app/dist</span>
            <span class="mock-button">
              <AppIcon name="upload-cloud" :size="12" />
              一键部署
            </span>
          </div>
        </header>

        <section class="release">
          <div class="release__head">
            <span class="release__label">本次发布</span>
            <span class="release__pct mono" :class="{ 'is-done': isComplete }">
              {{ Math.round(progressPct) }}%
            </span>
          </div>
          <div class="release__bar" aria-hidden="true">
            <span class="release__bar-fill" :style="{ width: `${progressPct}%` }" />
          </div>
          <ul class="release__steps">
            <li
              v-for="(item, index) in releaseSteps"
              :key="item.name"
              class="release__step"
              :class="`is-${stepState(index)}`"
            >
              <span class="release__icon">
                <AppIcon
                  v-if="stepState(index) === 'done'"
                  name="check"
                  :size="10"
                  :stroke-width="2.4"
                />
                <span v-else-if="stepState(index) === 'active'" class="release__spinner" />
                <span v-else class="release__dot" />
              </span>
              <span class="release__name">{{ item.name }}</span>
              <span class="release__meta mono">{{
                stepState(index) === 'pending' ? '等待' : item.meta
              }}</span>
            </li>
          </ul>
        </section>

        <section class="terminal" aria-hidden="true">
          <div class="terminal__bar">
            <span class="terminal__label mono">发布日志</span>
            <span class="terminal__meta mono">release-20261028-120410</span>
          </div>
          <ul class="terminal__lines mono">
            <li
              v-for="(line, index) in visibleLogList"
              :key="`${line.time}-${index}`"
              class="terminal__line"
            >
              <span class="terminal__time">{{ line.time }}</span>
              <span class="terminal__text" :class="`terminal__text--${line.tone}`">{{ line.text }}</span>
            </li>
            <li class="terminal__line terminal__line--cursor">
              <span class="terminal__time">{{ cursorTime }}</span>
              <span class="terminal__caret" />
            </li>
          </ul>
        </section>

        <section class="history" aria-hidden="true">
          <div class="history__head">
            <span class="history__label">版本历史</span>
            <span class="history__meta mono">保留 5 个版本</span>
          </div>
          <ul class="history__list">
            <li v-for="row in history" :key="row.tag" class="history__row">
              <span class="history__tag mono">{{ row.tag }}</span>
              <span v-if="row.current" class="history__current">当前</span>
              <span v-else class="history__rollback">回滚</span>
              <span class="history__stamp mono">{{ row.time }} · {{ row.size }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-window {
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-code);
  font-size: 12px;
}

.product-window__bar {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 14px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-inset);
}

.product-window__lights {
  display: inline-flex;
  gap: 6px;
}

.light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: block;
  opacity: 0.5;
}

.light--red {
  background: #f87171;
}

.light--yellow {
  background: #e5c07b;
}

.light--green {
  background: #6ee7a0;
}

.product-window__title {
  color: var(--text-muted);
  font-size: 10.5px;
}

.product-window__env {
  margin-left: auto;
  padding: 2px 7px;
  border: 1px solid var(--border-subtle);
  border-radius: 4px;
  color: var(--text-muted);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.product-window__body {
  display: grid;
  grid-template-columns: 138px minmax(0, 1fr);
  min-height: 420px;
}

/* —— 侧栏 —— */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 16px 12px;
  border-right: 1px solid var(--border-subtle);
}

.sidebar__section {
  display: grid;
  gap: 2px;
}

.sidebar__label {
  margin: 0 0 6px 6px;
  color: var(--text-decorative);
  font-family: var(--font-code);
  font-size: 8.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 6px;
  border-radius: 4px;
  color: var(--text-secondary);
  font-size: 10.5px;
  line-height: 1.3;
}

.sidebar__item.is-selected,
.sidebar__item.is-active {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.sidebar__text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sidebar__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex: none;
}

.sidebar__dot--online {
  background: var(--accent-green);
}

.sidebar__dot--idle {
  background: var(--text-decorative);
}

.sidebar__footer {
  display: grid;
  gap: 6px;
  margin-top: auto;
  padding: 12px 6px 2px;
  border-top: 1px solid var(--border-subtle);
}

.sidebar__state {
  color: var(--text-secondary);
  font-size: 10px;
}

.sidebar__ssh {
  color: var(--text-decorative);
  font-size: 9px;
}

/* —— 工作区 —— */
.workspace {
  display: grid;
  gap: 12px;
  padding: 14px;
  align-content: start;
  min-width: 0;
}

.workspace__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.workspace__eyebrow {
  margin: 0 0 2px;
  color: var(--text-decorative);
  font-size: 8.5px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.workspace__name {
  color: var(--text-primary);
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.2;
}

.workspace__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.workspace__path {
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text-decorative);
  font-size: 9px;
}

.mock-button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 4px;
  background: var(--text-primary);
  color: var(--bg-primary);
  font-size: 10px;
  font-weight: 600;
  white-space: nowrap;
}

/* —— 发布进度 —— */
.release {
  padding: 12px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
}

.release__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.release__label {
  color: var(--text-secondary);
  font-size: 10px;
  font-weight: 600;
}

.release__pct {
  color: var(--text-muted);
  font-size: 9.5px;
}

.release__bar {
  height: 2px;
  background: var(--border-subtle);
  overflow: hidden;
}

.release__bar-fill {
  display: block;
  height: 100%;
  background: var(--text-secondary);
  transition: width 0.6s var(--ease);
}

.release__pct.is-done {
  color: var(--accent-green);
}

.release__steps {
  display: grid;
  gap: 7px;
  margin-top: 12px;
}

.release__step {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: var(--text-muted);
}

.release__step.is-done {
  color: var(--text-secondary);
}

.release__step.is-active {
  color: var(--text-primary);
}

.release__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 1px solid var(--border);
}

.release__step.is-done .release__icon {
  border-color: var(--accent-green-line);
  color: var(--accent-green);
}

.release__step.is-active .release__icon {
  border-color: var(--text-secondary);
}

/* 进行中：转圈弧 */
.release__spinner {
  width: 8px;
  height: 8px;
  border: 1.5px solid var(--border-strong);
  border-top-color: var(--text-primary);
  border-radius: 50%;
  animation: pw-spin 0.9s linear infinite;
}

@keyframes pw-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 已完成步骤的图标轻微点亮 */
.release__step.is-done .release__icon svg {
  display: block;
}

.release__dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-decorative);
}

.release__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.release__meta {
  font-size: 9px;
  color: var(--text-muted);
}

/* —— 终端 —— */
.terminal {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.terminal__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-inset);
}

.terminal__label {
  color: var(--text-muted);
  font-size: 9px;
  letter-spacing: 0.06em;
}

.terminal__meta {
  color: var(--text-decorative);
  font-size: 8.5px;
}

.terminal__lines {
  display: grid;
  gap: 3px;
  /* 固定高度：日志逐行出现时不抖动整页布局 */
  min-height: 116px;
  padding: 10px;
}

.terminal__line {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 8px;
  font-size: 9.5px;
  line-height: 1.5;
  animation: pw-line-in 0.32s var(--ease) both;
}

@keyframes pw-line-in {
  from {
    opacity: 0;
    transform: translateY(3px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.terminal__time {
  color: var(--text-decorative);
}

.terminal__text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.terminal__text--dim {
  color: var(--text-muted);
}

.terminal__text--normal {
  color: var(--text-secondary);
}

.terminal__text--ok {
  color: var(--accent-green);
}

/* 光标行：不参与逐行入场，始终在末尾闪烁 */
.terminal__line--cursor {
  grid-template-columns: 58px 6px;
  animation: none;
}

.terminal__caret {
  width: 5px;
  height: 10px;
  margin-top: 1px;
  background: var(--text-secondary);
  animation: pw-caret 1.1s steps(2, start) infinite;
}

@keyframes pw-caret {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

.terminal__text--accent {
  color: var(--text-primary);
}

/* —— 版本历史 —— */
.history {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  padding: 10px 12px 8px;
}

.history__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--border-subtle);
}

.history__label {
  color: var(--text-secondary);
  font-size: 10px;
  font-weight: 600;
}

.history__meta {
  color: var(--text-decorative);
  font-size: 8.5px;
}

.history__list {
  display: grid;
}

.history__row {
  display: grid;
  grid-template-columns: 54px auto 1fr;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid var(--border-subtle);
}

.history__row:last-child {
  border-bottom: 0;
}

.history__tag {
  color: var(--text-primary);
  font-size: 9.5px;
}

.history__stamp {
  justify-self: end;
  color: var(--text-decorative);
  font-size: 8.5px;
}

.history__current {
  color: var(--accent-green);
  font-size: 8.5px;
}

.history__rollback {
  color: var(--text-muted);
  font-size: 8.5px;
}

@media (max-width: 640px) {
  .product-window__body {
    grid-template-columns: 110px minmax(0, 1fr);
    min-height: 0;
  }

  .workspace__path,
  .terminal__meta,
  .history__stamp {
    display: none;
  }
}

@media (max-width: 520px) {
  .product-window__body {
    grid-template-columns: minmax(0, 1fr);
  }

  .sidebar {
    display: none;
  }

  .workspace__head {
    flex-wrap: wrap;
    gap: 8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .release__spinner,
  .terminal__caret {
    animation: none;
  }

  .terminal__caret {
    opacity: 1;
  }

  .terminal__line {
    animation: none;
  }

  .release__bar-fill {
    transition: none;
  }
}
</style>
