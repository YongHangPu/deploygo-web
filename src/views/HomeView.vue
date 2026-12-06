<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import CtaBand from '@/components/CtaBand.vue'
import FutureSecurityFlow from '@/components/FutureSecurityFlow.vue'
import ProductWindow from '@/components/ProductWindow.vue'
import { fetchPricing } from '@/api/public'
import { usePublicData } from '@/composables/usePublicData'
import {
  FLOW_STEPS,
  HOME_CAPABILITIES,
  SECURITY_ITEMS,
  THREAT_MODEL_NOTE,
} from '@/data/content'
import { FALLBACK_PRICING, PREVIEW_PLAN_CODES, type PricingPlan } from '@/data/pricing'
import { HOME_ROUTE } from '@/data/routes'
import { buildSoftwareApplicationJsonLd, usePageHead } from '@/utils/seo'
import { formatPriceCompact } from '@/utils/format'

usePageHead({
  title: HOME_ROUTE.title,
  description: HOME_ROUTE.description,
  path: HOME_ROUTE.path,
  jsonLd: buildSoftwareApplicationJsonLd(FALLBACK_PRICING),
})

const { data: plans } = usePublicData<PricingPlan[]>(FALLBACK_PRICING, fetchPricing)

const previewPlans = computed(() =>
  PREVIEW_PLAN_CODES.map((code) => plans.value.find((plan) => plan.code === code)).filter(
    (plan): plan is PricingPlan => Boolean(plan),
  ),
)

/** Hero 标题拆行：「更稳」单独强调 */
const heroLineOne = Array.from('让前端发布')
const heroLineTwo = Array.from('更稳')
const heroLineTwoTail = Array.from('、更简单')
</script>

