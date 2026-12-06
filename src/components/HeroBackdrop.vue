<script setup lang="ts">
/**
 * 内页首屏背景。
 *
 * 极简黑风格下只保留一层极淡的纵向渐变，用来区分首屏与正文。
 * 不使用网格、光带、辉光、地平线等装饰——这些是科技感套路，与极简取向冲突。
 */
</script>

<template>
  <div class="hero-bg" aria-hidden="true">
    <span class="hero-bg__wash" />
  </div>
</template>

<style scoped>
.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.hero-bg__wash {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.022) 0%, transparent 62%);
}
</style>
