<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import CodeBlock from '@/components/CodeBlock.vue'
import CtaBand from '@/components/CtaBand.vue'
import PageHero from '@/components/PageHero.vue'
import { useSiteInfo } from '@/composables/useSiteInfo'
import { OPEN_SOURCE_COMPARISON } from '@/data/content'
import { findRouteByPath } from '@/data/routes'
import { usePageHead } from '@/utils/seo'

const route = findRouteByPath('/open-source')
usePageHead({
  title: route?.title ?? '开源说明 · deploygo',
  description: route?.description ?? '',
  path: '/open-source',
})

const { site } = useSiteInfo()

const BUILD_SNIPPET = [
  '# 1. 克隆开源仓库',
  'git clone https://github.com/YongHangPu/deploygo.git',
  'cd deploygo',
  '',
  '# 2. 安装依赖',
  'pnpm install',
  '',
  '# 3. 构建开源展示版（Tauri 桌面应用）',
  'pnpm tauri:build',
].join('\n')

const meta = [
  { label: '协议', value: 'MIT，代码与组件可自由使用' },
  { label: '仓库', value: 'GitHub 主仓库，Gitee 镜像' },
  { label: '完整版', value: '同源同版本号，含 90 天试用' },
]

/** 拆分理由：一句话一段，不复述 */
const REASONS = [
  {
    title: '社区最需要的部分全开源',
    text: '界面实现、8 个通知组件、零停机发布方案文档都能直接看、直接用。',
  },
  {
    title: '边界划在部署引擎上',
    text: 'SSH 连接、上传、原子发布与回滚是产品真正的工作量，随完整版分发。',
  },
  {
    title: '对使用者影响很小',
    text: '想学方案或复用组件，仓库已经够用；想直接发版，完整版就是同一界面加完整引擎。',
  },
]

const BUILD_NOTES = [
  '需要 Rust 与 Tauri 的本地构建环境。',
  '展示版不含部署引擎，无法真正连接服务器发版。',
  '组件与方案不受影响，可以照常拆出来用。',
]
</script>

