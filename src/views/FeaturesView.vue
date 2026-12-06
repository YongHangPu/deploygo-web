<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'
import CodeBlock from '@/components/CodeBlock.vue'
import CtaBand from '@/components/CtaBand.vue'
import PageHero from '@/components/PageHero.vue'
import ReleaseFlowVisual from '@/components/visual/ReleaseFlowVisual.vue'
import {
  CACHE_RULES,
  FEATURE_SECTIONS,
  FRAMEWORK_MATRIX,
  SECURITY_ITEMS,
  THREAT_MODEL_NOTE,
  WORKFLOW_COMPARISON,
} from '@/data/content'
import { findRouteByPath } from '@/data/routes'
import { NGINX_CACHE_SNIPPET, RELEASE_ORDER_SNIPPET, REMOTE_TREE_SNIPPET } from '@/data/snippets'
import { usePageHead } from '@/utils/seo'

const route = findRouteByPath('/features')
usePageHead({
  title: route?.title ?? '功能 · deploygo',
  description: route?.description ?? '',
  path: '/features',
})

/** 首屏只留三条最能说明差异的事实 */
const meta = [
  { label: '发布顺序', value: '资源 → index.html → version.json' },
  { label: '版本留存', value: '保留版本数可配置，一键回滚' },
  { label: '适用产物', value: '任意静态目录，框架无关' },
]

/** 安全项图标：按 id 映射，数据层不关心图标 */
const SECURITY_ICONS: Record<string, 'shield' | 'lock' | 'terminal'> = {
  'local-only': 'shield',
  aes: 'lock',
  argon2: 'lock',
  zeroize: 'terminal',
}

function securityIcon(id: string): 'shield' | 'lock' | 'terminal' {
  return SECURITY_ICONS[id] ?? 'lock'
}

/** 数据流图上的三段节点 */
const FLOW_NODES = [
  { key: 'client', title: '你的电脑', note: 'deploygo 桌面端 + 本地加密库', icon: 'monitor' as const },
  { key: 'cloud', title: '第三方云端', note: '不走这里', icon: 'upload-cloud' as const },
  { key: 'server', title: '你的服务器', note: 'SSH 目标', icon: 'server' as const },
]

/** 凭证存储事实，做成表格比段落更好扫读 */
const STORAGE_FACTS = [
  { label: '存储位置', value: '本机用户数据目录（不写入项目、不同步云端）' },
  { label: '文件权限', value: 'Unix 下 0600，仅当前用户可读写' },
  { label: '加密算法', value: 'AES-256-GCM，每次随机 nonce + 认证标签' },
  { label: '备份导出', value: '必须设置口令，Argon2id 派生密钥后再加密' },
  { label: '彻底删除', value: '删除应用数据目录即清空全部凭证' },
]

function supportChip(support: string): string {
  if (support === '支持') return 'chip--green'
  if (support === '条件支持') return 'chip--yellow'
  return 'chip--red'
}
</script>

