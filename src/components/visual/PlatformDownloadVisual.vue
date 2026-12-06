<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { FALLBACK_DOWNLOADS, type DownloadItem } from '@/data/downloads'
import { formatBytes, formatVersionTag } from '@/utils/format'

/**
 * 下载页首屏的视觉主角：三平台下载入口。
 *
 * 正文有完整的 sha256 与安装说明，首屏只回答「我的系统该下哪个」。
 */
const props = withDefaults(
  defineProps<{ downloads?: DownloadItem[] }>(),
  { downloads: () => FALLBACK_DOWNLOADS },
)

const PLATFORMS = [
  { key: 'windows', name: 'Windows', icon: 'monitor' as const, note: 'Windows 10 / 11（64 位）' },
  { key: 'macos', name: 'macOS', icon: 'cube' as const, note: 'Apple 芯片 / Intel' },
  { key: 'linux', name: 'Linux', icon: 'terminal' as const, note: 'AppImage / deb' },
]

const version = computed(() => formatVersionTag(props.downloads[0]?.version ?? '1.1.3'))

const cards = computed(() =>
  PLATFORMS.map((platform) => {
    const items = props.downloads.filter((item) => item.platform === platform.key && item.enabled)
    const primary = items.find((item) => item.isPrimary) ?? items[0]
    return {
      ...platform,
      count: items.length,
      size: primary ? formatBytes(primary.sizeBytes) : '',
    }
  }),
)
</script>

<template>
  <div class="dl-viz" role="img" aria-label="deploygo 桌面端下载：Windows、macOS、Linux 三个平台">
    <div class="dl-viz__head">
      <span class="dl-viz__label mono">deploygo 桌面端</span>
      <span class="dl-viz__version mono">{{ version }}</span>
    </div>

    <ul class="dl-viz__grid">
      <li v-for="card in cards" :key="card.key" class="dl-viz__card">
        <span class="dl-viz__icon">
          <AppIcon :name="card.icon" :size="18" />
        </span>
        <div class="dl-viz__body">
          <p class="dl-viz__name">{{ card.name }}</p>
          <p class="dl-viz__note">{{ card.note }}</p>
          <p class="dl-viz__meta mono">
            {{ card.count }} 个包<template v-if="card.size"> · {{ card.size }}</template>
          </p>
        </div>
      </li>
    </ul>

    <div class="dl-viz__foot">
      <span class="dl-viz__trial">
        <span class="dl-viz__dot" />
        90 天免费试用，无需注册
      </span>
      <span class="mono dl-viz__component">通知组件 8 个文件 · 6 个框架</span>
    </div>
  </div>
</template>

<style scoped>
/* 极简黑：纯色面板 + 细边框，无辉光、无渐变装饰 */
.dl-viz {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  padding: clamp(18px, 2.2vw, 26px);
}

.dl-viz__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.dl-viz__label {
  color: var(--text-muted);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.dl-viz__version {
  padding: 2px 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-secondary);
  font-size: 10px;
}

.dl-viz__grid {
  display: grid;
  gap: 1px;
  background: var(--border-subtle);
}

.dl-viz__card {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding: 14px 0;
  background: var(--bg-secondary);
  transition: background-color var(--dur) var(--ease);
}

.dl-viz__card:hover {
  background: var(--bg-card);
}

.dl-viz__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
}

.dl-viz__body {
  min-width: 0;
}

.dl-viz__name {
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
}

.dl-viz__note {
  margin-top: 3px;
  color: var(--text-muted);
  font-size: 11.5px;
}

.dl-viz__meta {
  margin-top: 4px;
  color: var(--text-decorative);
  font-size: 10px;
}

.dl-viz__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
}

.dl-viz__trial {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 500;
}

.dl-viz__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-green);
}

.dl-viz__component {
  color: var(--text-muted);
  font-size: 10.5px;
}

@media (min-width: 1100px) {
  .dl-viz__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .dl-viz__card {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 16px 14px 16px 0;
  }
}
</style>
