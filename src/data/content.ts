/**
 * 官网文案与结构化内容。
 *
 * 事实来源：deploygo/README.md、deploygo/PRODUCT_COPY.md、deploygo/src/DemoApp.vue。
 * 这里只放可被多个页面复用、或需要保持顺序的内容；页面独占的说明文字写在各自的视图里。
 */

import type { IconName } from '@/components/AppIcon.vue'

/** 首页核心能力 4 项 */
export interface HomeCapability {
  id: string
  title: string
  summary: string
  icon: IconName
}

export const HOME_CAPABILITIES: HomeCapability[] = [
  {
    id: 'one-click',
    title: '一键部署',
    summary: '构建完点一次，上传发布全自动。',
    icon: 'upload-cloud',
  },
  {
    id: 'zero-downtime',
    title: '零停机发布',
    summary: '发布过程中旧页面一直可用，不白屏。',
    icon: 'layers',
  },
  {
    id: 'history',
    title: '版本回滚',
    summary: '每次发布都有记录，有问题点一次退回。',
    icon: 'history',
  },
  {
    id: 'duplicate-guard',
    title: '重复发布拦截',
    summary: '产物没变就直接拦下，不做无效上传。',
    icon: 'shield',
  },
]

export interface FlowStep {
  index: string
  title: string
  summary: string
}

/** 三步接入 */
export const FLOW_STEPS: FlowStep[] = [
  {
    index: '01',
    title: '挂载通知组件',
    summary: '8 个框架版本挑一个，放进业务项目根组件。',
  },
  {
    index: '02',
    title: '按原方式构建',
    summary: 'npm、pnpm、yarn 都不改，构建流程照旧。',
  },
  {
    index: '03',
    title: '桌面端一键部署',
    summary: '服务器与项目配置一次，之后构建加点击。',
  },
]

export interface ReleasePhase {
  index: string
  title: string
  summary: string
  effect: string
}

/** 零停机发布顺序的 3 个阶段 */
export const RELEASE_PHASES: ReleasePhase[] = [
  {
    index: '1',
    title: '同步静态资源',
    summary: '新的带 hash 资源先传到本次 release 目录，入口文件暂不动。',
    effect: '线上无变化，旧入口继续指向旧资源。',
  },
  {
    index: '2',
    title: '替换 index.html',
    summary: '入口文件原子替换，新访客进入新版本。',
    effect: '新版本生效，旧页面不会白屏。',
  },
  {
    index: '3',
    title: '替换 version.json',
    summary: '最后写入版本号，通知组件轮询到变化后提示刷新。',
    effect: '版本切换由用户自己刷新完成。',
  },
]

/** 适用项目 */
export const FIT_ITEMS: string[] = [
  'Vue、React、Angular 做的 SPA',
  'Vite、Webpack 等产出的静态站点',
  '带 hash 资源名，Nginx 托管',
  '要频繁发版的后台、活动页、官网',
  '没有专职 DevOps 的小团队',
  '要留历史版本、随时退回的项目',
]

/** 暂不适合的项目 */
export const UNFIT_ITEMS: string[] = [
  '需要 Node 进程常驻的 SSR 项目',
  '不产出静态入口文件的项目',
  '每次发布必须清空旧资源的场景',
  '没有 hash 资源名、缓存不可控的项目',
  '需要多环境编排、灰度发布的团队',
]

/** 条件支持的项目 */
export const CONDITIONAL_ITEMS: string[] = [
  'Next.js 静态导出',
  'Nuxt 静态生成',
  'Astro 静态站点',
  '其他能静态导出的框架',
]

export interface SupportCell {
  text: string
  included: boolean
}

export interface CompareRow {
  label: string
  openSource: SupportCell
  full: SupportCell
}

/** 开源版 vs 完整版 */
export const OPEN_SOURCE_COMPARISON: CompareRow[] = [
  {
    label: '桌面端界面（Vue 3 + Naive UI + Pinia）',
    openSource: { text: '开源', included: true },
    full: { text: '同源', included: true },
  },
  {
    label: '8 个框架的更新通知组件',
    openSource: { text: '开源，可独立用', included: true },
    full: { text: '开源', included: true },
  },
  {
    label: '零停机发布方案与目录约定文档',
    openSource: { text: '开源', included: true },
    full: { text: '开源', included: true },
  },
  {
    label: 'Rust 后端架构骨架',
    openSource: { text: '开源骨架与桩实现', included: true },
    full: { text: '完整实现', included: true },
  },
  {
    label: '部署引擎与授权系统',
    openSource: { text: '不含', included: false },
    full: { text: '完整', included: true },
  },
]

