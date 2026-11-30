# 小北学AI · 全网优质 AI 内容聚合 Spec

状态：待确认（确认后再进入实现）
日期：2026-11-30
目标页面：`/learn`

## 1. 背景与目标

平台已有 36 节站内精读（6 个阶段，数据在 `src/data/course.ts`，正文在 `src/data/curriculum/`）。本次需求是：针对知乎、X（推特）等高质量 AI 学习内容做抓取与聚合，**只保留最优质内容**，并在平台内直接读完，不把用户导向第三方。

目标：
- 新增 14 篇「全网精选」站内精读，覆盖知乎、X、工程指南、深度博客四类来源。
- 每篇为原创中文提炼（800–1200 字），保留作者、平台、发布时间与原文链接；不整篇搬运、不做全文翻译。
- 与现有学习目录、搜索、进度、统计、导航完整打通。
- 保持现有 36 节核心课不变，精选作为第 7 个板块呈现。

非目标：
- 不做实时爬虫服务、不新增后台抓取任务、不依赖运行时外部接口。
- 不复制原文全文，不生成未经核对的“二手事实”。
- 不改动登录、榜单、热点等无关模块。

## 2. 来源可行性（已实测）

| 来源 | 方式 | 结果 |
| --- | --- | --- |
| 知乎专栏 | `https://r.jina.ai/<url>`（走本机 7897 代理） | 可读取正文；知乎搜索页会触发验证，需用已知文章 URL |
| X / 推特 | `https://api.fxtwitter.com/status/<id>` | 可读取推文全文、作者、时间；时间线不可用，需已知推文 ID |
| 博客 / 工程指南 | `https://r.jina.ai/<url>` 或直接抓取 | 可读取全文 |

已确认可访问的原文：
- 知乎：`p/670574382`、`p/606745560`、`p/29123783155`
- X：`1886192184808149383`、`2019137879310836075`、`2004607146781278521`、`1707478347553395105`
- 博客/指南：Lilian Weng、Anthropic、Eugene Yan、Chip Huyen、Simon Willison、Jay Alammar、Sebastian Raschka、Karpathy

## 3. 精选清单（14 篇）

### 3.1 知乎（topic: `zhihu`，3 篇）

| id | 标题（中文） | 作者 | 原文 |
| --- | --- | --- | --- |
| `c-zh-1` | 一张持续更新的模型地图：谁在什么位置 | 知乎专栏（持续更新） | https://zhuanlan.zhihu.com/p/670574382 |
| `c-zh-2` | 从 ChatGPT 回看大语言模型：一次真正的范式转换 | 张俊林 | https://zhuanlan.zhihu.com/p/606745560 |
| `c-zh-3` | 李宏毅：从零开始搞懂 AI Agent | 李宏毅课程 · 知乎笔记 | https://zhuanlan.zhihu.com/p/29123783155 |

### 3.2 X / 推特（topic: `x`，3 篇）

| id | 标题（中文） | 作者 | 原文 |
| --- | --- | --- | --- |
| `c-x-1` | Vibe Coding 的原始语境，以及一年后的修正 | Andrej Karpathy (@karpathy) | https://x.com/karpathy/status/1886192184808149383 |
| `c-x-2` | “我从没像现在这样落后”：AI 编程的新抽象层 | Andrej Karpathy (@karpathy) | https://x.com/karpathy/status/2004607146781278521 |
| `c-x-3` | 翻译两遍，机翻感就消失了 | 宝玉 (@dotey) | https://x.com/dotey/status/1707478347553395105 |

> `c-x-1` 的正文需同时引用 2026-02-04 的补充推文 `https://x.com/karpathy/status/2019137879310836075`，说明“vibe coding → agentic engineering”的边界变化。

### 3.3 工程指南（topic: `guide`，4 篇）

| id | 标题（中文） | 作者 | 原文 |
| --- | --- | --- | --- |
| `c-g-1` | 别急着上 Agent：先分清 Workflow 和 Agent | Anthropic | https://www.anthropic.com/engineering/building-effective-agents |
| `c-g-2` | AI Agent 的致命三元组：私有数据、不可信内容、对外通信 | Simon Willison | https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ |
| `c-g-3` | 一个生成式 AI 平台的五层结构 | Chip Huyen | https://huyenchip.com/2024/07/25/genai-platform.html |
| `c-g-4` | LLM 产品的七个工程模式 | Eugene Yan | https://eugeneyan.com/writing/llm-patterns/ |

