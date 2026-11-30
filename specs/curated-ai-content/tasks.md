# 任务清单 · 全网优质 AI 内容聚合

前置：`spec.md` 已确认。

## T1 数据层
- [x] 新建 `src/data/curated.ts`：类型、4 个 topic、14 条精选、统计与查询函数。
- [x] 为 14 条内容写原创中文精读（每篇 800–1200 字，统一结构）。
- [x] 核对每条 `sourceUrl`、作者、发布时间、原文语言。

## T2 接入课程模型
- [x] `src/data/course.ts` 扩展 `CourseLesson` 可选字段（author/platform/publishedAt/why/sourceUrl）。
- [x] 构建 `curatedPart` 并追加到 `courseParts`。
- [x] `searchCourse` 纳入作者、平台、标签字段。
- [x] 确认 `allLessons`、`neighborsOf`、`courseStats` 自动更新。

## T3 正文与统计
- [x] `src/data/curriculum/index.ts` 合并精选正文到 `lessonContent`。
- [x] 校验 `contentStats` 为 50 篇且字数、时长合理。

## T4 学习页 UI
- [x] 侧边栏遍历全部 `topics`，精选显示四组。
- [x] 总览阶段卡按全部 lessons 统计；新增精选聚合横幅卡。
- [x] 详情页增加平台/作者/时间、“为什么值得读”、原文按钮文案与底部署名。
- [x] 面包屑、移动端抽屉、上一节/下一节兼容精选。

## T5 文案同步
- [x] `src/app/page.tsx`：50 篇、6 阶段 + 精选。
- [x] `src/data/site.ts`：公告、`siteMeta.description`。
- [x] `src/lib/i18n.ts`：`learn.desc`、`home.path.*`。
- [x] `src/app/about/page.tsx`：36 核心 + 14 精选说明。
- [x] 全局搜索残留的“36 篇”误导文案。

## T6 验证
- [x] `npm run build` 通过。
- [x] 桌面 1440 / 移动 390 截图：总览、侧边栏、详情。
- [x] 浅色主题、英文界面截图。
- [x] 搜索“Agent”“Karpathy”“翻译”命中。
- [x] 标记完成 + 刷新进度。
- [x] 检查无横向滚动、无文字截断、无 i18n 缺失 key。

## T7 上线
- [ ] 提交并 push `main`。
- [ ] 等待 Vercel status success。
- [ ] 线上 `/learn` 打开一篇精选核对正文与原文链接。
- [ ] 更新 `project_memory.md`。
