<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '@/components/AppIcon.vue'
import { FALLBACK_PRICING, type PricingPlan } from '@/data/pricing'
import { formatPriceCompact } from '@/utils/format'

/**
 * 定价页首屏的视觉主角：套餐周期对比。
 *
 * 正文的套餐卡展示完整权益，这里只强调「买多久、多少钱、每天折算」，
 * 让首屏直接回答「多长周期、什么价位」。
 */
const props = withDefaults(
  defineProps<{ plans?: PricingPlan[] }>(),
  { plans: () => FALLBACK_PRICING },
)

/** 单位换算成天数，仅用于「每天折算」的比较 */
const DAYS_PER_UNIT: Record<PricingPlan['durationUnit'], number> = {
  days: 1,
  months: 30,
  quarters: 90,
  years: 365,
}

const rows = computed(() => {
  const list = props.plans.slice(0, 4)
  const perDays = list.map((plan) => {
    // 永久版没有明确时长，按 10 年折算仅作展示
    const days = plan.isLifetime ? 3650 : plan.durationValue * DAYS_PER_UNIT[plan.durationUnit]
    return plan.priceCents / Math.max(days, 1)
  })
  const maxPerDay = Math.max(...perDays)

  return list.map((plan, index) => {
    const perDay = perDays[index] ?? 0
    return {
      code: plan.code,
      name: plan.name,
      duration: plan.durationLabel,
      price: formatPriceCompact(plan.priceCents),
      perDay: plan.priceCents > 0 ? `¥${perDay.toFixed(2)}/天` : '—',
      // 条长代表每日成本：越短越便宜，直观体现「周期越长越划算」
      barWidth: maxPerDay > 0 ? `${Math.max((perDay / maxPerDay) * 100, 8)}%` : '0%',
      featured: plan.badge === '推荐',
      isLifetime: plan.isLifetime,
    }
  })
})
</script>

<template>
  <div class="price-viz" role="img" aria-label="deploygo 授权套餐价格区间示意">
    <div class="price-viz__head">
      <span class="price-viz__label mono">授权周期</span>
      <span class="price-viz__hint">
        <AppIcon name="info" :size="12" />
        全部含同一套部署引擎
      </span>
    </div>

    <ul class="price-viz__list">
      <li
        v-for="row in rows"
        :key="row.code"
        class="price-viz__row"
        :class="{ 'is-featured': row.featured, 'is-lifetime': row.isLifetime }"
       
      >
        <div class="price-viz__left">
          <span class="price-viz__name">{{ row.name }}</span>
          <span class="price-viz__duration mono">{{ row.duration }}</span>
        </div>

        <div class="price-viz__perday">
          <span class="price-viz__perday-bar" :style="{ '--w': row.barWidth }" />
          <span class="price-viz__perday-text mono">{{ row.perDay }}</span>
        </div>

        <div class="price-viz__right">
          <span class="price-viz__price mono">{{ row.price }}</span>
          <span v-if="row.featured" class="price-viz__badge">推荐</span>
          <span v-else-if="row.isLifetime" class="price-viz__badge price-viz__badge--muted">买断</span>
        </div>
      </li>
    </ul>

    <div class="price-viz__foot">
      <span class="price-viz__trial">
        <span class="price-viz__dot" />
        90 天免费试用，无需注册
      </span>
      <span class="mono price-viz__pay">暂未接入在线支付</span>
    </div>
  </div>
</template>

<style scoped>
/* 极简黑：纯色面板 + 细边框，无辉光、无渐变装饰 */
.price-viz {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--bg-secondary);
  padding: clamp(18px, 2.2vw, 26px);
}

.price-viz__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 4px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--border-subtle);
}

.price-viz__label {
  color: var(--text-muted);
  font-size: 10.5px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.price-viz__hint {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--text-muted);
  font-size: 11px;
}

.price-viz__list {
  display: grid;
}

.price-viz__row {
  display: grid;
  grid-template-columns: 1fr auto;
  grid-template-areas:
    'left right'
    'bar bar';
  gap: 8px 12px;
  padding: 14px 0;
  border-bottom: 1px solid var(--border-subtle);
}

.price-viz__row:last-child {
  border-bottom: 0;
}

.price-viz__left {
  grid-area: left;
  display: flex;
  align-items: baseline;
  gap: 9px;
  min-width: 0;
}

.price-viz__name {
  color: var(--text-primary);
  font-size: 14.5px;
  font-weight: 600;
}

.price-viz__row:not(.is-featured) .price-viz__name {
  color: var(--text-secondary);
}

.price-viz__duration {
  color: var(--text-muted);
  font-size: 10.5px;
}

.price-viz__right {
  grid-area: right;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.price-viz__price {
  color: var(--text-primary);
  font-size: 17px;
  font-weight: 600;
}

.price-viz__badge {
  color: var(--text-muted);
  font-family: var(--font-code);
  font-size: 9.5px;
  letter-spacing: 0.06em;
}

.price-viz__badge--muted {
  color: var(--text-decorative);
}

/* 每日折算条：条越长=每日成本越高，直观体现「周期越长越便宜」 */
.price-viz__perday {
  grid-area: bar;
  display: flex;
  align-items: center;
  gap: 10px;
}

.price-viz__perday-bar {
  flex: 1;
  min-width: 0;
  height: 2px;
  background: linear-gradient(
    90deg,
    var(--text-muted) 0%,
    var(--text-muted) var(--w),
    var(--border-subtle) var(--w),
    var(--border-subtle) 100%
  );
  opacity: 0.7;
}

.price-viz__perday-text {
  flex: none;
  color: var(--text-muted);
  font-size: 10px;
}

.price-viz__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px solid var(--border-subtle);
}

.price-viz__trial {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--text-secondary);
  font-size: 12.5px;
  font-weight: 500;
}

.price-viz__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-green);
}

.price-viz__pay {
  color: var(--text-muted);
  font-size: 10.5px;
}

@media (min-width: 640px) {
  .price-viz__row {
    grid-template-columns: minmax(0, 1fr) minmax(90px, 0.9fr) auto;
    grid-template-areas: 'left bar right';
    align-items: center;
    gap: 16px;
  }
}
</style>
