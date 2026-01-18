# 贡献指南

感谢您对 WanderInk 旅行博客项目的兴趣！我们欢迎所有形式的贡献，包括代码、文档、设计建议和 Bug 报告。

## 行为准则

请遵守我们的行为准则，确保项目社区对所有人都是友好、包容和尊重的。

## 如何贡献

### 报告 Bug

如果您发现了 Bug，请通过以下步骤报告：

1. 检查 [GitHub Issues](https://github.com/lairifangtang-hue/wanderink-blog/issues) 是否已有相同的 Bug 报告
2. 如果没有，请创建新的 Issue，包含以下信息：
   - 清晰的标题和描述
   - 复现 Bug 的步骤
   - 预期行为和实际行为
   - 您的环境信息（操作系统、浏览器版本等）
   - 相关的错误日志或截图

### 提交功能请求

如果您有新功能的想法：

1. 检查是否已有相关的 Issue
2. 创建新的 Issue，标题以 `[Feature Request]` 开头
3. 详细描述功能的用途和实现方式
4. 提供任何相关的设计稿或示例

### 提交代码

1. **Fork 仓库**
   ```bash
   git clone https://github.com/your-username/wanderink-blog.git
   cd wanderink-blog
   ```

2. **创建特性分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **进行更改**
   - 遵循项目的代码风格
   - 为新功能添加测试
   - 更新相关文档

4. **提交更改**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   git push origin feature/your-feature-name
   ```

5. **创建 Pull Request**
   - 提供清晰的 PR 描述
   - 链接相关的 Issue
   - 确保所有测试通过

## 开发工作流

### 设置开发环境

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 运行测试
pnpm test

# 检查代码风格
pnpm format
```

### 代码风格

- 使用 TypeScript 进行类型安全
- 遵循 ESLint 和 Prettier 的配置
- 为复杂逻辑添加注释
- 使用有意义的变量和函数名

### 提交消息规范

遵循 Conventional Commits 规范：

```
<type>(<scope>): <subject>

<body>

<footer>
```

**类型**：
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码风格调整
- `refactor`: 代码重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建、依赖等

**示例**：
```
feat(posts): add search functionality for travel articles

- Implement full-text search on post titles and excerpts
- Add search input component to posts page
- Update API to support search queries

Closes #123
```

### 数据库迁移

如果您修改了数据库 schema：

1. 编辑 `drizzle/schema.ts`
2. 运行 `pnpm db:push` 生成迁移文件
3. 在 PR 中包含迁移文件

### 测试

- 为新功能编写单元测试
- 运行 `pnpm test` 确保所有测试通过
- 目标是至少 80% 的代码覆盖率

### 文档

- 更新 README.md 如果添加了新功能
- 为复杂的功能添加代码注释
- 在 CONTRIBUTING.md 中记录任何重大变更

## Pull Request 流程

1. **确保代码质量**
   - 运行 `pnpm test` 确保所有测试通过
   - 运行 `pnpm format` 格式化代码
   - 检查 TypeScript 类型：`pnpm check`

2. **提供清晰的描述**
   - 说明您的更改解决了什么问题
   - 列出所做的更改
   - 如果有 UI 更改，请附加截图

3. **等待审核**
   - 维护者会审核您的 PR
   - 可能会要求进行修改
   - 一旦批准，您的 PR 将被合并

## 项目结构指南

### 添加新页面

1. 在 `client/src/pages/` 中创建新组件
2. 在 `client/src/App.tsx` 中添加路由
3. 如果需要后端 API，在 `server/routers/` 中添加

### 添加新 API 路由

1. 在 `server/db.ts` 中添加数据库查询函数
2. 在 `server/routers/` 中添加 tRPC 路由
3. 在 `server/routers.ts` 中注册路由
4. 在前端使用 `trpc.*.useQuery/useMutation`

### 修改数据库 schema

1. 编辑 `drizzle/schema.ts`
2. 运行 `pnpm db:push`
3. 在 PR 中包含迁移文件

## 性能优化建议

- 使用 React Query 的缓存和乐观更新
- 对大列表使用虚拟化
- 优化图片大小和格式
- 使用 Tailwind CSS 的 `@apply` 避免重复样式

## 安全性考虑

- 不要在代码中硬编码敏感信息
- 使用环境变量存储 API 密钥
- 验证用户输入
- 使用 HTTPS 传输数据
- 定期更新依赖

## 获取帮助

- 查看 [项目文档](README.md)
- 在 [GitHub Discussions](https://github.com/lairifangtang-hue/wanderink-blog/discussions) 中提问
- 联系维护者

## 许可证

通过贡献代码，您同意您的贡献将在 MIT 许可证下发布。

---

感谢您的贡献！🎉