<template>
  <div class="open-source">
    <PageHero
      eyebrow="开源说明"
      title="界面与方案开源，部署引擎闭源"
      lead="对社区最有价值的部分完整开源，部署引擎与授权系统随完整版分发。"
      :meta="meta"
      wide
    />

    <section class="section section--tight">
      <div class="container container--wide">
        <div class="section-head">
          <h2>开源版与完整版</h2>
          <p>官方完整版就是在开源仓库的界面上注入部署引擎与授权系统构建而成。</p>
        </div>

        <div class="table-wrap" tabindex="0">
          <table class="data-table oss-table">
            <caption class="visually-hidden">开源仓库与完整版对比</caption>
            <thead>
              <tr>
                <th scope="col">内容</th>
                <th scope="col">开源仓库（MIT）</th>
                <th scope="col">完整版</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in OPEN_SOURCE_COMPARISON" :key="row.label">
                <td>{{ row.label }}</td>
                <td :class="{ 'oss-cell--no': !row.openSource.included }">{{ row.openSource.text }}</td>
                <td :class="{ 'oss-cell--yes': row.full.included }">{{ row.full.text }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="model__result">
          <span class="model__result-label mono">官方完整版</span>
          <p>与开源仓库同源同版本号，内置全部部署能力，提供 90 天免费试用。</p>
          <a :href="site.links.releases" class="btn btn--secondary btn--sm" target="_blank" rel="noopener noreferrer">
            前往 GitHub Releases
            <AppIcon name="arrow-up-right" :size="13" />
          </a>
        </div>
      </div>
    </section>

    <section class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>为什么这样拆分</h2>
        </div>
        <ul class="reasons">
          <li v-for="reason in REASONS" :key="reason.title" v-reveal class="reason">
            <h3 class="reason__title">{{ reason.title }}</h3>
            <p class="reason__text">{{ reason.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--divided">
      <div class="container container--wide">
        <div class="grid-12 build">
          <div class="span-5">
            <div class="section-head">
              <h2>自行构建展示版</h2>
              <p>在开源仓库执行 Tauri 构建，得到可浏览界面的展示版，部署操作会引导下载完整版。</p>
            </div>
            <ul class="build__notes">
              <li v-for="note in BUILD_NOTES" :key="note">
                <AppIcon name="info" :size="14" />
                {{ note }}
              </li>
            </ul>
          </div>
          <div class="span-7">
            <CodeBlock :code="BUILD_SNIPPET" filename="开源展示版构建" />
          </div>
        </div>
      </div>
    </section>

    <section class="section section--divided">
      <div class="container container--wide">
        <div class="grid-12 standalone">
          <div class="span-6">
            <div class="section-head">
              <h2>组件可以独立使用</h2>
              <p>通知组件只依赖一个按约定生成的 version.json，配合自己的发布脚本也能工作。</p>
            </div>
            <div class="standalone__actions">
              <RouterLink to="/download#templates" class="btn btn--primary btn--sm">
                下载组件源码
                <AppIcon name="arrow-right" :size="14" />
              </RouterLink>
              <RouterLink to="/docs#component" class="btn btn--secondary btn--sm">查看挂载方式</RouterLink>
            </div>
          </div>
          <div class="span-6">
            <div class="license-card">
              <div class="license-card__head">
                <AppIcon name="book" :size="17" />
                <h3>MIT License</h3>
              </div>
              <p>可自由使用、修改、分发，包括商业项目，只需保留版权与许可声明。</p>
              <a
                :href="`${site.links.github}/blob/main/LICENSE`"
                class="license-card__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                查看完整协议文本
                <AppIcon name="arrow-up-right" :size="13" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <CtaBand
      title="先看代码，再决定怎么用"
      description="开源仓库可以直接克隆、阅读、复用组件；需要真正部署时，下载完整版即可开始 90 天试用。"
    >
      <template #actions>
        <RouterLink to="/download" class="btn btn--primary">下载桌面端</RouterLink>
        <a :href="site.links.github" class="btn btn--secondary" target="_blank" rel="noopener noreferrer">
          浏览开源仓库
        </a>
      </template>
    </CtaBand>
  </div>
</template>

<style scoped>
/* —— 对比表 —— */
.oss-table {
  min-width: 620px;
}

.oss-cell--yes {
  color: var(--text-chip-green) !important;
}

.oss-cell--no {
  color: var(--text-muted) !important;
  font-weight: 500 !important;
}

.model__result {
  display: grid;
  gap: 10px;
  justify-items: start;
  margin-top: 16px;
  padding: 20px;
  border: 1px solid var(--accent-blue-line);
  border-radius: var(--radius-md);
  background: var(--bg-repo-highlight);
}

.model__result-label {
  color: var(--accent-blue);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.model__result p {
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.65;
}

/* —— 拆分理由 —— */
.reasons {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
}

.reason {
  padding: 20px;
  border: 1px solid var(--border-subtle);
  border-top: 2px solid var(--accent-blue-line);
  border-radius: var(--radius-md);
  background: var(--bg-soft-panel);
  transition: border-color var(--dur) var(--ease);
}

.reason:hover {
  border-top-color: var(--accent-blue);
}

.reason__title {
  font-size: 16px;
}

.reason__text {
  margin-top: 8px;
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.7;
}

/* —— 构建 —— */
.build {
  align-items: start;
}

.build__notes {
  display: grid;
  gap: 8px;
}

.build__notes li {
  display: flex;
  align-items: start;
  gap: 8px;
  color: var(--text-muted);
  font-size: 12.8px;
  line-height: 1.65;
}

.build__notes :deep(svg) {
  margin-top: 2px;
  flex: none;
  color: var(--accent-blue);
}

/* —— 独立使用 —— */
.standalone {
  align-items: start;
}

.standalone__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.license-card {
  display: grid;
  gap: 12px;
  padding: 22px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-card-soft-gradient-3);
}

.license-card__head {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--accent-blue);
}

.license-card__head h3 {
  color: var(--text-primary);
  font-size: 16px;
}

.license-card p {
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.72;
}

.license-card__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  width: fit-content;
  font-size: 13px;
}

@media (min-width: 901px) {
  .reasons {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
