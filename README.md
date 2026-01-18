# WanderInk - 旅行博客平台

[![GitHub](https://img.shields.io/badge/GitHub-wanderink--blog-blue?logo=github)](https://github.com/lairifangtang-hue/wanderink-blog)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-22.13.0-green)](https://nodejs.org/)

WanderInk 是一个现代化的旅行博客平台，专为分享世界各地的旅行故事、冒险指南和摄影作品而设计。该平台提供直观的用户界面、强大的内容管理功能和交互式世界地图，让旅行爱好者能够轻松记录和分享他们的冒险经历。

## ✨ 主要特性

### 🌍 核心功能
- **精选故事展示** - 首页展示精选旅行故事和热门文章
- **文章管理系统** - 创建、编辑和发布旅行文章
- **智能筛选** - 按旅行类型（冒险、文化、海滩、山区、城市）和关键词搜索文章
- **交互式世界地图** - Google Maps 集成，标记所有已访问地点，点击查看对应故事
- **照片画廊** - 为每篇文章添加高质量的旅行照片
- **目的地管理** - 记录和管理旅行目的地信息
- **新闻订阅** - 邮箱订阅功能，接收最新旅行故事

### 🎨 设计特色
- **现代视觉设计** - 采用海蓝色、沙色和夕阳橙的配色方案
- **响应式布局** - 完美适配移动端、平板和桌面设备
- **优雅排版** - 使用 Playfair Display（标题）和 Poppins（正文）字体
- **流畅交互** - 平滑的悬停效果和页面过渡

### 🔐 技术特性
- **用户认证** - Manus OAuth 集成，安全的用户登录
- **数据库管理** - MySQL 数据库，支持文章、目的地、照片、评论等数据
- **API 架构** - tRPC 全栈类型安全 API
- **S3 存储** - 云端照片存储和管理
- **实时更新** - React 19 + Vite 前端框架

## 🚀 快速开始

### 环境要求
- Node.js 22.13.0 或更高版本
- pnpm 10.4.1 或更高版本
- MySQL 数据库

### 安装步骤

1. **克隆仓库**
   ```bash
   git clone https://github.com/lairifangtang-hue/wanderink-blog.git
   cd wanderink-blog
   ```

2. **安装依赖**
   ```bash
   pnpm install
   ```

3. **配置环境变量**
   
   创建 `.env.local` 文件并配置以下环境变量：
   ```env
   # 数据库配置
   DATABASE_URL=mysql://user:password@localhost:3306/wanderink_blog
   
   # OAuth 配置
   VITE_APP_ID=your_app_id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://manus.im/oauth
   JWT_SECRET=your_jwt_secret
   
   # Google Maps API
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   
   # S3 存储配置
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   AWS_REGION=your_region
   AWS_S3_BUCKET=your_bucket_name
   ```

4. **初始化数据库**
   ```bash
   pnpm db:push
   ```

5. **启动开发服务器**
   ```bash
   pnpm dev
   ```

   访问 `http://localhost:3000` 查看应用

## 📖 使用指南

### 首页导航

**首页** 展示了三个主要部分：
- **精选故事** - 最新发布的旅行文章
- **热门目的地** - 已访问地点的快速浏览
- **特色功能** - 平台的核心功能介绍

### 浏览文章

1. 点击导航栏的"浏览所有故事"或访问 `/posts`
2. 使用搜索框按关键词查找文章
3. 使用类型筛选器按旅行类型筛选（冒险、文化、海滩等）
4. 点击文章卡片查看完整内容

### 查看世界地图

1. 点击首页的"查看世界地图"按钮或访问 `/map`
2. 地图显示所有已访问的目的地
3. 点击地图上的标记查看目的地信息
4. 点击"查看相关故事"链接查看该地点的旅行文章

### 订阅新闻

在首页底部的订阅区域输入邮箱地址，即可订阅最新的旅行故事和指南。

## 🏗️ 项目结构

```
wanderink-blog/
├── client/                    # 前端应用
│   ├── src/
│   │   ├── pages/            # 页面组件
│   │   │   ├── Home.tsx      # 首页
│   │   │   ├── Posts.tsx     # 文章列表
│   │   │   ├── PostDetail.tsx # 文章详情
│   │   │   └── Map.tsx       # 世界地图
│   │   ├── components/       # 可复用组件
│   │   ├── lib/              # 工具函数和 tRPC 客户端
│   │   ├── App.tsx           # 主应用组件
│   │   └── index.css         # 全局样式
│   └── public/               # 静态资源
├── server/                   # 后端应用
│   ├── routers/
│   │   └── posts.ts          # 文章、目的地、订阅 API 路由
│   ├── db.ts                 # 数据库查询函数
│   ├── routers.ts            # tRPC 路由配置
│   └── _core/                # 核心框架代码
├── drizzle/                  # 数据库 schema 和迁移
│   ├── schema.ts             # 数据库表定义
│   └── migrations/           # 数据库迁移文件
├── shared/                   # 共享代码
└── package.json              # 项目依赖配置
```

## 🗄️ 数据库模型

### Posts（文章表）
```typescript
{
  id: number              // 主键
  title: string          // 文章标题
  slug: string           // URL 友好的标题
  content: string        // 文章正文（Markdown）
  excerpt: string        // 文章摘要
  featuredImage: string  // 特色图片 URL
  destinationId: number  // 关联的目的地 ID
  travelType: string     // 旅行类型（adventure, cultural, beach, mountain, city）
  authorId: number       // 作者 ID
  status: enum           // 发布状态（draft, published, archived）
  viewCount: number      // 浏览次数
  publishedAt: Date      // 发布时间
}
```

### Destinations（目的地表）
```typescript
{
  id: number             // 主键
  name: string           // 目的地名称
  country: string        // 国家
  latitude: decimal      // 纬度
  longitude: decimal     // 经度
  description: string    // 目的地描述
  coverImage: string     // 封面图片 URL
}
```

### Photos（照片表）
```typescript
{
  id: number             // 主键
  postId: number         // 关联的文章 ID
  url: string            // S3 存储的照片 URL
  caption: string        // 照片说明
  order: number          // 在画廊中的顺序
}
```

### Subscriptions（订阅表）
```typescript
{
  id: number             // 主键
  email: string          // 订阅邮箱
  status: enum           // 订阅状态（active, unsubscribed）
}
```

## 🔧 开发指南

### 添加新文章

通过 tRPC API 创建新文章：

```typescript
const createPostMutation = trpc.posts.create.useMutation();

await createPostMutation.mutateAsync({
  title: "我的旅行故事",
  slug: "my-travel-story",
  content: "# 文章内容\n\n这是一篇 Markdown 格式的文章...",
  excerpt: "文章摘要",
  featuredImage: "https://...",
  destinationId: 1,
  travelType: "adventure",
});
```

### 添加新目的地

```typescript
const createDestinationMutation = trpc.destinations.create.useMutation();

await createDestinationMutation.mutateAsync({
  name: "巴黎",
  country: "法国",
  latitude: 48.8566,
  longitude: 2.3522,
  description: "浪漫之都，艺术之城",
  coverImage: "https://...",
});
```

### 上传照片到 S3

使用后端存储 API：

```typescript
import { storagePut } from "./server/storage";

const { url } = await storagePut(
  `posts/${postId}/photo-${Date.now()}.jpg`,
  fileBuffer,
  "image/jpeg"
);
```

## 📝 API 文档

### 文章 API

**获取所有已发布文章**
```
GET /api/trpc/posts.list?input={"limit":12,"offset":0}
```

**按 slug 获取文章**
```
GET /api/trpc/posts.getBySlug?input={"slug":"article-slug"}
```

**创建新文章**
```
POST /api/trpc/posts.create
Body: {
  title: string,
  slug: string,
  content: string,
  excerpt?: string,
  featuredImage?: string,
  destinationId?: number,
  travelType?: string
}
```

### 目的地 API

**获取所有目的地**
```
GET /api/trpc/destinations.list
```

**创建新目的地**
```
POST /api/trpc/destinations.create
Body: {
  name: string,
  country: string,
  latitude: number,
  longitude: number,
  description?: string,
  coverImage?: string
}
```

### 订阅 API

**订阅邮件**
```
POST /api/trpc/subscription.subscribe
Body: { email: string }
```

**取消订阅**
```
POST /api/trpc/subscription.unsubscribe
Body: { email: string }
```

## 🎨 自定义样式

### 配色方案

项目使用 OKLCH 颜色空间定义的配色方案，在 `client/src/index.css` 中配置：

```css
:root {
  --primary: oklch(0.45 0.25 265);        /* 海蓝色 */
  --secondary: oklch(0.85 0.15 60);       /* 沙色 */
  --accent: oklch(0.6 0.22 30);           /* 夕阳橙 */
}
```

### 字体

- **标题字体**: Playfair Display（衬线字体）
- **正文字体**: Poppins（无衬线字体）

在 `client/src/index.css` 中修改字体配置：

```css
h1, h2, h3, h4, h5, h6 {
  font-family: 'Playfair Display', serif;
}

body {
  font-family: 'Poppins', sans-serif;
}
```

## 🧪 测试

运行单元测试：

```bash
pnpm test
```

查看测试覆盖率：

```bash
pnpm test:coverage
```

## 📦 构建和部署

### 生产构建

```bash
pnpm build
```

### 启动生产服务器

```bash
pnpm start
```

## 🔐 安全性

- 使用 Manus OAuth 进行安全的用户认证
- 所有 API 请求都通过 tRPC 进行类型检查
- 敏感数据存储在环境变量中
- 照片存储在 AWS S3 上，支持访问控制

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 🙋 常见问题

### Q: 如何添加新的旅行类型？

A: 在 `drizzle/schema.ts` 中修改 `travelType` 字段的枚举值，然后运行 `pnpm db:push` 进行数据库迁移。

### Q: 如何自定义首页内容？

A: 编辑 `client/src/pages/Home.tsx` 文件，修改相应的组件和内容。

### Q: 如何启用暗黑模式？

A: 在 `client/src/App.tsx` 中的 `ThemeProvider` 组件中设置 `switchable` 属性，然后用户可以通过界面切换主题。

### Q: 照片上传有大小限制吗？

A: S3 存储的默认文件大小限制为 5GB，但建议上传的照片不超过 10MB 以获得最佳性能。

## 📞 联系方式

- GitHub Issues: [提交问题](https://github.com/lairifangtang-hue/wanderink-blog/issues)
- 项目讨论: [GitHub Discussions](https://github.com/lairifangtang-hue/wanderink-blog/discussions)

## 🙏 致谢

感谢所有为这个项目做出贡献的人！

---

**开始你的旅行故事之旅吧！** ✈️🌍📸