<template>
  <div class="home">
    <!-- ================= 1. Hero ================= -->
    <section class="hero">
      <div class="container container--wide hero__inner">
        <div class="hero__copy">
          <p class="eyebrow hero__eyebrow">前端静态站点发布工具</p>

          <h1 class="hero__title">
            <span class="hero__line">
              <span
                v-for="(char, index) in heroLineOne"
                :key="`l1-${index}`"
                class="hero__char"
                >{{ char }}</span
              >
            </span>
            <span class="hero__line">
              <span
                v-for="(char, index) in heroLineTwo"
                :key="`l2-${index}`"
                class="hero__char hero__char--stress"
                >{{ char }}</span
              >
              <span
                v-for="(char, index) in heroLineTwoTail"
                :key="`l2t-${index}`"
                class="hero__char"
                >{{ char }}</span
              >
            </span>
          </h1>

          <p class="hero__lead">
            构建完成后点一次，上传、发布、回滚都由 deploygo 完成。凭证只走 SSH 直连。
          </p>

          <div class="hero__actions">
            <RouterLink to="/download" class="btn btn--primary btn--lg">
              下载桌面端
              <AppIcon name="arrow-right" :size="16" />
            </RouterLink>
            <RouterLink to="/pricing" class="btn btn--secondary btn--lg">查看定价</RouterLink>
          </div>

          <p class="hero__aside mono">
            90 天免费试用 · 无需注册
          </p>
        </div>

        <div class="hero__visual">
          <ProductWindow />
        </div>
      </div>
    </section>

    <!-- ================= 2. 核心能力 ================= -->
    <section id="capabilities" class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>四件事，把发布收进一个窗口</h2>
          <p>发布不再是「传文件 + 碰运气」。</p>
        </div>

        <div class="cap-grid">
          <article v-for="(capability, index) in HOME_CAPABILITIES" :key="capability.id" class="cap">
            <span class="cap__icon">
              <AppIcon :name="capability.icon" :size="18" />
            </span>
            <h3 class="cap__title">{{ capability.title }}</h3>
            <p class="cap__summary">{{ capability.summary }}</p>
            <span class="cap__scan mono" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
          </article>
        </div>
      </div>
    </section>

    <!-- ================= 3. 三步接入 ================= -->
    <section id="quickstart" class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>三步接入</h2>
          <p>构建方式不用改，日常发版只有构建和点击。</p>
        </div>

        <ol class="flow-steps">
          <span class="flow-steps__track" aria-hidden="true">
            <span class="flow-steps__beam" />
          </span>

          <li
            v-for="(step, index) in FLOW_STEPS"
            :key="step.index"
            v-reveal="index * 90"
            class="flow-step"
            :style="{ '--step-i': index }"
          >
            <span class="flow-step__node" aria-hidden="true">
              <span class="flow-step__ring" />
              <span class="flow-step__num mono">{{ step.index }}</span>
            </span>
            <div class="flow-step__body">
              <h3 class="flow-step__title">{{ step.title }}</h3>
              <p class="flow-step__summary">{{ step.summary }}</p>
            </div>
          </li>
        </ol>

        <div class="quickstart-cta">
          <RouterLink to="/docs" class="btn btn--secondary btn--sm">
            看接入文档
            <AppIcon name="arrow-right" :size="14" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- ================= 4. 安全（重点区块） ================= -->
    <section id="security" class="section security">
      <span class="security__aura" aria-hidden="true" />

      <div class="container container--wide">
        <div class="hud-frame glass-panel security__frame">
          <span class="scanline" aria-hidden="true" />
          <span class="security__corner security__corner--tr" aria-hidden="true" />
          <span class="security__corner security__corner--bl" aria-hidden="true" />

          <header class="security__head">
            <p class="security__eyebrow mono">
              <AppIcon name="shield" :size="13" />
              安全设计
            </p>
            <h2 class="security__title glow-text">凭证不离开你的电脑</h2>
            <p class="security__lead">
              deploygo 是纯本地桌面应用，没有内置任何远端服务。服务器凭证只走 SSH 直连，中间没有第三方。
            </p>
          </header>

          <FutureSecurityFlow />

          <ul class="security__grid">
            <li
              v-for="(item, index) in SECURITY_ITEMS"
              :key="item.id"
              v-reveal="index * 70"
              class="security__item"
            >
              <span class="security__item-icon">
                <AppIcon
                  :name="
                    item.id === 'local-only'
                      ? 'monitor'
                      : item.id === 'aes'
                        ? 'lock'
                        : item.id === 'argon2'
                          ? 'shield'
                          : 'terminal'
                  "
                  :size="17"
                />
              </span>
              <h3 class="security__item-title">{{ item.title }}</h3>
              <p class="security__item-summary">{{ item.summary }}</p>
            </li>
          </ul>

          <div class="security__foot">
            <p class="security__boundary">
              <AppIcon name="info" :size="15" />
              <span>{{ THREAT_MODEL_NOTE }}</span>
            </p>
            <RouterLink to="/features#security" class="btn btn--secondary btn--sm security__more">
              安全细节
              <AppIcon name="arrow-right" :size="14" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= 5. 定价预览 ================= -->
    <section id="pricing-preview" class="section section--divided">
      <div class="container container--wide">
        <div class="section-head">
          <h2>按时长买授权</h2>
          <p>先试用 90 天，验证完整工作流再决定周期。</p>
        </div>

        <div class="preview-plans">
          <article v-for="plan in previewPlans" :key="plan.code" class="preview-plan">
            <div class="preview-plan__head">
              <h3 class="preview-plan__name">{{ plan.name }}</h3>
              <span v-if="plan.badge" class="chip chip--blue">{{ plan.badge }}</span>
              <span class="preview-plan__duration mono">{{ plan.durationLabel }}</span>
            </div>
            <p class="preview-plan__desc">{{ plan.description }}</p>
            <p class="preview-plan__price">
              <span class="mono">{{ formatPriceCompact(plan.priceCents) }}</span>
              <s
                v-if="plan.originalPriceCents && plan.originalPriceCents > plan.priceCents"
                class="preview-plan__original mono"
              >
                {{ formatPriceCompact(plan.originalPriceCents) }}
              </s>
            </p>
          </article>
        </div>

        <div class="preview-actions">
          <RouterLink to="/pricing" class="btn btn--secondary">查看全部 6 个套餐</RouterLink>
          <p class="preview-note">本期未接入在线支付，提交意向后人工确认套餐与金额。</p>
        </div>
      </div>
    </section>

    <CtaBand
      title="把下一次发版交给流程"
      description="在业务项目里挂载通知组件，构建后回到桌面端点一次。"
    >
      <template #actions>
        <RouterLink to="/download" class="btn btn--primary">下载桌面端</RouterLink>
        <RouterLink to="/docs" class="btn btn--secondary">阅读文档</RouterLink>
      </template>
    </CtaBand>
  </div>
</template>

<style scoped>
/* ==========================================================================
   首页整体节奏：内容已精简，区块间距同步收紧，全页控制在 5 屏左右
   ========================================================================== */
.home > .section {
  padding-block: clamp(48px, 5.4vw, 76px);
}

/* ==========================================================================
   1. Hero
   ========================================================================== */
.hero {
  position: relative;
  overflow: hidden;
  padding-block: clamp(40px, 5vw, 72px) clamp(48px, 5.6vw, 84px);
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(36px, 5vw, 60px);
  align-items: center;
}

.hero__copy {
  min-width: 0;
}

.hero__eyebrow {
}

.hero__title {
  margin-top: 18px;
  font-size: clamp(38px, 5.6vw, 70px);
  line-height: 1.04;
  letter-spacing: -0.038em;
  font-weight: 800;
}

.hero__line {
  display: block;
  white-space: nowrap;
}