<template>
  <div class="features">
    <PageHero
      eyebrow="功能"
      title="一条只为前端静态项目设计的发布链路"
      lead="静态站点的发版只有三件事：产物送上去、顺序不出错、出问题能退回来。"
      :meta="meta"
      wide
    >
      <template #visual>
        <ReleaseFlowVisual />
      </template>
    </PageHero>

    <!-- ================= 能力清单 ================= -->
    <section class="section section--tight">
      <div class="container container--wide">
        <div class="feature-list">
          <article
            v-for="(feature, index) in FEATURE_SECTIONS.filter((item) => item.id !== 'security')"
            :id="feature.id"
            :key="feature.id"
            v-reveal
            class="feature-row"
          >
            <div class="feature-row__aside">
              <span class="feature-row__index mono">{{ String(index + 1).padStart(2, '0') }}</span>
              <h2 class="feature-row__title">{{ feature.title }}</h2>
            </div>
            <div class="feature-row__body">
              <p class="feature-row__summary">{{ feature.summary }}</p>
              <ul class="feature-row__points">
                <li v-for="point in feature.points" :key="point">
                  <span class="feature-row__bullet" aria-hidden="true" />
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= 安全：整页最亮的区块 ================= -->
    <section id="security" class="section security">
      <div class="container container--wide">
        <header class="security__head">
          <p class="security__eyebrow mono">
            <span class="security__pulse" aria-hidden="true" />
            security / credentials
          </p>
          <h2 class="security__title">凭证不上云，<br />只有你和服务器知道</h2>
          <p class="security__lead">
            服务器模块要填 IP、端口与 SSH 凭证，这些数据只在你自己的电脑上加密保存。没有中转、没有云端数据库。
          </p>
        </header>

        <!-- 数据流图 -->
        <figure class="flow" v-reveal>
          <figcaption class="flow__caption mono">数据流 · 部署时实际发生了什么</figcaption>
          <div class="flow__track">
            <div v-for="node in FLOW_NODES" :key="node.key" class="flow__node" :class="`flow__node--${node.key}`">
              <span class="flow__icon"><AppIcon :name="node.icon" :size="18" /></span>
              <p class="flow__title">{{ node.title }}</p>
              <p class="flow__note">
                <span v-if="node.key === 'cloud'" class="flow__strike">{{ node.note }}</span>
                <template v-else>{{ node.note }}</template>
              </p>
            </div>

            <div class="flow__link flow__link--live" aria-hidden="true">
              <span class="flow__link-label mono">SSH 直连</span>
              <span class="flow__line"><span class="flow__packet" /></span>
            </div>
            <div class="flow__link flow__link--dead" aria-hidden="true">
              <span class="flow__link-label mono">被切断</span>
              <span class="flow__line"><span class="flow__cut" /></span>
            </div>
          </div>
          <p class="flow__foot">
            部署走的是 SSH 直连：你的电脑直接连到你的服务器。
            <strong>中间没有第三方节点参与</strong>，也没有任何数据落到我们的服务器上。
          </p>
        </figure>

        <!-- 安全能力 4 项 -->
        <ul class="security__grid">
          <li
            v-for="(item, index) in SECURITY_ITEMS"
            :key="item.id"
            v-reveal="index * 60"
            class="security__item"
          >
            <span class="security__item-icon">
              <AppIcon :name="securityIcon(item.id)" :size="18" />
            </span>
            <div class="security__item-body">
              <h3 class="security__item-title">{{ item.title }}</h3>
              <p class="security__item-summary">{{ item.summary }}</p>
              <p class="security__item-detail">{{ item.detail }}</p>
            </div>
            <span class="security__item-index mono" aria-hidden="true">0{{ index + 1 }}</span>
          </li>
        </ul>

        <!-- 凭证存储位置 -->
        <div class="storage" v-reveal>
          <h3 class="storage__title">
            <AppIcon name="server" :size="16" />
            凭证存在哪
          </h3>
          <dl class="storage__list">
            <div v-for="fact in STORAGE_FACTS" :key="fact.label" class="storage__row">
              <dt class="storage__key">{{ fact.label }}</dt>
              <dd class="storage__value">{{ fact.value }}</dd>
            </div>
          </dl>
        </div>

        <!-- 诚实边界 -->
        <aside class="boundary" role="note">
          <span class="boundary__icon"><AppIcon name="info" :size="16" /></span>
          <div>
            <p class="boundary__title">有一条边界必须说清楚</p>
            <p class="boundary__text">{{ THREAT_MODEL_NOTE }}</p>
          </div>
        </aside>
      </div>
    </section>

    <!-- ================= 发布语义 ================= -->
    <section class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>发布语义：顺序本身就是方案</h2>
          <p>三步顺序不可调换。先资源、再入口、最后版本号，发布途中任何时刻都有可用页面。</p>
        </div>

        <div class="grid-12 semantics">
          <div class="span-7 semantics__main">
            <CodeBlock :code="RELEASE_ORDER_SNIPPET" filename="内置发布顺序" />
            <div class="semantics__guarantees">
              <div class="guarantee">
                <span class="guarantee__icon"><AppIcon name="shield" :size="16" /></span>
                <div>
                  <p class="guarantee__title">失败不影响线上</p>
                  <p class="guarantee__text">任一步失败，live 仍指向旧版本。</p>
                </div>
              </div>
              <div class="guarantee">
                <span class="guarantee__icon"><AppIcon name="history" :size="16" /></span>
                <div>
                  <p class="guarantee__title">回滚只重指软链</p>
                  <p class="guarantee__text">不用重新上传产物。</p>
                </div>
              </div>
              <div class="guarantee">
                <span class="guarantee__icon"><AppIcon name="refresh" :size="16" /></span>
                <div>
                  <p class="guarantee__title">版本感知在最后</p>
                  <p class="guarantee__text">version.json 变了才提示刷新。</p>
                </div>
              </div>
            </div>
          </div>
          <div class="span-5">
            <CodeBlock :code="REMOTE_TREE_SNIPPET" filename="远端目录结构" />
            <p class="semantics__note">首次发布自动建好 live_root、releases_root 与备份目录。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= 缓存 ================= -->
    <section class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>缓存建议</h2>
          <p>更新提示不出现，九成是缓存问题。这张表可以直接对照线上 Nginx 配置。</p>
        </div>

        <div class="table-wrap" tabindex="0">
          <table class="data-table">
            <caption class="visually-hidden">缓存规则建议</caption>
            <thead>
              <tr>
                <th scope="col">路径</th>
                <th scope="col">Cache-Control</th>
                <th scope="col">原因</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="rule in CACHE_RULES" :key="rule.path">
                <td class="mono">{{ rule.path }}</td>
                <td class="mono">{{ rule.header }}</td>
                <td>{{ rule.reason }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="cache-code">
          <CodeBlock :code="NGINX_CACHE_SNIPPET" filename="nginx.conf" />
        </div>
      </div>
    </section>

    <!-- ================= 框架矩阵 ================= -->
    <section class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>框架支持矩阵</h2>
          <p>支持的不是某个框架，而是「能构建出静态产物」这个前提。</p>
        </div>

        <div class="table-wrap" tabindex="0">
          <table class="data-table matrix-table">
            <caption class="visually-hidden">框架支持矩阵</caption>
            <thead>
              <tr>
                <th scope="col">框架 / 项目类型</th>
                <th scope="col">构建工具</th>
                <th scope="col">产物目录</th>
                <th scope="col">支持程度</th>
                <th scope="col">说明</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in FRAMEWORK_MATRIX" :key="row.framework">
                <td>{{ row.framework }}</td>
                <td>{{ row.tooling }}</td>
                <td class="mono">{{ row.artifact }}</td>
                <td>
                  <span class="chip" :class="supportChip(row.support)">{{ row.support }}</span>
                </td>
                <td>{{ row.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="matrix-note">
          通知组件覆盖 6 个框架方向，共 8 个源码文件。条件支持的项目只要最终产物是静态目录即可发布。
        </p>
      </div>
    </section>

    <!-- ================= 与其他方案对比 ================= -->
    <section class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>与手动 SSH、通用 CI 的差别</h2>
          <p>deploygo 不是通用 CI/CD 平台，补的是静态站点频繁发版时缺的版本留存与安全发布顺序。</p>
        </div>

        <div class="table-wrap" tabindex="0">
          <table class="data-table compare-workflow">
            <caption class="visually-hidden">与手动 SSH、通用 CI 的对比</caption>
            <thead>
              <tr>
                <th scope="col">维度</th>
                <th scope="col">手动 SSH</th>
                <th scope="col">通用 CI</th>
                <th scope="col">deploygo</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in WORKFLOW_COMPARISON" :key="row.label">
                <td>{{ row.label }}</td>
                <td>{{ row.manual }}</td>
                <td>{{ row.ci }}</td>
                <td class="compare-workflow__highlight">{{ row.deploygo }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <CtaBand
      title="看完功能，直接试一次"
      description="90 天试用覆盖全部部署能力。配一台服务器、一个项目，就能走完构建到回滚的完整流程。"
    >
      <template #actions>
        <RouterLink to="/download" class="btn btn--primary">下载桌面端</RouterLink>
        <RouterLink to="/pricing" class="btn btn--secondary">查看定价</RouterLink>
      </template>
    </CtaBand>
  </div>
</template>

<style scoped>
/* —— 能力清单 —— */
.feature-list {
  display: grid;
  border-top: 1px solid var(--border-subtle);
}

.feature-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px 40px;
  padding: 24px 0;
  border-bottom: 1px solid var(--border-subtle);
  scroll-margin-top: calc(var(--header-h) + 24px);
}

.feature-row__aside {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.feature-row__index {
  color: var(--text-decorative);
  font-size: 11.5px;
  letter-spacing: 0.08em;
}

.feature-row__title {
  font-size: clamp(18px, 2vw, 22px);
  letter-spacing: -0.01em;
}

.feature-row__summary {
  max-width: 68ch;
  color: var(--text-secondary);
  font-size: 14.5px;
  line-height: 1.75;
}

.feature-row__points {
  display: grid;
  gap: 6px;
  margin-top: 12px;
}

.feature-row__points li {
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr);
  gap: 8px;
  color: var(--text-muted);
  font-size: 13.5px;
  line-height: 1.7;
}

.feature-row__bullet {
  width: 5px;
  height: 5px;
  margin-top: 0.7em;
  border-radius: 50%;
  background: var(--accent-blue-line);
}

/* ==========================================================================
   安全区块：整页唯一的强辉光区域
   ========================================================================== */
.security {
  position: relative;
  border-block: 1px solid var(--border);
  background: var(--bg-secondary);
}

.security__head {
  display: grid;
  gap: 14px;
  max-width: 62ch;
  margin-bottom: clamp(28px, 3.6vw, 44px);
}

.security__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--accent-green);
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.security__pulse {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-green);
}

.security__title {
  font-size: clamp(28px, 3.4vw, 44px);
  line-height: 1.1;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

.security__lead {
  color: var(--text-secondary);
  font-size: clamp(15px, 1.3vw, 16.5px);
  line-height: 1.75;
}

/* —— 数据流图 —— */
.flow {
  margin: 0 0 clamp(26px, 3.4vw, 40px);
  padding: clamp(18px, 2.4vw, 28px);
  border: 1px solid var(--accent-blue-line);
  border-radius: var(--radius-lg);
  background: var(--bg-soft-panel-strong);
  box-shadow:
    inset 0 1px 0 var(--accent-blue-soft),
    0 0 40px -18px var(--accent-blue-line),
    var(--shadow-md);
}

.flow__caption {
  margin-bottom: 18px;
  color: var(--text-muted);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.flow__track {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  align-items: center;
}

.flow__node {
  position: relative;
  display: grid;
  gap: 6px;
  justify-items: center;
  padding: 16px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-card);
  text-align: center;
}

.flow__node--client,
.flow__node--server {
  border-color: var(--accent-blue-line);
  box-shadow: inset 0 0 24px -12px var(--accent-blue-line);
}

.flow__node--client .flow__icon {
  color: var(--accent-blue);
}

.flow__node--server .flow__icon {
  color: var(--accent-green);
}

/* 被划断的第三方节点 */
.flow__node--cloud {
  border-style: dashed;
  border-color: var(--border);
  background: var(--bg-soft-dark);
  opacity: 0.5;
  filter: grayscale(1);
}

.flow__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--bg-inset);
  color: var(--text-muted);
}

