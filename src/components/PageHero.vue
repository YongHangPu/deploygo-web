<script setup lang="ts">
import HeroBackdrop from '@/components/HeroBackdrop.vue'

withDefaults(
  defineProps<{
    title: string
    lead: string
    eyebrow?: string
    meta?: { label: string; value: string }[]
    wide?: boolean
    /** 有 visual 插槽时走「左文案 + 右可视」布局，否则文案独占 */
    align?: 'default' | 'center'
  }>(),
  { eyebrow: '', meta: undefined, wide: false, align: 'default' },
)

defineSlots<{
  /** 首屏右侧的视觉主角，由各页自行提供 */
  visual?: () => unknown
  actions?: () => unknown
}>()
</script>

<template>
  <header class="page-hero" :class="{ 'page-hero--visual': !!$slots.visual, 'page-hero--center': align === 'center' }">
    <HeroBackdrop />

    <div class="container" :class="{ 'container--wide': wide }">
      <div class="page-hero__inner">
        <div class="page-hero__copy">
          <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
          <h1>{{ title }}</h1>
          <p class="page-hero__lead">{{ lead }}</p>

          <div v-if="$slots.actions" class="page-hero__actions">
            <slot name="actions" />
          </div>

          <!-- 无 visual 时，元信息降级成文案下方的一行紧凑条目 -->
          <dl v-if="!$slots.visual && meta && meta.length > 0" class="page-hero__meta">
            <div v-for="item in meta" :key="item.label" class="page-hero__meta-item">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </div>

        <div v-if="$slots.visual" class="page-hero__visual">
          <slot name="visual" />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
}

.page-hero__copy {
  position: relative;
  min-width: 0;
}

.page-hero h1 {
  margin-top: 10px;
}

.page-hero__visual {
  position: relative;
  min-width: 0;
}

/* 有视觉主角时首屏更高，留出展示空间 */
.page-hero--visual {
  padding-block: clamp(52px, 6vw, 92px) clamp(48px, 6vw, 88px);
}

.page-hero--center .page-hero__inner {
  grid-template-columns: minmax(0, 1fr) !important;
  justify-items: center;
  text-align: center;
}

.page-hero--center .page-hero__copy {
  display: grid;
  justify-items: center;
}

.page-hero--center h1,
.page-hero--center .page-hero__lead {
  margin-inline: auto;
}

@media (max-width: 900px) {
  .page-hero__visual {
    margin-top: 8px;
  }
}
</style>