/* 逐字入场：CSS animation + 每个字独立的 delay 变量，不用 JS 定时器 */
.hero__char {
  display: inline-block;
  animation-delay: calc(120ms + var(--char-i) * 46ms);
}

.hero__char--stress {
  position: relative;
  z-index: 1;
  color: var(--text-primary);
}

.hero__lead {
  margin-top: 22px;
  max-width: 36ch;
  color: var(--text-secondary);
  font-size: clamp(15.5px, 1.5vw, 18px);
  line-height: 1.7;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: clamp(26px, 3vw, 36px);
}

.hero__aside {
  margin-top: 16px;
  color: var(--text-muted);
  font-size: 12px;
  letter-spacing: 0.04em;
}

/* 主按钮流光：hover 时一道高光扫过 */
.hero__btn--primary {
  position: relative;
  overflow: hidden;
}

.hero__btn--primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.55) 50%, transparent 70%);
  transform: translateX(-120%);
  transition: transform 620ms var(--ease);
  pointer-events: none;
}

.hero__btn--primary:hover::after {
  transform: translateX(120%);
}

.hero__visual {
  min-width: 0;
}

/* ==========================================================================
   2. 核心能力
   ========================================================================== */
.cap-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(14px, 1.6vw, 20px);
}

.cap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 100%;
  min-height: 190px;
  padding: 24px 22px 26px;
  overflow: hidden;
}


/* 图标：hover 时点亮 */
.cap__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--accent-blue-line);
  border-radius: var(--radius-sm);
  background: var(--bg-chip);
  color: var(--accent-cyan);
  transition:
    border-color var(--dur) var(--ease);
}

.cap:hover .cap__icon {
  border-color: var(--accent-cyan-line);
  transform: translateY(-2px);
}

.cap__title {
  margin-top: 2px;
  font-size: 18px;
  letter-spacing: -0.01em;
}

.cap__summary {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.68;
}

/* 右下角编号，弱化但定位「技术感」 */
.cap__scan {
  position: absolute;
  right: 18px;
  bottom: 16px;
  color: var(--text-decorative);
  font-size: 11px;
  letter-spacing: 0.1em;
  opacity: 0.7;
}

/* ==========================================================================
   3. 三步接入
   ========================================================================== */
.flow-steps {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 4px;
}

/* 轨道：连接三节点的线 */
.flow-steps__track {
  position: absolute;
  left: 25px;
  top: 26px;
  bottom: 26px;
  width: 2px;
  overflow: hidden;
  border-radius: 2px;
  background: var(--border-subtle);
}

/* 沿轨道自动流动的高亮 */
.flow-steps__beam {
  position: absolute;
  inset-inline: 0;
  height: 46%;
  background: linear-gradient(180deg, transparent, var(--accent-cyan) 50%, transparent);
}


.flow-step {
  position: relative;
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
  padding: 16px 0;
}

.flow-step__node {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--bg-primary);
  color: var(--accent-cyan);
  font-size: 14px;
  font-weight: 600;
}

/* 节点脉冲环：错峰呼吸，形成「依次点亮」的节奏 */
.flow-step__ring {
  position: absolute;
  inset: -1px;
  border: 1px solid var(--accent-cyan-line);
  border-radius: 50%;
  animation-delay: calc(var(--step-i) * 0.35s);
}


.flow-step__num {
  position: relative;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.flow-step__body {
  padding-top: 2px;
}

.flow-step__title {
  font-size: 17px;
}

.flow-step__summary {
  margin-top: 6px;
  max-width: 46ch;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.66;
}

.quickstart-cta {
  margin-top: 26px;
}

/* ==========================================================================
   4. 安全（首页视觉最强区块）
   ========================================================================== */
.security {
  position: relative;
  overflow: hidden;
  border-top: 1px solid var(--border-subtle);
}

/* 区块级辉光：横向铺开的青色光带，和其他区块拉开层次 */

.security__frame {
  position: relative;
  overflow: hidden;
  padding: clamp(24px, 3.4vw, 44px);
  /* 安全区块独有的青绿辉光，和其他区块拉开层次 */
}

/* 面板内容抬到扫描线之上 */
.security__frame > :not(.scanline) {
  position: relative;
  z-index: 2;
}

/* .hud-frame 只提供左上 / 右下两角，这里补齐另外两个 */
.security__frame::before,
.security__frame::after {
  z-index: 3;
}




.security__head {
  display: grid;
  justify-items: start;
  gap: 12px;
  margin-bottom: clamp(22px, 3vw, 34px);
}

.security__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 11px;
  border: 1px solid var(--accent-cyan-line);
  border-radius: 999px;
  background: rgba(34, 211, 238, 0.1);
  color: var(--accent-cyan);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.security__title {
  font-size: clamp(28px, 3.6vw, 46px);
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.security__lead {
  max-width: 58ch;
  color: var(--text-secondary);
  font-size: clamp(14.5px, 1.2vw, 16px);
  line-height: 1.72;
}

.security__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(10px, 1.2vw, 14px);
  margin-top: clamp(22px, 3vw, 32px);
}

.security__item {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  grid-template-areas:
    'icon title'
    'icon summary';
  align-items: center;
  column-gap: 12px;
  row-gap: 3px;
  padding: 15px 16px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--bg-soft-dark);
  transition:
    border-color var(--dur) var(--ease),
    box-shadow var(--dur) var(--ease),
    background-color var(--dur) var(--ease),
    transform var(--dur) var(--ease);
}

