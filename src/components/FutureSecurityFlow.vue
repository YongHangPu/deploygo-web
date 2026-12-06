<script setup lang="ts">
import AppIcon from '@/components/AppIcon.vue'

/**
 * 安全区块的核心可视化：你的电脑 ──SSH 直连── 你的服务器。
 *
 * 中间的「云端中转」节点被明确划断并置灰，用一条断开的虚线 + 叉号表达
 * 「没有第三方中转」。纯 CSS/SVG 绘制，不依赖 canvas 与第三方库。
 */
</script>

<template>
  <div class="flow" role="img" aria-label="数据流示意图：你的电脑与你的服务器之间是 SSH 直连，中间的第三方云端节点被划断，不参与任何中转。">
    <!-- 端点：你的电脑 -->
    <div class="flow__node flow__node--local">
      <span class="flow__glyph">
        <AppIcon name="monitor" :size="20" />
      </span>
      <span class="flow__meta">
        <span class="flow__label">你的电脑</span>
        <span class="flow__note mono">deploygo 桌面端</span>
      </span>
      <span class="flow__badge"><span class="dot flow__dot" />本地</span>
    </div>

    <!-- 链路：SSH 直连，静态方向标记 -->
    <div class="flow__link">
      <span class="flow__rail">
        <span class="flow__pulse" />
        <span class="flow__pulse flow__pulse--delay" />
      </span>
      <span class="flow__link-label mono">
        <AppIcon name="lock" :size="12" />
        SSH 直连
      </span>
      <span class="flow__link-sub">凭证不经过任何中间节点</span>

      <!-- 被划断的第三方节点 -->
      <span class="flow__blocked" aria-hidden="true">
        <span class="flow__blocked-node">
          <AppIcon name="close" :size="12" :stroke-width="2.2" />
          云端中转
        </span>
        <span class="flow__blocked-text">
          <AppIcon name="minus" :size="11" :stroke-width="2.4" />
          不存在
        </span>
      </span>
    </div>

    <!-- 端点：你的服务器 -->
    <div class="flow__node flow__node--remote">
      <span class="flow__glyph">
        <AppIcon name="server" :size="20" />
      </span>
      <span class="flow__meta">
        <span class="flow__label">你的服务器</span>
        <span class="flow__note mono">:22 · 你的主机</span>
      </span>
      <span class="flow__badge"><span class="dot flow__dot" />直连</span>
    </div>
  </div>
</template>

<style scoped>
.flow {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--accent-green-line);
  border-radius: var(--radius-md);
  background:
    linear-gradient(180deg, rgba(53, 224, 138, 0.06), transparent 55%),
    var(--bg-soft-panel-2);
}

/* —— 端点 —— */
.flow__node {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-inset);
}

.flow__node--local {
  box-shadow: inset 0 0 22px -12px rgba(78, 168, 255, 0.9);
}

.flow__node--remote {
  box-shadow: inset 0 0 22px -12px rgba(53, 224, 138, 0.9);
}

.flow__glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex: none;
  border: 1px solid var(--accent-blue-line);
  border-radius: var(--radius-sm);
  background: var(--accent-blue-soft);
  color: var(--accent-blue);
}

.flow__node--remote .flow__glyph {
  border-color: var(--accent-green-line);
  background: var(--accent-green-soft);
  color: var(--accent-green);
}

.flow__meta {
  display: grid;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.flow__label {
  color: var(--text-primary);
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.flow__note {
  color: var(--text-muted);
  font-size: 11.5px;
  letter-spacing: 0.01em;
}

.flow__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  padding: 3px 9px;
  border: 1px solid var(--accent-green-line);
  border-radius: 999px;
  background: var(--accent-green-soft);
  color: var(--accent-green);
  font-family: var(--font-code);
  font-size: 10.5px;
  letter-spacing: 0.06em;
}

.flow__dot {
  background: currentColor;
  box-shadow: 0 0 0 3px var(--accent-green-soft);
}

/* —— 链路 —— */
.flow__link {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  padding: 26px 10px 30px;
  text-align: center;
}

/* 竖向轨道（移动端） */
.flow__rail {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-50%);
  background: linear-gradient(180deg, var(--accent-blue-line), var(--accent-green-line));
  overflow: hidden;
}

/* 链路上的静态方向标记 */
.flow__pulse {
  position: absolute;
  left: 50%;
  width: 5px;
  height: 5px;
  margin-left: -2.5px;
  border-radius: 50%;
  background: var(--text-secondary);
}

.flow__link-label {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border: 1px solid var(--accent-blue-line);
  border-radius: 999px;
  background: var(--bg-primary);
  color: var(--text-accent-soft);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.flow__link-sub {
  position: relative;
  color: var(--text-muted);
  font-size: 11.5px;
}

/* —— 被划断的第三方节点 —— */
.flow__blocked {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 4px;
  margin-top: 10px;
  color: var(--text-muted);
}

/* 节点本体：虚线框 + 对角划线 + 删除线 */
.flow__blocked-node {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border: 1px dashed var(--accent-red-line);
  border-radius: 6px;
  background: var(--accent-red-soft);
  color: var(--text-chip-red);
  font-family: var(--font-code);
  font-size: 11px;
  letter-spacing: 0.04em;
  text-decoration: line-through;
  text-decoration-color: var(--accent-red-line);
  text-decoration-thickness: 1.5px;
}

/* 斜向切断线，表达「这条路不存在」 */
.flow__blocked-node::after {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: 6px;
  background: linear-gradient(
    to bottom right,
    transparent calc(50% - 0.7px),
    var(--accent-red) calc(50% - 0.7px),
    var(--accent-red) calc(50% + 0.7px),
    transparent calc(50% + 0.7px)
  );
  opacity: 0.72;
  pointer-events: none;
}

.flow__blocked-text {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--text-muted);
  font-family: var(--font-code);
  font-size: 10px;
  letter-spacing: 0.1em;
}


/* —— 桌面端：横向链路 —— */
@media (min-width: 768px) {
  .flow {
    grid-template-columns: minmax(0, 1fr) minmax(180px, 0.9fr) minmax(0, 1fr);
    align-items: center;
    gap: 0;
    padding: 24px;
  }

  .flow__link {
    padding: 0 14px;
    align-self: stretch;
    align-content: center;
    row-gap: 6px;
  }

  .flow__rail {
    top: 50%;
    bottom: auto;
    left: 0;
    right: 0;
    width: auto;
    height: 2px;
    transform: translateY(-50%);
    background: linear-gradient(90deg, var(--accent-blue-line), var(--accent-green-line));
  }

}

</style>