.flow__title {
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 650;
}

.flow__note {
  color: var(--text-muted);
  font-size: 12px;
  line-height: 1.5;
}

.flow__strike {
  text-decoration: line-through;
  text-decoration-thickness: 1.5px;
  text-decoration-color: var(--accent-red);
  color: var(--text-chip-red);
}

.flow__link {
  display: grid;
  gap: 5px;
  justify-items: center;
}

.flow__link-label {
  color: var(--text-muted);
  font-size: 10.5px;
  letter-spacing: 0.06em;
}

.flow__link--live .flow__link-label {
  color: var(--accent-green);
}

.flow__link--dead .flow__link-label {
  color: var(--text-chip-red);
}

.flow__line {
  position: relative;
  display: block;
  width: 100%;
  height: 2px;
  overflow: hidden;
  border-radius: 1px;
}

.flow__link--live .flow__line {
  background: linear-gradient(90deg, var(--accent-green-line), var(--accent-green));
}

/* 沿链路移动的数据包 */
.flow__packet {
  position: absolute;
  top: 50%;
  left: 0;
  width: 26px;
  height: 2px;
  transform: translateY(-50%);
  background: linear-gradient(90deg, transparent, var(--accent-green));
  filter: drop-shadow(0 0 5px var(--accent-green));
}