### 3.4 深度博客（topic: `blog`，4 篇）

| id | 标题（中文） | 作者 | 原文 |
| --- | --- | --- | --- |
| `c-b-1` | LLM 驱动的自主 Agent：规划、记忆与工具 | Lilian Weng | https://lilianweng.github.io/posts/2023-06-23-agent/ |
| `c-b-2` | 图解 Transformer：不读公式也能建立直觉 | Jay Alammar | https://jalammar.github.io/illustrated-transformer/ |
| `c-b-3` | 2025 大模型架构对比：同构之下的效率竞赛 | Sebastian Raschka | https://magazine.sebastianraschka.com/p/the-big-llm-architecture-comparison |
| `c-b-4` | 2025 LLM 年度回顾：六个范式变化 | Andrej Karpathy | https://karpathy.bearblog.dev/year-in-review-2025/ |

筛选标准：
- 一手作者或一线团队，非洗稿、非营销号。
- 有可复用的方法、判断或工程模式，而不是新闻复述。
- 至少能提炼出 3 条可执行要点。
- 同一主题不重复收录；已有 36 课讲过的概念只做“更深的补充”，不重复入门。

## 4. 数据模型

新增文件：`src/data/curated.ts`

```ts
import type { LText } from "@/lib/types";

export type CuratedTopicId = "zhihu" | "x" | "guide" | "blog";
export type CuratedPlatform = "知乎" | "X / 推特" | "工程指南" | "深度博客";

export interface CuratedItem {
  id: string;
  title: LText;
  author: string;
  platform: CuratedPlatform;
  topicId: CuratedTopicId;
  sourceUrl: string;
  publishedAt: string;      // YYYY-MM-DD
  tags: LText[];            // 2-3 个
  summary: LText;           // 60-90 字
  takeaways: LText[];       // 3 条
  why: LText;               // 60-90 字，为什么值得读
  practice: LText;          // 一个可执行的小练习
  content: string;          // 800-1200 字中文 Markdown
  lang: "zh" | "en";        // 原文语言
  readMinutes: number;
  featured?: boolean;
}

export const curatedItems: CuratedItem[];
export const curatedTopics: { id: CuratedTopicId; title: LText; desc: LText; color: string }[];
export const curatedStats: { count: number; zhihu: number; x: number; guide: number; blog: number };
export function getCurated(id: string): CuratedItem | null;
```

正文结构统一为：

```md
## 为什么值得读
## 原文在讲什么
## 三个关键判断
### 1. ...
### 2. ...
### 3. ...
## 放到你的学习里
## 一句话记住
> ...
```

内容规则：
- 原创中文提炼，短引用可保留并标注，其余重写。
- 不出现“本文翻译自”“全文如下”等搬运式表达。
- 事实、数字、结论必须来自已抓取原文；无法确认的细节不写。
- 英文原文的条目，正文用中文解释关键术语，并在括号内保留英文原词。
- 每篇末尾在详情页自动展示来源与作者，不在正文重复堆链接。

## 5. 集成设计

### 5.1 `src/data/course.ts`

- 扩展 `CourseLesson` 可选字段：
  ```ts
  author?: string;
  platform?: string;
  publishedAt?: string;
  why?: LText;
  sourceUrl?: string;
  ```
- 引入 `curatedItems`、`curatedTopics`。
- 新增 `buildCuratedPart()`：
  - `id: "curated"`
  - `num: { zh: "精选 07", en: "Curated 07" }`
  - `title: { zh: "精选聚合：全网只留最值得读的", en: "Curated: only the best from across the web" }`
  - `desc/outcome` 说明“从知乎、X、工程博客中筛选并重写”。
  - `color: "#B08968"`；`group: "special"`；`track: "special"`。
  - `topics` 由 `curatedTopics` 生成，每个 topic 下挂对应 `curatedItems`。
  - 每个 item 映射为 `CourseLesson`：`file = sourceUrl`、`sourceName = { zh: platform, en: platform }`、`tag = tags[0]`、`keyPoints = takeaways`、`practice`、`duration = ${readMinutes} min`，并带上 `author/platform/publishedAt/why/sourceUrl`。
- `courseParts` 末尾追加 `curatedPart`。
- `allLessons`、`lessonMap`、`partMap`、`neighborsOf`、`searchCourse` 自动包含精选。
- `searchCourse` 的检索字段追加 `author`、`platform`、`publishedAt`、`tags`。

### 5.2 `src/data/curriculum/index.ts`

