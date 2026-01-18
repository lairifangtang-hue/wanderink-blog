# WanderInk 设计参考和视觉风格指南

## 设计灵感来源
基于旅行博客设计最佳实践，WanderInk采用以下设计原则：

### 视觉风格特征
1. **摄影为中心**：大幅高质量照片作为主要视觉元素，展示目的地的美景
2. **极简主义布局**：清晰的白色或浅色背景，让照片成为焦点
3. **优雅的排版**：使用衬线字体（如Playfair Display）和无衬线字体（如Poppins）的组合
4. **自然的配色**：
   - 主色：海蓝色（#1E5A96 或 #0066CC）
   - 辅色：沙色/米色（#E8D5C4 或 #F5E6D3）
   - 强调色：夕阳橙（#FF8C42 或 #E67E22）
   - 中性色：深灰色（#2C3E50）、浅灰色（#F0F0F0）

### 布局模式
- **首页**：英雄区域（大背景图 + 标题）→ 精选故事卡片 → 最新文章网格
- **文章列表**：响应式网格布局（桌面3列，平板2列，手机1列）
- **文章详情**：全宽图片 → 文章内容 → 侧边栏（地图、相关文章）
- **页脚**：资源链接 + 订阅表单

### 交互元素
- 平滑的悬停效果（图片缩放、卡片阴影）
- 柔和的过渡动画
- 清晰的CTA按钮（订阅、阅读更多）
- 面包屑导航或返回按钮

### 响应式设计
- 移动优先的设计方法
- 触摸友好的交互元素
- 流体排版和灵活的网格系统

## 数据库模型设计

### 核心实体关系

**Users（用户表）** - 已存在
- id, openId, name, email, role, createdAt, updatedAt

**Posts（文章表）**
- id: 主键
- title: 文章标题
- slug: URL友好的标题
- content: 文章正文（Markdown）
- excerpt: 文章摘要
- featuredImage: 特色图片URL
- destinationId: 关联的目的地
- travelType: 旅行类型（adventure, cultural, beach, mountain等）
- authorId: 作者ID（关联Users）
- status: 发布状态（draft, published, archived）
- viewCount: 浏览次数
- createdAt, updatedAt, publishedAt

**Destinations（目的地表）**
- id: 主键
- name: 目的地名称
- country: 国家
- latitude: 纬度
- longitude: 经度
- description: 目的地描述
- coverImage: 封面图片URL
- createdAt, updatedAt

**Photos（照片表）**
- id: 主键
- postId: 关联的文章ID
- url: S3存储的照片URL
- caption: 照片说明
- order: 在画廊中的顺序
- createdAt

**Comments（评论表）**
- id: 主键
- postId: 关联的文章ID
- userId: 评论者ID
- content: 评论内容
- createdAt, updatedAt

**Subscriptions（订阅表）**
- id: 主键
- email: 订阅邮箱
- status: 订阅状态（active, unsubscribed）
- createdAt, updatedAt

## 技术栈
- **前端**：React 19 + Tailwind CSS 4 + TypeScript
- **后端**：Express + tRPC + Node.js
- **数据库**：MySQL
- **存储**：AWS S3
- **地图**：Google Maps API
- **认证**：Manus OAuth
- **测试**：Vitest

## 页面结构
1. **首页** - 精选故事、热门文章、CTA
2. **文章列表** - 带筛选和搜索的文章网格
3. **文章详情** - 完整文章、照片画廊、地图、相关文章
4. **世界地图** - 交互式地图，显示所有已访问地点
5. **管理后台** - 创建/编辑文章、上传照片、管理目的地
6. **订阅确认** - 邮件订阅成功页面
