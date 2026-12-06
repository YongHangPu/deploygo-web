<script setup lang="ts">
import AppIcon, { type IconName } from '@/components/AppIcon.vue'

/**
 * 文档页首屏的视觉主角：内容目录。
 *
 * 文档页的读者想知道「这里能查到什么」，所以首屏直接列出章节，
 * 比放一张信息卡有效得多。
 */
const props = defineProps<{
  sections: readonly { id: string; title: string }[]
}>()

const SECTION_META: Record<string, { icon: IconName; note: string }> = {
  install: { icon: 'monitor', note: '三个平台的安装与校验' },
  component: { icon: 'code', note: '8 个框架的挂载示例' },
  build: { icon: 'cube', note: '构建流程不用改' },
  'version-json': { icon: 'file-code', note: '一个字段就够' },
  'nginx-cache': { icon: 'lock', note: '可直接复制的配置' },
  release: { icon: 'upload-cloud', note: '发布与回滚流程' },
  faq: { icon: 'info', note: '常见问题' },
}

function metaOf(id: string): { icon: IconName; note: string } {
  return SECTION_META[id] ?? { icon: 'file-code', note: '' }
}
</script>

<template>
  <div class="toc-viz">
    <div class="toc-viz__head">
      <span class="toc-viz__label mono">本页内容</span>
      <span class="toc-viz__count mono">{{ props.sections.length }} 节</span>
    </div>

    <ul class="toc-viz__list">
      <li v-for="(section, index) in props.sections" :key="section.id" class="toc-viz__item-wrap">
        <a :href="`#${section.id}`" class="toc-viz__item">
          <span class="toc-viz__index mono">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="toc-viz__icon">
            <AppIcon :name="metaOf(section.id).icon" :size="14" />
          </span>
          <span class="toc-viz__body">
            <span class="toc-viz__title">{{ section.title }}</span>
            <span class="toc-viz__note">{{ metaOf(section.id).note }}</span>
          </span>
          <AppIcon name="arrow-right" :size="13" class="toc-viz__arrow" />
        </a>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* 极简黑：纯色面板 + 细边框，无辉光、无渐变装饰 */
.toc-viz {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  padding: clamp(18px, 2.2vw, 26px);
}

.toc-viz__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.toc-viz__label {
  color: var(--text-muted);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.toc-viz__count {
  color: var(--text-decorative);
  font-size: 10px;
}

.toc-viz__list {
  display: grid;
}

.toc-viz__item {
  display: grid;
  grid-template-columns: 22px 26px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 11px 0;
  border-bottom: 1px solid var(--border-subtle);
  color: inherit;
  transition: color var(--dur) var(--ease);
}

.toc-viz__list li:last-child .toc-viz__item {
  border-bottom: 0;
}

.toc-viz__item:hover {
  color: var(--text-primary);
}

.toc-viz__item:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 2px;
}

.toc-viz__index {
  color: var(--text-decorative);
  font-size: 10px;
  letter-spacing: 0.06em;
}

.toc-viz__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
  transition: color var(--dur) var(--ease);
}

.toc-viz__item:hover .toc-viz__icon {
  color: var(--text-secondary);
}

.toc-viz__body {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.toc-viz__title {
  color: var(--text-secondary);
  font-size: 13.5px;
  font-weight: 550;
  white-space: nowrap;
  transition: color var(--dur) var(--ease);
}

.toc-viz__item:hover .toc-viz__title {
  color: var(--text-primary);
}

.toc-viz__note {
  color: var(--text-muted);
  font-size: 11.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.toc-viz__arrow {
  color: var(--text-decorative);
  transition: color var(--dur) var(--ease);
}

.toc-viz__item:hover .toc-viz__arrow {
  color: var(--text-secondary);
}

@media (max-width: 1100px) {
  .toc-viz__note {
    display: none;
  }
}
</style>