- 引入 `curatedItems`。
- 将每篇 `content` 合并进 `lessonContent`（精选正文不需要 `compose()`）。
- 保持 `contentStats` 自动统计，预计从 36 篇增至 50 篇。

### 5.3 `src/app/learn/page.tsx`

- 侧边栏：把 `part.topics[0]?.lessons` 改为遍历 `part.topics`，支持精选的 4 个 topic。
- 总览：
  - 阶段卡改为统计 `stage.topics.flatMap(t => t.lessons)`。
  - 在 6 个阶段卡之后、统计条之前，新增一张“精选聚合”横幅卡：显示 14 篇、4 个来源、入口按钮（跳到第一篇精选）。
  - 统计条改为：`50 篇站内精读`、`6 个阶段 + 精选`、`约 XX 千字`。
- 详情页：
  - 面包屑显示“精选聚合 / <平台> / <标签>”。
  - 标签区增加平台 chip、作者、发布时间。
  - 正文前增加“为什么值得读”卡片（`lesson.why`）。
  - 原文按钮文案改为“查看原文 · <平台>”。
  - 底部说明改为“本文为站内精读，基于 <作者> 的公开内容提炼；原文仅供核对与延伸阅读”。
- 保留“标记完成”、上一节/下一节、移动端抽屉。

### 5.4 文案与统计同步

将可见的硬编码数量统一为“36 节核心课 + 14 篇全网精选 = 50 篇”：

- `src/app/page.tsx`：首屏大数字 `36 → 50`；简介与“36 篇 · 6 个阶段”改为“50 篇 · 6 个阶段 + 精选”；三路线说明补一句精选来源。
- `src/data/site.ts`：公告与 `siteMeta.description` 改为 50 篇 / 6 个阶段 + 全网精选。
- `src/lib/i18n.ts`：`learn.desc` 与 `home.path.*` 增补精选说明，保留“36 节核心课”表述。
- `src/app/about/page.tsx`：说明“36 篇核心课 + 14 篇全网精选（知乎、X、工程博客）”。
- `src/app/learn/page.tsx` 总览文案：明确“36 篇核心课 + 14 篇全网精选”。

### 5.5 不新增路由

精选复用 `/learn?l=<id>`，不新增页面与导航项，避免破坏现有 4 个页签结构。

## 6. 验收标准

1. `/learn` 侧边栏出现第 7 个板块“精选聚合”，展开后按知乎 / X / 工程指南 / 深度博客四组显示 14 篇。
2. 任意精选详情页可在站内读完正文，显示作者、平台、发布时间、阅读时长、“为什么值得读”、3 条要点、练习、原文链接。
3. `/learn` 搜索能搜到精选标题、作者、平台与正文关键词。
4. 标记完成与进度百分比对精选生效，刷新后保留。
5. 首页、目录总览、关于页、公告、SEO 描述的篇数一致（50 篇 / 36 核心 + 14 精选），无“36 篇”残留误导。
6. 桌面、移动端、浅色/深色、中英文均无布局溢出或乱码。
7. `npm run build` 通过；Vercel 部署成功；线上 `/learn` 可打开精选详情。

## 7. 验证步骤

1. 本地 `npm run build`。
2. 本地 `npm run dev`，用 Playwright 截图检查：
   - 桌面 1440px：总览、精选板块展开、精选详情。
   - 移动 390px：抽屉目录、详情页。
   - 浅色主题、英文界面各一张。
3. 搜索“Agent”“Karpathy”“翻译”验证命中。
4. 标记一篇精选完成，刷新验证进度。
5. 提交并 push `main`，用 `gh api repos/Aiven66/xiaobei-ai/commits/<sha>/status` 等待 success。
6. 线上用 Playwright（7897 代理）打开 `https://xiaobei-ai.vercel.app/learn`，进入一篇精选核对。
7. 更新项目记忆 `project_memory.md`。

## 8. 风险与处理

- **版权**：只做提炼与短引用，保留作者与原文链接；不提供全文复制。
- **事实时效**：模型地图、Karpathy 年度回顾等含 2026 年信息，正文标注“截至原文发布时间”，避免写成永久结论。
- **知乎反爬**：实现阶段不再实时抓取，内容一次性写入代码；原文链接仅作核对。
- **统计口径**：`courseStats.lessons` 会从 36 变 50；所有可见文案必须同步，避免首页与目录不一致。
- **侧边栏多 topic**：现有代码只渲染 `topics[0]`，必须改为遍历，否则精选只显示第一组。