.flow__link--dead .flow__line {
  background: repeating-linear-gradient(
    90deg,
    var(--border) 0 4px,
    transparent 4px 8px
  );
}

/* 切断标记 */
.flow__cut {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 16px;
  height: 2px;
  transform: translate(-50%, -50%) rotate(-45deg);
  background: var(--accent-red);
}

.flow__foot {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.7;
}

.flow__foot strong {
  color: var(--text-primary);
  font-weight: 650;
}

/* —— 安全 4 项 —— */
.security__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 14px;
  margin-bottom: clamp(24px, 3vw, 32px);
}

.security__item {
  position: relative;
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 14px;
  padding: 18px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  background: var(--bg-card-soft-gradient);
  transition:
    border-color var(--dur) var(--ease),
    box-shadow var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

.security__item:hover {
  border-color: var(--accent-blue-line);
  box-shadow:
    0 0 0 1px var(--accent-blue-soft),
    0 12px 32px -22px var(--accent-blue);
  transform: translateY(-2px);
}

.security__item-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 1px solid var(--accent-blue-line);
  border-radius: 10px;
  background: var(--accent-blue-soft);
  color: var(--accent-blue);
}

.security__item-title {
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.35;
}

.security__item-summary {
  margin-top: 4px;
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.6;
}

.security__item-detail {
  margin-top: 6px;
  color: var(--text-muted);
  font-size: 12.5px;
  line-height: 1.6;
}

