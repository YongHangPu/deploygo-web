/** FAQ 内容与 FAQPage 结构化数据构建（纯数据 + 纯函数，便于单测） */

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqGroup {
  id: string
  title: string
  summary: string
  items: FaqItem[]
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'purchase',
    title: '购买与授权',
    summary: '授权形式、试用、换机与升级置换。',
    items: [
      {
        id: 'payment',
        question: '现在可以在线支付吗？',
        answer:
          '不能，本期未接入在线支付。在定价页提交购买意向即可，我们联系你确认套餐与金额，再人工签发授权码。',
      },
      {
        id: 'license-form',
        question: '授权是什么形式，怎么激活？',
        answer:
          '一串带签名的授权码。在桌面端激活页粘贴即可完成激活；离线内网设备也能本地激活，只是后台没有记录。',
      },
      {
        id: 'devices',
        question: '一份授权可以几台机器使用？',
        answer:
          '一码一机，同一份授权只绑定一台设备。同设备重复激活是幂等的；换电脑联系管理员重置激活后重新绑定。',
      },
      {
        id: 'trial',
        question: '90 天试用需要注册账号吗？',
        answer: '不需要。从 GitHub Releases 下载官方完整版就能试用 90 天，不用注册，也不收集你的服务器信息。',
      },
      {
        id: 'upgrade',
        question: '已经买了短周期套餐，可以换成年付或永久版吗？',
        answer:
          '可以。系统按剩余时长折算金额抵扣新套餐，人工确认后签发新授权码，旧授权同时作废。',
      },
    ],
  },
  {
    id: 'usage',
    title: '接入与发布',
    summary: '组件接入、构建、缓存与失败处理。',
    items: [
      {
        id: 'build',
        question: '业务项目需要改构建流程吗？',
        answer: '不需要。构建命令照旧，deploygo 只读产物目录，不碰你的构建配置。',
      },
      {
        id: 'component',
        question: '为什么页面里要挂载更新通知组件？',
        answer:
          '它轮询线上 version.json，发现版本变化就提示用户刷新。入口切换后，已打开的页面靠它感知新版本。',
      },
      {
        id: 'no-prompt',
        question: '更新提示一直不出现怎么办？',
        answer: '先查缓存：index.html 与 version.json 不能强缓存。再确认版本文件已替换、轮询路径正确。',
      },
      {
        id: 'ssr',
        question: '支持 SSR 服务端渲染项目吗？',
        answer:
          '不支持。只接受能构建成静态产物的项目。Next.js 用静态导出、Nuxt 用静态生成，产物是静态文件就能发布。',
      },
      {
        id: 'failure',
        question: '发布失败会不会把线上搞挂？',
        answer:
          '设计上不会。资源、入口、版本号分开处理，任一步失败都不破坏当前 live 版本，需要时回滚到上个稳定版。',
      },
      {
        id: 'duplicate',
        question: '重复发布拦截是怎么判断的？',
        answer: '比对本次产物与上次发布的内容指纹，完全一致就直接拦截，不做重复上传，也不留重复记录。',
      },
    ],
  },
  {
    id: 'security',
    title: '安全',
    summary: '凭证存储、网络边界与日志。',
    items: [
      {
        id: 'upload',
        question: 'deploygo 会把我的服务器信息上传到云端吗？',
        answer:
          '不会。它是纯本地桌面应用，不连任何远端服务，凭证与部署流量只在你电脑和服务器之间走 SSH 直连。',
      },
      {
        id: 'storage',
        question: '服务器密码保存在哪里？',
        answer: '加密后存本机数据库。AES-256-GCM，每次随机 nonce 与认证标签，密钥在本机数据目录（Unix 0600）。',
      },
      {
        id: 'boundary',
        question: '加密的边界在哪里？',
        answer:
          '密钥保存在本机，能完全控制你电脑的攻击者理论上可以还原凭证。别在共享或不可信的设备上存生产凭证。',
      },
    ],
  },
  {
    id: 'open-source',
    title: '开源',
    summary: '开源仓库包含什么，与完整版是什么关系。',
    items: [
      {
        id: 'build-full',
        question: '开源仓库能自己编译出完整功能吗？',
        answer:
          '不能。部署引擎与授权系统不在开源仓库里。自建得到的是展示版，能看全部界面，部署操作会引导下载完整版。',
      },
      {
        id: 'why-partial',
        question: '为什么不全开源？',
        answer:
          '界面、8 个框架的更新通知组件与零停机发布方案已完整开源，可自由复用。部署引擎和授权系统支撑后续开发。',
      },
      {
        id: 'standalone',
        question: '更新通知组件可以脱离 deploygo 单独使用吗？',
        answer: '可以。组件只依赖按约定生成的 version.json，和桌面端完全解耦，任何前端项目都能接入。',
      },
      {
        id: 'license',
        question: '开源协议是什么？',
        answer: '开源仓库采用 MIT 协议，更新通知组件同样可以免费用在商业项目里。',
      },
    ],
  },
]

/** 首页展示的 FAQ 子集（安全 + 试用相关） */
export const HOME_FAQ_IDS = ['upload', 'storage', 'boundary', 'trial']

/** 按 id 取问答，找不到时返回 undefined */
export function findFaqItem(id: string, groups: readonly FaqGroup[] = FAQ_GROUPS): FaqItem | undefined {
  for (const group of groups) {
    const found = group.items.find((item) => item.id === id)
    if (found) return found
  }
  return undefined
}

/** 按 id 列表取问答，保持传入顺序 */
export function pickFaqItems(ids: readonly string[], groups: readonly FaqGroup[] = FAQ_GROUPS): FaqItem[] {
  return ids
    .map((id) => findFaqItem(id, groups))
    .filter((item): item is FaqItem => Boolean(item))
}

/** 展平所有问答 */
export function flattenFaq(groups: readonly FaqGroup[] = FAQ_GROUPS): FaqItem[] {
  return groups.flatMap((group) => group.items)
}

/** FAQPage JSON-LD，用于 /faq 页面 */
export function buildFaqPageJsonLd(groups: readonly FaqGroup[] = FAQ_GROUPS): Record<string, unknown> {
  const items = flattenFaq(groups)
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}
