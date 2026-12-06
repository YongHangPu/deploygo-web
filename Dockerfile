# ============ 构建阶段 ============
FROM node:24-alpine AS build

WORKDIR /app

# 走国内镜像：服务器直连 registry.npmjs.org 常因 IPv6 解析超时（单包 10~40s，易触发构建超时）。
# npm_config_registry 供 npm 使用（装 pnpm 本身）；pnpm 不读该环境变量，靠下方 COPY 的 .npmrc。
ENV npm_config_registry=https://registry.npmmirror.com

# 使用与仓库一致的 pnpm 版本（package.json packageManager: pnpm@11.24.0）
RUN npm install -g pnpm@11.24.0

# 先只安装依赖，利用镜像层缓存（.npmrc 让 pnpm 走 npmmirror）
COPY .npmrc package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .

# 构建期注入的站点配置（sitemap / canonical / og:url 使用 VITE_SITE_URL）
ARG VITE_API_BASE=/api
ARG VITE_SITE_URL=https://deploygo.example.com
ENV VITE_API_BASE=${VITE_API_BASE} \
    VITE_SITE_URL=${VITE_SITE_URL}

RUN pnpm build

# ============ 运行阶段 ============
FROM nginx:alpine AS runtime

# 站点配置：静态托管 + /api/ 反向代理到 compose 服务 api:3000
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 预渲染站点（每个路由是 dist/<route>/index.html）
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
