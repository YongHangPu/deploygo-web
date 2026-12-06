<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

/**
 * 发布流程示意。
 *
 * 极简黑风格：不做循环动画，只用静态状态展示「三步顺序 + 进行到哪一步」，
 * 视觉上强调结构而非动效。
 */

const STEPS = [
  { index: '01', name: '同步静态资源', meta: '218 个文件 · 42.6 MB', note: '旧入口仍指向旧资源' },
  { index: '02', name: '替换 index.html', meta: '原子切换', note: '新访客进入新版本' },
  { index: '03', name: '写入 version.json', meta: '{"version":"1.1.3"}', note: '在线页面感知并提示刷新' },
]

const RELEASED = 2

const progress = computed(() => `${((RELEASED + 1) / STEPS.length) * 100}%`)
</script>

<template>
  <div class="flow-viz" role="img" aria-label="deploygo 发布流程示意：同步静态资源、替换 index.html、写入 version.json 三步按固定顺序执行">
    <div class="flow-viz__head">
      <span class="flow-viz__title mono">release-20261108-102233</span>
      <span class="flow-viz__badge mono">production</span>
    </div>

    <div class="flow-viz__bar">
      <span class="flow-viz__fill" :style="{ width: progress }" />
    </div>

    <ol class="flow-viz__steps">
      <li
        v-for="(item, index) in STEPS"
        :key="item.index"
        class="flow-viz__step"
        :class="{ 'is-active': index === RELEASED, 'is-done': index < RELEASED }"
      >
        <span class="flow-viz__marker">
          <AppIcon v-if="index < RELEASED" name="check" :size="11" :stroke-width="2.6" />
          <span v-else-if="index === RELEASED" class="flow-viz__current" />
          <span v-else class="flow-viz__idle" />
        </span>

        <div class="flow-viz__body">
          <div class="flow-viz__row">
            <span class="flow-viz__index mono">{{ item.index }}</span>
            <span class="flow-viz__name">{{ item.name }}</span>
            <span class="flow-viz__meta mono">{{ item.meta }}</span>
          </div>
          <p class="flow-viz__note">{{ item.note }}</p>
        </div>
      </li>
    </ol>

    <div class="flow-viz__foot">
      <span class="mono">live → releases/20261108-102233</span>
      <span class="flow-viz__foot-ok">任一步失败都不破坏线上</span>
    </div>
  </div>
</template>

<style scoped>
.flow-viz {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  padding: clamp(18px, 2.2vw, 26px);
}

.flow-viz__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.flow-viz__title {
  color: var(--text-muted);
  font-size: 11px;
  letter-spacing: 0.02em;
}

.flow-viz__badge {
  padding: 2px 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-muted);
  font-size: 9.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.flow-viz__bar {
  height: 2px;
  margin-bottom: 20px;
  background: var(--border-subtle);
  overflow: hidden;
}

.flow-viz__fill {
  display: block;
  height: 100%;
  background: var(--text-primary);
}

.flow-viz__steps {
  display: grid;
  gap: 2px;
}

.flow-viz__step {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 14px;
  padding: 14px 0;
  border-top: 1px solid var(--border-subtle);
}

.flow-viz__step:first-child {
  border-top: 0;
  padding-top: 0;
}

.flow-viz__marker {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--text-muted);
}

.flow-viz__step.is-done .flow-viz__marker {
  border-color: var(--accent-green-line);
  color: var(--accent-green);
}

.flow-viz__step.is-active .flow-viz__marker {
  border-color: var(--text-secondary);
}

.flow-viz__current {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-primary);
}

.flow-viz__idle {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--text-decorative);
}

.flow-viz__body {
  min-width: 0;
}

.flow-viz__row {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.flow-viz__index {
  color: var(--text-decorative);
  font-size: 10px;
  letter-spacing: 0.08em;
}

.flow-viz__name {
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}

.flow-viz__step.is-active .flow-viz__name {
  color: var(--text-primary);
}

.flow-viz__meta {
  margin-left: auto;
  color: var(--text-muted);
  font-size: 10.5px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.flow-viz__note {
  margin-top: 5px;
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.55;
}

.flow-viz__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
  color: var(--text-muted);
  font-size: 11px;
}

.flow-viz__foot-ok {
  color: var(--text-secondary);
}

@media (max-width: 520px) {
  .flow-viz__meta {
    display: none;
  }
}
</style>
