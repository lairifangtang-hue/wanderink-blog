# WanderInk 快速开始指南

本指南将帮助您在 5 分钟内启动和运行 WanderInk 旅行博客。

## 📋 前置要求

- Node.js 22.13.0 或更高版本
- pnpm 10.4.1 或更高版本
- Git
- MySQL 数据库（本地或远程）

## 🚀 快速启动

### 1. 克隆项目

```bash
git clone https://github.com/lairifangtang-hue/wanderink-blog.git
cd wanderink-blog
```

### 2. 安装依赖

```bash
pnpm install
```

### 3. 配置数据库

创建 `.env.local` 文件：

```bash
cp .env.example .env.local
```

编辑 `.env.local` 并配置数据库连接字符串：

```env
DATABASE_URL=mysql://root:password@localhost:3306/wanderink_blog
```

### 4. 初始化数据库

```bash
pnpm db:push
```

这个命令会：
- 生成数据库迁移文件
- 创建所有必需的表
- 设置表关系和索引

### 5. 启动开发服务器

```bash
pnpm dev
```

打开浏览器访问 `http://localhost:3000`

## ✅ 验证安装

访问以下页面确认一切正常：

- **首页**: http://localhost:3000/
- **文章列表**: http://localhost:3000/posts
- **世界地图**: http://localhost:3000/map

## 📝 添加示例数据

### 创建示例目的地

在浏览器开发者工具中运行以下代码：

```javascript
// 通过 API 创建目的地
fetch('http://localhost:3000/api/trpc/destinations.create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    input: {
      name: '巴黎',
      country: '法国',
      latitude: 48.8566,
      longitude: 2.3522,
      description: '浪漫之都，艺术之城',
      coverImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'
    }
  })
})
```

### 创建示例文章

```javascript
fetch('http://localhost:3000/api/trpc/posts.create', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    input: {
      title: '在巴黎的浪漫之旅',
      slug: 'romantic-paris-journey',
      content: '# 巴黎之旅\n\n这是一次难忘的旅行...',
      excerpt: '探索巴黎的艺术、美食和浪漫',
      destinationId: 1,
      travelType: 'cultural',
      featuredImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34'
    }
  })
})
```

## 🔧 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发服务器 |
| `pnpm build` | 构建生产版本 |
| `pnpm start` | 启动生产服务器 |
| `pnpm test` | 运行单元测试 |
| `pnpm format` | 格式化代码 |
| `pnpm db:push` | 应用数据库迁移 |
| `pnpm check` | 检查 TypeScript 类型 |

## 🎨 自定义配置

### 修改网站标题

编辑 `client/index.html`：

```html
<title>WanderInk - 您的旅行故事</title>
```

### 修改配色方案

编辑 `client/src/index.css`：

```css
:root {
  --primary: oklch(0.45 0.25 265);        /* 主色 */
  --secondary: oklch(0.85 0.15 60);       /* 次色 */
  --accent: oklch(0.6 0.22 30);           /* 强调色 */
}
```

### 修改字体

编辑 `client/index.html` 的 `<head>` 部分：

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
```

## 🐛 常见问题

### 数据库连接错误

**问题**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**解决方案**:
1. 确保 MySQL 服务正在运行
2. 检查 `.env.local` 中的数据库 URL
3. 确保数据库用户名和密码正确

### 端口 3000 已被占用

**问题**: `Error: listen EADDRINUSE: address already in use :::3000`

**解决方案**:
```bash
# 查找占用端口 3000 的进程
lsof -i :3000

# 杀死进程（macOS/Linux）
kill -9 <PID>

# 或使用不同的端口
PORT=3001 pnpm dev
```

### 构建失败

**问题**: `Build failed with error`

**解决方案**:
```bash
# 清除缓存
rm -rf node_modules .next dist

# 重新安装依赖
pnpm install

# 重新构建
pnpm build
```

## 📚 下一步

- 阅读 [README.md](README.md) 了解完整文档
- 查看 [CONTRIBUTING.md](CONTRIBUTING.md) 学习如何贡献
- 浏览 [GitHub Issues](https://github.com/lairifangtang-hue/wanderink-blog/issues) 了解已知问题

## 🆘 获取帮助

- 📖 [项目文档](README.md)
- 💬 [GitHub Discussions](https://github.com/lairifangtang-hue/wanderink-blog/discussions)
- 🐛 [报告 Bug](https://github.com/lairifangtang-hue/wanderink-blog/issues)

---

祝您使用愉快！🌍✈️📸