export interface SecurityItem {
  id: string
  title: string
  summary: string
  detail: string
}

/** 安全设计 4 项 */
export const SECURITY_ITEMS: SecurityItem[] = [
  {
    id: 'local-only',
    title: '纯本地，无云端',
    summary: '桌面应用不连任何远端服务，凭证不上云。',
    detail: '凭证与部署流量只在你的电脑与服务器之间通过 SSH 直连。',
  },
  {
    id: 'aes',
    title: 'AES-256-GCM 加密存储',
    summary: '密码口令加密后存本地库，每次用随机 nonce 与认证标签。',
    detail: '解密密钥存在本机用户数据目录，Unix 下权限为 0600。',
  },
  {
    id: 'argon2',
    title: 'Argon2id 加密备份',
    summary: '导出凭证必须设口令，用 Argon2id 派生密钥加密。',
    detail: '不设口令就无法导出；文件泄露也还原不出凭证。',
  },
  {
    id: 'zeroize',
    title: '内存清零与日志脱敏',
    summary: '密钥用后立即从内存擦除（zeroize），日志不出现口令。',
    detail: '部署日志与调试输出都不包含密码、口令字段。',
  },
]

export const THREAT_MODEL_NOTE =
  '密钥保存在本机，能完全控制你电脑的攻击者理论上可以还原凭证，所有本地加密工具都有这条边界。别在共享设备上存生产凭证；删除应用数据目录即可清空全部凭证。'

/** 功能页：逐项展开的能力 */
export interface FeatureSection {
  id: string
  title: string
  summary: string
  points: string[]
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: 'deploy',
    title: '一键部署',
    summary: '选项目、点部署，产物识别、版本准备、上传与发布自动跑完。',
    points: [
      '自动找到最终构建目录',
      '自动生成 release 名称与版本号',
      '远端自动建好发布与备份目录',
      '发布结果写入部署历史',
      '同一份产物不允许重复上线',
    ],
  },
  {
    id: 'release-semantics',
    title: '零停机发布语义',
    summary: '顺序是固定方案：资源先走，入口第二步，版本号最后一步。',
    points: [
      '同步资源时旧入口仍指向旧资源',
      '原子替换入口，新访客进新版',
      '最后写版本号，提示刷新',
      '任一步失败都不破坏线上',
      'live 软链分离，回滚只改指向',
    ],
  },
  {
    id: 'rollback',
    title: '版本历史与回滚',
    summary: '每次发布都是一条可查记录，退回时不用 ssh 翻服务器目录。',
    points: [
      '按项目、服务器、状态、时间筛选',
      '保留版本数可配置，超出自动清理',
      '回滚走同一套流程，不依赖远端脚本',
      '回滚同样记入历史，可查可追溯',
    ],
  },
  {
    id: 'guard',
    title: '重复发布拦截',
    summary: '产物内容指纹和上次一样就直接拦，不产生上传流量。',
    points: [
      '比对在发布准备阶段完成，不上传多余文件',
      '拦截时提示「与最近一次发布内容一致」',
      '重新构建、产物变了才能再发',
      '历史里不会堆满内容相同的版本',
    ],
  },
  {
    id: 'cache',
    title: '缓存策略与版本感知',
    summary: '更新提示不出现，九成是缓存问题。文档给了能直接抄的 Nginx 配置。',
    points: [
      '入口与版本文件禁止强缓存',
      '带 hash 的资源可设一年 immutable',
      '组件每 60 秒轮询版本文件',
      '页面重新可见时补一次检查',
    ],
  },
  {
    id: 'security',
    title: '凭证安全与日志',
    summary: '凭证不出本机，日志层面也保持克制。',
    points: [
      'AES-256-GCM 加密，随机 nonce',
      'Argon2id 派生密钥加密备份',
      '密码与派生密钥用完立即擦除',
      '日志与调试输出不含口令',
    ],
  },
]

export interface CacheRule {
  path: string
  header: string
  reason: string
}