/* 4 项安全能力：hover 辉光 */
.security__item:hover {
  border-color: var(--accent-cyan-line);
  background: rgba(34, 211, 238, 0.05);
  transform: translateY(-2px);
}

.security__item-icon {
  grid-area: icon;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid var(--accent-cyan-line);
  border-radius: 7px;
  background: rgba(34, 211, 238, 0.09);
  color: var(--accent-cyan);
  transition: box-shadow var(--dur) var(--ease);
}

.security__item:hover .security__item-icon {
}

.security__item-title {
  grid-area: title;
  font-size: 14.5px;
  letter-spacing: -0.005em;
}

.security__item-summary {
  grid-area: summary;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.6;
}

.security__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: clamp(20px, 2.6vw, 28px);
  padding-top: clamp(18px, 2.2vw, 24px);
  border-top: 1px solid var(--border-subtle);
}

/* 诚实边界说明：不隐藏、不缩成脚注小字 */
.security__boundary {
  display: flex;
  align-items: start;
  gap: 10px;
  flex: 1 1 420px;
  max-width: 78ch;
  color: var(--text-muted);
  font-size: 12.8px;
  line-height: 1.72;
}

.security__boundary :deep(svg) {
  margin-top: 2px;
  flex: none;
  color: var(--accent-yellow);
}

.security__more {
  flex: none;
}

/* ==========================================================================
   5. 定价预览
   ========================================================================== */
.preview-plans {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  border-top: 1px solid var(--border-subtle);
}

.preview-plan {
  display: grid;
  gap: 8px 24px;
  padding: 20px 2px;
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color var(--dur) var(--ease);
}

.preview-plan:hover {
  background: var(--bg-table-row-hover);
}

.preview-plan__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.preview-plan__name {
  font-size: 18px;
}

.preview-plan__duration {
  color: var(--text-muted);
  font-size: 11.5px;
  letter-spacing: 0.03em;
}

.preview-plan__desc {
  color: var(--text-secondary);
  font-size: 13.5px;
  line-height: 1.6;
}

.preview-plan__price {
  display: flex;
  align-items: baseline;
  gap: 10px;
  color: var(--text-primary);
  font-size: 22px;
  font-weight: 700;
}

.preview-plan__original {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 400;
}

.preview-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin-top: 24px;
}

.preview-note {
  color: var(--text-muted);
  font-size: 12.5px;
  line-height: 1.6;
}

/* ==========================================================================
   响应式
   ========================================================================== */
@media (min-width: 641px) {
  .cap-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .security__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 901px) {
  .hero__inner {
    grid-template-columns: minmax(0, 0.88fr) minmax(0, 1.12fr);
    gap: clamp(32px, 4vw, 64px);
  }

  .cap-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  /* 三步：横向流程，轨道改成水平线 */
  .flow-steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(16px, 2.4vw, 32px);
    margin-top: 8px;
  }

  .flow-steps__track {
    left: 44px;
    right: 44px;
    top: 22px;
    bottom: auto;
    width: auto;
    height: 2px;
  }

  .flow-steps__beam {
    inset: 0 auto 0 0;
    width: 42%;
    height: auto;
    background: linear-gradient(90deg, transparent, var(--accent-cyan) 50%, transparent);
    animation-name: beam-flow-x;
  }

  
  .flow-step {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding: 0 clamp(18px, 2.4vw, 32px);
    border-left: 1px solid var(--border-subtle);
  }

  .flow-step:first-child {
    padding-left: 0;
    border-left: 0;
  }

  .flow-step:last-child {
    padding-right: 0;
  }

  .flow-step__node {
    margin-bottom: 18px;
  }

  .flow-step__title {
    font-size: 18px;
  }

  .preview-plans {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: clamp(16px, 2vw, 24px);
    border-top: 0;
  }

  .preview-plan {
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    padding: 22px;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    background: var(--bg-card-soft-gradient-2);
  }

  .preview-plan:hover {
    border-color: var(--accent-blue-line);
  }
}

</style>
