<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <section class="cta-section">
    <div class="container container--wide">
      <div class="cta-band">
        <!-- 角落 HUD 标记，纯装饰 -->
        <span class="cta-band__corner cta-band__corner--tl" aria-hidden="true" />
        <span class="cta-band__corner cta-band__corner--br" aria-hidden="true" />
        <div class="cta-band__inner">
          <div>
            <h2>{{ title }}</h2>
            <p>{{ description }}</p>
          </div>
          <div class="cta-band__actions">
            <slot name="actions" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-section {
  padding-block: clamp(40px, 5vw, 64px);
}

.cta-band__corner {
  position: absolute;
  width: 22px;
  height: 22px;
  pointer-events: none;
  border-color: var(--accent-blue-line);
  border-style: solid;
  border-width: 0;
}

.cta-band__corner--tl {
  top: 12px;
  left: 12px;
  border-top-width: 1px;
  border-left-width: 1px;
  border-top-left-radius: 4px;
}

.cta-band__corner--br {
  right: 12px;
  bottom: 12px;
  border-right-width: 1px;
  border-bottom-width: 1px;
  border-bottom-right-radius: 4px;
}
</style>