.security__item-index {
  position: absolute;
  top: 14px;
  right: 16px;
  color: var(--text-watermark);
  font-size: 20px;
  font-weight: 700;
  line-height: 1;
  user-select: none;
}

/* —— 凭证存储位置 —— */
.storage {
  margin-bottom: clamp(24px, 3vw, 32px);
  padding: clamp(18px, 2.2vw, 24px);
  border: 1px solid var(--border-subtle);
  border-left: 2px solid var(--accent-green);
  border-radius: var(--radius-md);
  background: var(--bg-soft-panel);
}

.storage__title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 700;
}

.storage__title :deep(svg) {
  color: var(--accent-green);
}

.storage__list {
  display: grid;
  gap: 0;
  margin: 0;
}

.storage__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 2px;
  padding: 9px 0;
  border-top: 1px solid var(--border-subtle);
}

.storage__key {
  color: var(--text-muted);
  font-family: var(--font-code);
  font-size: 11.5px;
  letter-spacing: 0.04em;
}

.storage__value {
  margin: 0;
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.6;
}

/* —— 诚实边界 —— */
.boundary {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--accent-yellow-line);
  border-radius: var(--radius-md);
  background: var(--accent-yellow-soft);
}

.boundary__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--accent-yellow);
}

.boundary__title {
  color: var(--text-gold-strong);
  font-size: 13.5px;
  font-weight: 700;
}

.boundary__text {
  margin-top: 4px;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

/* ==========================================================================
   其它区块
   ========================================================================== */
.semantics {
  align-items: start;
}

.semantics__main {
  display: grid;
  gap: 16px;
}

.semantics__guarantees {
  display: grid;
  gap: 10px;
}

.guarantee {
  display: grid;
  grid-template-columns: 30px minmax(0, 1fr);
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--bg-soft-panel);
}

.guarantee__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--accent-blue);
}

.guarantee__title {
  color: var(--text-primary);
  font-size: 13.5px;
  font-weight: 650;
}

.guarantee__text {
  margin-top: 2px;
  color: var(--text-muted);
  font-size: 12.5px;
  line-height: 1.6;
}

.semantics__note {
  margin-top: 10px;
  color: var(--text-muted);
  font-size: 12.5px;
  line-height: 1.65;
}

.cache-code {
  margin-top: 18px;
}

.matrix-table {
  min-width: 780px;
}

.matrix-note {
  margin-top: 14px;
  color: var(--text-muted);
  font-size: 13px;
  line-height: 1.65;
}

.compare-workflow {
  min-width: 760px;
}

.compare-workflow__highlight {
  color: var(--text-accent-soft) !important;
  font-weight: 600;
  background: var(--accent-blue-soft);
}

/* —— 动效 —— */


@media (min-width: 640px) {
  .security__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .storage__row {
    grid-template-columns: 128px minmax(0, 1fr);
    gap: 16px;
    align-items: baseline;
  }
}

/* 桌面端：横向数据流图，中间夹着被划断的云端节点 */
@media (min-width: 901px) {
  .feature-row {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 32px;
    align-items: start;
  }

  /* 左右两列字号不同，用固定行高把左侧标题基线与右侧首行对齐 */
  .feature-row__aside {
    display: grid;
    gap: 8px;
    align-content: start;
    position: sticky;
    top: calc(var(--header-h) + 32px);
  }

  .feature-row__title {
    line-height: 1.75;
  }

  .flow__track {
    grid-template-columns:
      minmax(0, 1fr) 96px minmax(0, 0.72fr) 96px minmax(0, 1fr);
    gap: 0 10px;
  }

  /* 云端节点在横向布局里排中间，视觉上被两条链路夹住 */
  .flow__node--client {
    grid-column: 1;
  }

  .flow__link--live {
    grid-column: 2;
  }

  .flow__node--cloud {
    grid-column: 3;
  }

  .flow__link--dead {
    grid-column: 4;
  }

  .flow__node--server {
    grid-column: 5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .security__pulse,
  .flow__packet {
  }

  .flow__packet {
    left: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.8;
    background: linear-gradient(90deg, transparent, var(--accent-green), transparent);
  }

  .security__item:hover {
    transform: none;
  }
}
</style>