/** 缓存建议表格 */
export const CACHE_RULES: CacheRule[] = [
  {
    path: '/index.html',
    header: 'no-store, no-cache, must-revalidate',
    reason: '入口必须每次回源，否则新版本不生效',
  },
  {
    path: '/version.json',
    header: 'no-store, no-cache, must-revalidate',
    reason: '通知组件靠它判断版本变化',
  },
  {
    path: '/assets/*（带 hash）',
    header: 'public, max-age=31536000, immutable',
    reason: '内容变了就改名，可以长期缓存',
  },
  {
    path: '其他静态文件（无 hash）',
    header: 'public, max-age=3600',
    reason: '没有指纹，折中处理并配合 CDN 刷新',
  },
]

export interface FrameworkRow {
  framework: string
  tooling: string
  artifact: string
  support: '支持' | '条件支持' | '不支持'
  note: string
}

/** 框架支持矩阵 */
export const FRAMEWORK_MATRIX: FrameworkRow[] = [
  {
    framework: 'Vue 2 / Vue 3',
    tooling: 'Vite、Vue CLI、Webpack',
    artifact: 'dist/',
    support: '支持',
    note: '组件有 TS / JS 两种写法',
  },
  {
    framework: 'React',
    tooling: 'Vite、Create React App、Webpack',
    artifact: 'build/ 或 dist/',
    support: '支持',
    note: '提供 TSX 组件',
  },
  {
    framework: 'Angular',
    tooling: 'Angular CLI',
    artifact: 'dist/<project>/browser/',
    support: '支持',
    note: 'Standalone 组件',
  },
  {
    framework: 'Svelte',
    tooling: 'Vite + Svelte',
    artifact: 'dist/',
    support: '支持',
    note: '单文件组件',
  },
  {
    framework: '纯 HTML / CSS / JS',
    tooling: '任意构建方式或无构建',
    artifact: '含 index.html 的任意目录',
    support: '支持',
    note: '零依赖脚本直接引入',
  },
  {
    framework: 'Next.js 静态导出',
    tooling: 'next build（output: export）',
    artifact: 'out/',
    support: '条件支持',
    note: '只限静态导出，不能有 Node 运行时',
  },
  {
    framework: 'Nuxt 静态生成',
    tooling: 'nuxt generate',
    artifact: '.output/public/',
    support: '条件支持',
    note: '需要完全静态化',
  },
  {
    framework: 'Astro',
    tooling: 'astro build',
    artifact: 'dist/',
    support: '条件支持',
    note: '不含 SSR adapter 的产物',
  },
  {
    framework: 'SSR / Node 常驻服务',
    tooling: 'Next.js、Nuxt SSR 等',
    artifact: '需要 Node 进程',
    support: '不支持',
    note: '发布物不是静态文件',
  },
]

export interface CompareColumnRow {
  label: string
  manual: string
  ci: string
  deploygo: string
}

/** 与手动 SSH、通用 CI 的对比 */
export const WORKFLOW_COMPARISON: CompareColumnRow[] = [
  {
    label: '初始接入成本',
    manual: '低，但每次都要手工操作',
    ci: '中，要写流水线并管密钥',
    deploygo: '低，填服务器与项目即可',
  },
  {
    label: '版本留存与回滚',
    manual: '靠手工备份目录',
    ci: '要自己实现制品留存',
    deploygo: '按保留版本数自动管理',
  },
  {
    label: '回滚耗时',
    manual: '几分钟到几十分钟',
    ci: '重跑一次流水线',
    deploygo: '历史里点一次',
  },
  {
    label: '零停机发布顺序',
    manual: '靠个人经验',
    ci: '要自己写脚本保证',
    deploygo: '固定顺序，无需操心',
  },
  {
    label: '重复发布拦截',
    manual: '没有',
    ci: '要自己实现',
    deploygo: '产物内容比对',
  },
  {
    label: '要维护的基础设施',
    manual: '无',
    ci: 'Runner、密钥、流水线',
    deploygo: '一台装了桌面端的电脑',
  },
  {
    label: '适合场景',
    manual: '一次性、低频发布',
    ci: '多环境、复杂流程、多人协作',
    deploygo: '静态站点、频繁发版的小团队',
  },
]

/** 购买流程 4 步 */
export const PURCHASE_STEPS: { index: string; title: string; detail: string }[] = [
  { index: '01', title: '选择套餐并提交意向', detail: '在定价页选授权时长，填姓名与联系方式。' },
  { index: '02', title: '人工确认套餐与金额', detail: '我们通过你留的联系方式确认套餐、金额与开票信息。' },
  { index: '03', title: '完成付款', detail: '按约定方式付款，本期暂未接入在线支付。' },
  { index: '04', title: '接收授权码并激活', detail: '授权码签发后，在桌面端激活页粘贴即可。' },
]
