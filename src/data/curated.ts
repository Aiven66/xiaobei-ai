import type { LText } from "@/lib/types";

/**
 * 全网精选聚合：只收录一手作者/一线团队、可复用、可验证的 AI 学习内容。
 * 每篇均为站内原创中文提炼，保留作者、平台、发布时间与原文链接。
 * 抓取与核对时间：2026-11-30。
 */

export type CuratedTopicId = "zhihu" | "x" | "guide" | "blog";
export type CuratedPlatform = "知乎" | "X / 推特" | "工程指南" | "深度博客";

export const platformLabels: Record<CuratedPlatform, LText> = {
  知乎: { zh: "知乎", en: "Zhihu" },
  "X / 推特": { zh: "X / 推特", en: "X" },
  工程指南: { zh: "工程指南", en: "Engineering guide" },
  深度博客: { zh: "深度博客", en: "Deep blog" },
};

export function platformText(p: string): LText {
  return platformLabels[p as CuratedPlatform] ?? { zh: p, en: p };
}

export interface CuratedItem {
  id: string;
  title: LText;
  author: string;
  platform: CuratedPlatform;
  topicId: CuratedTopicId;
  sourceUrl: string;
  publishedAt: string;
  tags: LText[];
  summary: LText;
  takeaways: LText[];
  why: LText;
  practice: LText;
  content: string;
  lang: "zh" | "en";
  readMinutes: number;
  featured?: boolean;
}

export const curatedTopics: { id: CuratedTopicId; title: LText; desc: LText; color: string }[] = [
  {
    id: "zhihu",
    title: { zh: "知乎 · 原理与判断", en: "Zhihu · Principles & judgment" },
    desc: {
      zh: "中文社区里经得起回读的长文：模型全景、范式转换、Agent 结构。",
      en: "Long-form Chinese pieces worth rereading: model landscape, paradigm shifts, agent structure.",
    },
    color: "#3F6E8C",
  },
  {
    id: "x",
    title: { zh: "X / 推特 · 一线实践", en: "X · Practitioner notes" },
    desc: {
      zh: "来自一线作者的原话与修正：AI 编程的边界、可复用的提示词方法。",
      en: "Primary-source posts and corrections: the edges of AI coding and reusable prompting methods.",
    },
    color: "#8C5A7A",
  },
  {
    id: "guide",
    title: { zh: "工程指南 · 把系统搭对", en: "Engineering guides · Build it right" },
    desc: {
      zh: "Anthropic、Chip Huyen、Eugene Yan、Simon Willison 的落地经验。",
      en: "Field notes from Anthropic, Chip Huyen, Eugene Yan and Simon Willison.",
    },
    color: "#3F7A62",
  },
  {
    id: "blog",
    title: { zh: "深度博客 · 反复读", en: "Deep blogs · Read twice" },
    desc: {
      zh: "Agent、Transformer、架构与年度趋势：建立长期坐标系。",
      en: "Agents, Transformers, architecture and yearly shifts: build a long-lived map.",
    },
    color: "#B08968",
  },
];

const item = (i: CuratedItem) => i;

export const curatedItems: CuratedItem[] = [
  item({
    id: "c-zh-1",
    title: {
      zh: "一张持续更新的模型地图：谁在什么位置",
      en: "A living model map: who sits where",
    },
    author: "知乎专栏（持续更新）",
    platform: "知乎",
    topicId: "zhihu",
    sourceUrl: "https://zhuanlan.zhihu.com/p/670574382",
    publishedAt: "2026-11-24",
    tags: [
      { zh: "模型全景", en: "Model landscape" },
      { zh: "选型", en: "Model selection" },
      { zh: "持续更新", en: "Living index" },
    ],
    summary: {
      zh: "按国内外、开源闭源、通用与图像/视频/音频等类目，持续记录每个位置上有谁、最近谁更新了什么。它不是榜单，而是一张可以长期使用的坐标系。",
      en: "A continuously updated index of models by region, openness and modality. Not a leaderboard, but a coordinate system you can keep using.",
    },
    takeaways: [
      { zh: "先选任务类目，再看型号；不要用一个总榜决定所有场景。", en: "Pick the task category first, then the model; one leaderboard cannot decide every use case." },
      { zh: "开源与闭源不是优劣，而是成本、可控性与数据边界的取舍。", en: "Open vs closed is a trade-off in cost, control and data boundaries, not a quality verdict." },
      { zh: "学的是坐标系的读法，不是背型号；每月看一次更新就够。", en: "Learn to read the map, not memorize model names; a monthly check is enough." },
    ],
    why: {
      zh: "多数人从“哪个模型最强”开始学 AI，结果被榜单牵着走。这篇给的是地图：先知道有哪些位置，再判断哪个位置适合你的任务。",
      en: "Most people start with 'which model is strongest' and get pulled around by leaderboards. This gives you the map first, so you can judge fit.",
    },
    practice: {
      zh: "写下你常做的 3 个任务，各选 2 个候选模型，并注明选择理由是能力、成本还是数据可控。",
      en: "List three tasks you do often, pick two candidate models for each, and note whether the reason is capability, cost or data control.",
    },
    content: `## 为什么值得读

模型榜单每周都在变，型号每月都在换。真正能长期使用的，不是“当前第一名”，而是一张坐标系：谁能做通用任务，谁专攻图像、视频或音频，哪些开源、哪些闭源，各自大概在什么成本区间。

这篇知乎专栏做的就是这件事。它按“国外/国内 × 开源/闭源 × 通用/图像/视频/音乐/音频/世界模型”分组，持续记录每个位置上的代表模型与最近更新。截至原文发布时间（2026-11-24），文中已经列到 GPT-6.2 Astra/Sol、Claude Fable/Mythos 5.2、Gemini 4 Neon/Hydrogen、GLM-5.4、Qwen4-Max、Kimi-K3.1-Pro、Seedream 5.5 等。它不替你做评测，但能让你在看到一个陌生型号时，迅速知道它属于哪一类。

## 原文在讲什么

文章先给“本周更新”和“本月更新”，再进入主体：国外闭源、国外开源、国内开源、国内闭源四大块，每块下面再按通用、图像、视频、音乐、音频、世界模型细分。每个模型条目通常包含：发布时间、上下文窗口、最大输出、能力定位、价格或开源地址。

它更像一份“模型黄页”，而不是一篇观点文章。价值不在某一句话，而在结构：当你需要做选型时，可以先定位类目，再横向比较同类的三四个模型，而不是从全网榜单里捞。

## 三个关键判断

### 1. 先选类目，再选型号

“最强模型”是一个伪问题。写代码、做海报、生成视频、做实时语音，对应的最优解完全不同。先确定任务类目，再看该类目下的候选，能过滤掉大部分噪音。

### 2. 开源与闭源是成本与可控性的取舍

闭源模型通常能力更前沿、接入更省心；开源模型在数据不出域、私有化部署、成本可控上更有优势。文章把两者分开列，就是为了让你先想清楚约束，而不是只看跑分。

### 3. 看更新节奏，而不是单次排名

模型地图每月都在动。比“记住谁第一”更有用的，是知道哪些位置更新最频繁、哪些能力正在快速商品化。频率本身就是信号：更新快的类目，通常竞争激烈、价格下行。

## 放到你的学习里

- 打开你最近一周的 AI 使用记录，把任务分成 3 类，各找 2 个候选模型。
- 对每个候选，只记三个数：上下文、价格、是否开源。
- 每月花十分钟看一次更新，更新你的“候选池”，不要追每一条发布新闻。

## 一句话记住

> 模型会过时，坐标系不会。`,
    lang: "zh",
    readMinutes: 6,
    featured: true,
  }),
  item({
    id: "c-zh-2",
    title: {
      zh: "从 ChatGPT 回看大语言模型：一次真正的范式转换",
      en: "Looking back at LLMs from ChatGPT: a real paradigm shift",
    },
    author: "张俊林",
    platform: "知乎",
    topicId: "zhihu",
    sourceUrl: "https://zhuanlan.zhihu.com/p/606745560",
    publishedAt: "2023-02-08",
    tags: [
      { zh: "LLM 原理", en: "LLM principles" },
      { zh: "范式转换", en: "Paradigm shift" },
      { zh: "In-Context Learning", en: "In-context learning" },
    ],
    summary: {
      zh: "把 ChatGPT 放回 NLP 十年的技术变迁：从“预训练 + 微调”到“预训练 + Prompting”，再到 Instruct。解释 ICL、CoT 与规模为何出现，以及哪些只是过渡技术。",
      en: "Places ChatGPT inside a decade of NLP shifts: pretrain+finetune, pretrain+prompting, then Instruct. Explains ICL, CoT and scale, and which techniques are transitional.",
    },
    takeaways: [
      { zh: "In-Context Learning 是过渡技术：用示例表达任务，是因为模型还不能稳定理解自然语言指令。", en: "In-context learning is transitional: examples stand in for instructions the model cannot yet follow reliably." },
      { zh: "ChatGPT 的核心贡献是接口：让模型适配人的表达，而不是让人去适配模型。", en: "ChatGPT's core contribution is the interface: the model adapts to people, not the reverse." },
      { zh: "很多“领域独有问题”可能只是领域知识不足；规模与数据覆盖会改变问题边界。", en: "Many 'domain-specific problems' are just missing domain knowledge; scale and coverage move the boundary." },
    ],
    why: {
      zh: "很多人学大模型从提示词模板开始，却不知道这些技巧为什么存在、什么时候会过时。这篇万字长文给的是技术史视角，帮你区分“长期能力”和“临时补丁”。",
      en: "Many learn LLMs from prompt templates without knowing why those tricks exist or when they expire. This long read gives the technical history to separate durable capability from temporary patches.",
    },
    practice: {
      zh: "挑一个你常用的提示词技巧，写下它在补模型的哪种能力缺口，以及如果模型变强它是否还会存在。",
      en: "Take a prompting trick you use, name the capability gap it patches, and ask whether it survives a stronger model.",
    },
    content: `## 为什么值得读

很多提示词教程只告诉你“这样写效果更好”，却不解释为什么。张俊林这篇万字长文把 ChatGPT 放回 NLP 十年的技术变迁里，回答的是更底层的问题：大模型为什么会出现、In-Context Learning 为什么有效、Instruct 到底改变了什么、思维链（CoT）为什么能提升推理。

读完这篇，你不会多背几个模板，但会获得一个判断框架：看到一个技巧时，能分辨它是在补模型的短期缺口，还是在利用长期能力。

## 原文在讲什么

文章把近十年分成两次范式转换。

第一次是深度学习进入 NLP 后，形成“预训练 + 微调”的两阶段模式。它让很多中间任务（分词、词性标注、句法分析）失去独立存在的必要，也让不同研究方向收敛到统一的预训练模型上。

第二次是 GPT-3 之后，目标从“做好某个 NLP 任务”转向“追求通用模型”。GPT-3 的“自回归语言模型 + Prompting”是过渡形态：模型能力很强，但人需要用 few-shot 示例、精心设计的提示词去“迁就”它。

ChatGPT/Instruct 的关键变化，是把接口反过来：通过人类偏好数据，让模型理解人的习惯表达。文章还讨论了 LLM 如何存储知识、规模增长带来的影响、ICL 的机制，以及 CoT 如何把推理过程外显。

## 三个关键判断

### 1. ICL 是过渡，不是终点

In-Context Learning 用几个示例来“具象地表达任务”，本质是因为模型还不能稳定理解抽象的自然语言指令。一旦指令理解足够好，人会优先用自然语言描述任务，而不是每次精心挑示例。理解这一点，就不会把 few-shot 当成永恒范式。

### 2. Instruct 的真正价值是“人机接口”

ChatGPT 的人工标注数据量，相对预训练数据只是很小一部分。它注入的不是世界知识，而是人类偏好：什么样的表达是任务、什么样的回答算好。所以它“善解人意”，但事实能力仍来自底座模型。把接口能力和知识能力分开看，很多讨论会清晰很多。

### 3. 很多“领域难题”可能只是知识不足

当模型规模和数据覆盖足够，一些看似需要专用方案的问题会自然缓解。文章给了一个判断标准：如果 LLM 在该任务上已超过人类基线，或者 few-shot/instruct 已追上专用微调，那么这个子领域就未必还需要独立研究。这个视角对个人学习同样有用：先问“这是能力问题还是接口问题”。

## 放到你的学习里

- 遇到一个提示词技巧，先问：它在补模型的哪种缺口？
- 把提示词当“接口设计”，而不是咒语；接口会随模型进化。
- 读论文时区分：这是新能力，还是更好的使用方式。

## 一句话记住

> 技术在从“人适配模型”走向“模型适配人”。`,
    lang: "zh",
    readMinutes: 12,
    featured: true,
  }),
  item({
    id: "c-zh-3",
    title: {
      zh: "李宏毅：从零开始搞懂 AI Agent",
      en: "Li Hongyi: understanding AI agents from zero",
    },
    author: "李宏毅课程 · 知乎笔记",
    platform: "知乎",
    topicId: "zhihu",
    sourceUrl: "https://zhuanlan.zhihu.com/p/29123783155",
    publishedAt: "2025-03-09",
    tags: [
      { zh: "Agent", en: "Agents" },
      { zh: "规划与记忆", en: "Planning & memory" },
      { zh: "工具使用", en: "Tool use" },
    ],
    summary: {
      zh: "用“目标—观察—行动—环境变化”的循环讲清 Agent，再拆成经验调整、工具使用、规划三大能力，并指出 LLM 做 Agent 的优势与不可靠之处。",
      en: "Explains agents through a goal-observe-act loop, then breaks them into adaptation, tool use and planning, including why LLM agents are both powerful and unreliable.",
    },
    takeaways: [
      { zh: "Agent 的核心是闭环：给目标、自己观察、行动、根据反馈调整。", en: "An agent is a loop: take a goal, observe, act, and adapt from feedback." },
      { zh: "LLM 省掉了奖励函数，但仍是“文字接龙机”，会瞎猜、会不稳定。", en: "LLMs remove reward engineering but remain next-token predictors that guess and drift." },
      { zh: "记忆要会写、会读、会反思；规划可以借助树搜索、世界模型或外部求解器。", en: "Memory needs writing, reading and reflection; planning can use tree search, world models or solvers." },
    ],
    why: {
      zh: "Agent 被讲得很玄，这堂课用课堂比喻和反例（两个模型下象棋、吃掉自己的子）把它拆回一个朴素循环。适合建立第一张正确的结构图。",
      en: "Agents are often mystified. This lecture uses everyday analogies and failure examples to reduce them to a simple loop. The right first mental model.",
    },
    practice: {
      zh: "选一个你想交给 Agent 的任务，画出它的目标、观察、动作和反馈，标出哪一步最不可靠。",
      en: "Pick a task you want to delegate, draw its goal, observations, actions and feedback, and mark the least reliable step.",
    },
    content: `## 为什么值得读

Agent 很容易被讲成“更聪明的 AI”或“会自动干活的模型”。李宏毅这堂课的价值，是把它拆回一个朴素结构：目标、观察、行动、环境变化，然后循环。文章是课程转述，保留了很多课堂里的比喻和反例，读起来不费力，但结构很稳。

## 原文在讲什么

文章先区分普通 AI 和 Agent。普通 AI 是“一个口令一个动作”：你问它 AI Agent 的中文是什么，它回答“人工智能代理”，结束。Agent 则是“给目标、自己找路”：你说“帮我研究一下 AI Agent 的定义”，它会自己搜资料、比较观点、整理报告。

接着给出工作循环：目标（赢一盘围棋）→ 观察（棋盘状态）→ 行动（落子）→ 环境变化（对手回应）→ 再观察。AlphaGo 是经典例子。传统 Agent 多靠强化学习训练，一个任务一个模型；LLM 出现后，可以用语言模型直接当大脑：目标写成文字，环境转成文字或图片，行动也以文字输出，再进入下一轮。

文章把能力拆成三块：根据经验调整行为、使用工具、做计划，并逐条讲 LLM 怎么做、哪里会坏。

## 三个关键判断

### 1. Agent 的核心是闭环，不是更长提示词

真正的 Agent 必须能观察行动后果，并据此调整下一步。没有反馈回路的“一次性生成”，无论提示词多长，都只是工具调用，不是 Agent。

### 2. 记忆要会写、会读、会反思

如果把所有历史都塞回上下文，步数一多就会爆。文章提到三个动作：Write（决定什么值得记）、Read（用 RAG 取相关经验）、Reflection（总结成可复用的经验）。实验还发现，正面反馈通常比负面反馈更有效，因为模型更擅长照着好例子学。

### 3. 规划很重要，但 LLM 规划不可靠

LLM 能列出“做百万订阅 YouTuber”的步骤，但细节常出错：忘预算、行程冲突。提升方式有三种：树搜索（试错并剪枝）、世界模型（先模拟再行动）、外部求解器（把复杂约束交给专门工具）。也要小心另一个极端：想太多、只模拟不行动。

## 放到你的学习里

- 画一张你的 Agent 结构图：目标、观察、动作、反馈分别是什么？
- 给每一步留“根据观察修正”的出口，而不是一条路走到黑。
- 记录失败案例，分清是规划错、记忆错还是工具错。

## 一句话记住

> Agent 不是更会聊天，而是能对结果负责地走完一个循环。`,
    lang: "zh",
    readMinutes: 9,
    featured: true,
  }),
  item({
    id: "c-x-1",
    title: {
      zh: "Vibe Coding 的原始语境，以及一年后的修正",
      en: "Vibe coding in its original context, and the one-year correction",
    },
    author: "Andrej Karpathy (@karpathy)",
    platform: "X / 推特",
    topicId: "x",
    sourceUrl: "https://x.com/karpathy/status/1886192184808149383",
    publishedAt: "2025-02-02",
    tags: [
      { zh: "AI 编程", en: "AI coding" },
      { zh: "工作方式", en: "Working style" },
      { zh: "边界", en: "Boundaries" },
    ],
    summary: {
      zh: "原推文只是“周末玩具项目”的随手记录：不看 diff、Accept All、报错就粘贴。一年后 Karpathy 补充：专业场景应转向 agentic engineering——编排 agent，但保留监督与质量。",
      en: "The original post was a weekend-project note: accept all, skip diffs, paste errors. A year later Karpathy added: professional work should move to agentic engineering, with oversight.",
    },
    takeaways: [
      { zh: "Vibe coding 适合一次性探索、演示和玩具项目，不是生产规范。", en: "Vibe coding fits throwaway exploration, demos and toys, not production standards." },
      { zh: "专业价值从“亲手写代码”转向“编排 agent + 审查结果”。", en: "Professional value shifts from typing code to orchestrating agents and auditing results." },
      { zh: "不读 diff 是探索策略，不是可以带进交付流程的习惯。", en: "Skipping diffs is an exploration tactic, not a habit for shipping." },
    ],
    why: {
      zh: "“Vibe coding”被大量误读成“AI 编程就是不看代码”。回到原推文和一年后的补充，才能看到它真正的适用范围和边界。",
      en: "Vibe coding is often misread as 'AI coding means never reading code.' The original post and the one-year correction show its real scope and limits.",
    },
    practice: {
      zh: "把一个正在做的项目分成“探索区”和“交付区”：探索区可以 vibe，交付区必须读 diff、跑测试。",
      en: "Split a current project into exploration and delivery zones: vibe in the first, read diffs and run tests in the second.",
    },
    content: `## 为什么值得读

“Vibe coding”已经变成一个流行标签，但它最初只是一条随手推文。脱离原始语境，很容易得出两个错误结论：要么觉得 AI 编程就是不读代码，要么觉得它只是噱头。把原推文和一年后的修正放在一起看，才能理解它的真实边界。

## 原文在讲什么

2025 年 2 月 2 日，Karpathy 描述了一种新的写代码方式：完全顺着感觉走（give in to the vibes），接受所有改动，不读 diff；遇到报错就把错误原样粘贴回去，通常也能修好；有时模型修不了，就绕过它，或者随便改到 bug 消失。他说，这对“throwaway weekend projects”（周末一次性项目）还不错，而且挺好玩。

2026 年 2 月 4 日，他补充了 retrospective：一年前模型能力还弱，vibe coding 主要用于玩具、演示和探索；今天，专业开发者越来越多地把“通过 LLM agent 编程”当作默认工作流，但会保留更多的 oversight（监督）和 scrutiny（审查）。他为这种更严谨的模式起了一个名字：agentic engineering（智能体工程）。

他的定义很具体：
- “agentic”：99% 的时间不再直接写代码，而是在编排 agent，并充当监督者；
- “engineering”：强调这里面仍有艺术、科学和专业知识，是可以学习、可以变强的。

## 三个关键判断

### 1. 原话有边界，传播把边界弄丢了

原推文明确限定在“一次性周末项目”。它描述的是探索阶段的松弛感，不是生产环境的工程规范。把两者混为一谈，就会把风险当方法。

### 2. 从“写代码”到“编排 + 审查”

Agentic engineering 不是“更高级的 vibe coding”，而是角色变化：你不再逐行写实现，而是设计任务、给上下文、设权限、审查结果。写代码的比例下降，判断与验收的比例上升。

### 3. 不读 diff 是探索策略，不是交付习惯

在玩具项目里，不读 diff 可以换来速度；在真实产品里，不读 diff 意味着你不知道自己交付了什么。可以凭感觉探索，但不能凭感觉交付。

## 放到你的学习里

- 给项目划分“探索区”和“交付区”，用不同标准。
- 探索区：快速试、允许推翻；交付区：读 diff、跑测试、留记录。
- 练习写“验收标准”，而不是只写“实现步骤”。

## 一句话记住

> 可以凭感觉探索，但不能凭感觉交付。`,
    lang: "en",
    readMinutes: 7,
    featured: true,
  }),
  item({
    id: "c-x-2",
    title: {
      zh: "“我从没像现在这样落后”：AI 编程的新抽象层",
      en: "'I've never felt this much behind': the new abstraction layer of AI coding",
    },
    author: "Andrej Karpathy (@karpathy)",
    platform: "X / 推特",
    topicId: "x",
    sourceUrl: "https://x.com/karpathy/status/2004607146781278521",
    publishedAt: "2025-12-26",
    tags: [
      { zh: "AI 编程", en: "AI coding" },
      { zh: "心智模型", en: "Mental models" },
      { zh: "职业变化", en: "Profession shift" },
    ],
    summary: {
      zh: "程序员亲手写的代码在变少，新出现的是 agents、subagents、prompts、contexts、memory、permissions、tools、MCP、skills、hooks 等一整套抽象。难点不是记工具，而是建立关于“不完美智能体”的心智模型。",
      en: "Programmers write less code; a new layer appears: agents, subagents, prompts, contexts, memory, permissions, tools, MCP, skills, hooks. The hard part is a mental model of imperfect agents.",
    },
    takeaways: [
      { zh: "新抽象层的核心是编排：任务、上下文、权限、工具、验证缺一不可。", en: "The new layer is orchestration: tasks, context, permissions, tools and verification." },
      { zh: "工具清单会过时，心智模型不会；要理解每个部件的强项与坑。", en: "Tool lists expire; mental models do not. Understand each part's strengths and failure modes." },
      { zh: "验证能力成为第一能力：不确定的系统必须用可观察的结果兜底。", en: "Verification becomes the primary skill: uncertain systems need observable outcomes." },
    ],
    why: {
      zh: "这是一条少见的“专家承认自己落后”的推文。它列出的不是某个工具，而是一整层新抽象，适合当作 AI 编程的能力清单。",
      en: "A rare admission of falling behind from an expert. It lists not a tool but a whole abstraction layer, useful as a capability checklist.",
    },
    practice: {
      zh: "为你的项目画一条最小 agent 链路：任务、上下文、工具、权限、验证，各写一句现状。",
      en: "Draw a minimal agent pipeline for your project: task, context, tools, permissions, verification. One sentence each.",
    },
    content: `## 为什么值得读

这不是一条工具推荐，而是一条“能力坐标”式的推文。Karpathy 说自己从没像现在这样觉得落后：不是不会某个模型，而是编程这件事的抽象层整体变了。对正在学 AI 编程的人，这条推文给出了一张很具体的能力清单。

## 原文在讲什么

他先描述现象：程序员亲手写的代码越来越少，代码变成“稀疏地分布在中间”的东西。他感觉自己如果能把这几年出现的能力正确串起来，可能强 10 倍；没有拿到这个提升，像是“skill issue”（技能问题）。

然后列出新的可编程层：agents、subagents、它们的 prompts、contexts、memory、modes、permissions、tools、plugins、skills、hooks、MCP、LSP、slash commands、workflows、IDE integrations。他强调，难点不是记住这些名词，而是为这些“根本上随机、会犯错、不可完全解释、还在变化”的实体，建立一套完整的心智模型：它们各自的强项、坑和边界。

最后是一个比喻：像有人发给你一件强大的外星工具，但没有说明书，所有人都在摸索怎么握、怎么操作，而这场九级地震正在摇晃整个职业。

## 三个关键判断

### 1. 新抽象层的核心是“编排”

单个 agent 不难，难的是把任务拆给多个 agent，管理它们的上下文、记忆、权限和工具，再把结果拼起来。会写 prompt 只是入口，会编排才是工程。

### 2. 心智模型比工具清单重要

工具名每季度都在变。真正可迁移的是：这个部件解决什么问题？它什么时候会坏事？我如何观察和验证？把每个工具都放进这三个问题里，才不会追着更新跑。

### 3. 验证能力成为第一能力

当系统由“不确定、会犯错”的实体组成，你不能假设它一定对。必须设计可观察的结果：测试、日志、diff、样例对比、人工确认。谁能更快发现错，谁就能更放心地放权。

## 放到你的学习里

- 选一个真实小项目，只搭一条最小链路，不要一上来做全栈 agent。
- 给每个工具写一句“它解决什么问题、什么时候会坏事”。
- 每次让 agent 改代码，强制自己看 diff；把“验证”当成流程的一部分，而不是可选项。

## 一句话记住

> 不是学会更多工具，而是学会为一群不完美的 agent 设计边界。`,
    lang: "en",
    readMinutes: 6,
    featured: false,
  }),
  item({
    id: "c-x-3",
    title: {
      zh: "翻译两遍，机翻感就消失了",
      en: "Translate twice, and the machine tone disappears",
    },
    author: "宝玉 (@dotey)",
    platform: "X / 推特",
    topicId: "x",
    sourceUrl: "https://x.com/dotey/status/1707478347553395105",
    publishedAt: "2023-09-28",
    tags: [
      { zh: "Prompt", en: "Prompting" },
      { zh: "翻译", en: "Translation" },
      { zh: "任务拆分", en: "Task decomposition" },
    ],
    summary: {
      zh: "第一遍直译，第二遍基于直译结果意译；不改模型、不加长提示词，只把任务拆成两个目标不同的步骤，机翻感明显下降。",
      en: "First pass: literal translation. Second pass: rewrite from the draft. No new model, no longer prompt, just two steps with different goals.",
    },
    takeaways: [
      { zh: "复杂任务拆两步：第一遍求“不漏”，第二遍求“像人写的”。", en: "Split complex tasks: first pass for completeness, second for naturalness." },
      { zh: "第二遍要脱离原文，基于目标语言草稿重写，才能摆脱直译结构。", en: "The second pass should leave the source and rewrite from the target-language draft." },
      { zh: "迭代有边际收益；两次通常是甜点，先用小样本对比再决定加步。", en: "Iteration has diminishing returns; two passes are often the sweet spot. Test on samples first." },
    ],
    why: {
      zh: "这是一个“用结构换质量”的经典案例。它教你的不是翻译技巧，而是如何把一个大任务拆成两个目标不同的子任务。",
      en: "A classic case of trading structure for quality. It teaches task decomposition, not just translation.",
    },
    practice: {
      zh: "拿一段英文，分别做一次直译和“直译 + 基于草稿意译”，对比哪一版更像人写的。",
      en: "Take an English passage and compare one-pass translation with 'literal then rewrite from the draft.'",
    },
    content: `## 为什么值得读

很多人遇到翻译腔，第一反应是“换个更强的模型”或“把提示词写得更长”。宝玉这条推文给了一个更简单、更可复用的思路：不改模型，只改任务结构。它本质上是一个通用方法：把复杂目标拆成两个更简单的子目标。

## 原文在讲什么

宝玉先描述问题：Google 翻译、DeepL、ChatGPT 在翻译大段英文时，都有明显“机翻感”——读起来生硬，一看就是机器翻的；手动润色又太费时间。他以前花了很多努力，让 ChatGPT “意译”而不是“直译”，效果比机翻好，但仍能看出痕迹。

他的方法很简单：让 ChatGPT 翻译两次。第一遍直译，第二遍基于第一遍的结果意译。经过第二次翻译，机翻痕迹已经不明显，很难看出是机器翻的。他还对比了只翻一次和翻两次的结果：第一遍差别不大，第二遍明显改善。对 GPT-4，两次已经是性价比很高的方式；继续重写会增加 token 和时间成本，收益变小。

## 三个关键判断

### 1. 一次到位很难，两步各自简单

第一遍的目标是“不漏信息、贴近原句”，第二遍的目标是“符合目标语言习惯、读起来像人写的”。如果放在一次指令里，模型要同时权衡准确、自然、简洁，很容易顾此失彼。拆开后，每一步都更简单。

### 2. 第二遍要“忘记原文”

如果第二遍还盯着英文原句，模型会继续被原句结构牵着走。更好的做法是把第一遍的中文草稿交给它，要求“不要看原文，按中文表达习惯重写”。脱离源语言结构，才更容易摆脱直译腔。

### 3. 迭代有边际收益

两次通常是甜点。第三次开始，token 和时间继续增加，但质量提升有限。先用几段样本做 A/B 对比，再决定是否值得加步，而不是默认“越多越好”。

## 放到你的学习里

- 把“写文案、改简历、做摘要”也拆成“先求全，再求好”两步。
- 每一步只给一个明确目标，不要把“准确、自然、简短”混在一次指令里。
- 保留第一版和第二版，做对比；用结果决定流程，而不是凭感觉。

## 一句话记住

> 复杂任务不是写更长的提示词，而是拆成两个更简单的任务。`,
    lang: "zh",
    readMinutes: 5,
    featured: false,
  }),
  item({
    id: "c-g-1",
    title: {
      zh: "别急着上 Agent：先分清 Workflow 和 Agent",
      en: "Don't rush to agents: separate workflows from agents",
    },
    author: "Anthropic",
    platform: "工程指南",
    topicId: "guide",
    sourceUrl: "https://www.anthropic.com/engineering/building-effective-agents",
    publishedAt: "2024-12-19",
    tags: [
      { zh: "Agent", en: "Agents" },
      { zh: "Workflow", en: "Workflows" },
      { zh: "工程模式", en: "Engineering patterns" },
    ],
    summary: {
      zh: "大多数成功案例没有用复杂框架，而是简单可组合的模式。Workflow 走预定义代码路径，Agent 自己决定流程；先用最简单的方案，只有需要灵活性时才加复杂度。",
      en: "Most successful cases use simple composable patterns, not complex frameworks. Workflows follow predefined paths; agents decide their own. Start simple.",
    },
    takeaways: [
      { zh: "Workflow 可预测、好调试；Agent 灵活但更贵、更不稳定。", en: "Workflows are predictable and debuggable; agents are flexible but costlier and less stable." },
      { zh: "五种可组合模式：串行、分流、并行、编排-执行、生成-评估。", en: "Five patterns: chaining, routing, parallelization, orchestrator-workers, evaluator-optimizer." },
      { zh: "框架会遮蔽 prompt 与工具返回，先从 API 直接写，理解底层。", en: "Frameworks hide prompts and tool outputs; start with direct API calls to understand the layer." },
    ],
    why: {
      zh: "这是目前最实用的 Agent 工程入门之一。它不教你怎么搭“全能 agent”，而是先让你判断：这个任务到底需不需要 agent。",
      en: "One of the most practical agent engineering intros. It asks first whether the task needs an agent at all.",
    },
    practice: {
      zh: "把你的任务步骤分成“固定路径”和“必须临场判断”两类，固定部分先写成 workflow。",
      en: "Split your task into fixed-path and judgment steps; implement the fixed part as a workflow first.",
    },
    content: `## 为什么值得读

Agent 很容易变成“技术炫耀”：多模型、多工具、多轮循环，看起来很先进，但上线后延迟高、成本高、结果不稳定。Anthropic 这篇文章反其道而行：先问“这个任务真的需要 Agent 吗”，再给出五种更简单、可组合的工程模式。

它来自与数十个团队的真实合作，不是概念推演。对正在做 AI 应用的人，这是一张“从简单到复杂”的路线图。

## 原文在讲什么

文章先把 agentic system 分成两类：

- Workflow：LLM 和工具沿预先写好的代码路径执行。可预测、一致、好调试。
- Agent：LLM 自己决定流程和工具使用，动态控制如何完成任务。灵活，但延迟和成本更高。

作者建议：先找最简单的方案，只有需要时才增加复杂度。很多应用，优化一次带检索和示例的 LLM 调用就够了。

然后给出五种 workflow：
1. Prompt chaining：把任务拆成串行步骤，中间可加校验；
2. Routing：先分类，再分流到专门的提示词/工具；
3. Parallelization：分段并行，或同一任务多次投票；
4. Orchestrator-workers：中央模型动态拆解任务，分给 worker，再汇总；
5. Evaluator-optimizer：一个生成，一个评估，循环改进。

最后讲 Agent 的适用场景：需要开放式的、多步的、工具使用频繁的任务，并且能接受更高成本和不确定性。

## 三个关键判断

### 1. 复杂度是成本，不是勋章

Agent 用延迟和成本换任务表现。能用一个带检索的 LLM 调用解决，就不要上多 agent。每增加一层，就多一个失败点。

### 2. 分界线是“谁决定路径”

路径固定 → workflow；路径由模型根据输入决定 → agent。很多所谓的 agent 需求，其实只是带分支的 workflow。

### 3. 框架会遮蔽关键细节

框架省了样板代码，但也让你看不清 prompt、工具返回和中间状态。先从 API 直接写，理解底层，再决定要不要框架。作者特别提醒：对框架内部行为的错误假设，是常见的故障来源。

## 放到你的学习里

- 写下你的任务步骤：哪些固定，哪些必须临场判断？
- 固定部分用 workflow，判断部分再交给 agent。
- 给每个工具写清楚输入、输出、失败时怎么办；工具设计要像 API 设计。

## 一句话记住

> 先用 workflow 把问题想清楚，再决定要不要让 agent 自己走。`,
    lang: "en",
    readMinutes: 10,
    featured: true,
  }),
  item({
    id: "c-g-2",
    title: {
      zh: "AI Agent 的致命三元组：私有数据、不可信内容、对外通信",
      en: "The lethal trifecta: private data, untrusted content, external communication",
    },
    author: "Simon Willison",
    platform: "工程指南",
    topicId: "guide",
    sourceUrl: "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/",
    publishedAt: "2025-06-16",
    tags: [
      { zh: "安全", en: "Security" },
      { zh: "Prompt Injection", en: "Prompt injection" },
      { zh: "Agent", en: "Agents" },
    ],
    summary: {
      zh: "只要一个 agent 同时具备三种能力——访问私有数据、接触攻击者可控内容、能对外发送信息——攻击者就能诱导它偷走数据。护栏无法 100% 防住，可靠办法是避免三者同时出现。",
      en: "If an agent can access private data, ingest attacker-controlled content, and communicate externally, an attacker can exfiltrate data. Guardrails cannot fully stop it; avoid the combination.",
    },
    takeaways: [
      { zh: "Prompt injection 不是 jailbreak：它是把不可信内容混进上下文，劫持 agent 行为。", en: "Prompt injection is not jailbreaking: it mixes untrusted content into context and hijacks behavior." },
      { zh: "MCP 鼓励混搭工具，会放大“三种能力同时出现”的风险。", en: "MCP encourages tool mixing, increasing the chance all three capabilities appear together." },
      { zh: "安全上 95% 拦截率是不及格；最可靠的是最小权限与断链。", en: "95% interception is a failing grade in security; least privilege and breaking the chain are more reliable." },
    ],
    why: {
      zh: "如果你在用带工具的 AI（读邮件、看网页、查数据库、发消息），这篇是必读的安全底线。它解释了为什么“加个护栏”经常不够。",
      en: "If you use tool-using AI (email, web, databases, messaging), this is required reading. It explains why guardrails are often not enough.",
    },
    practice: {
      zh: "列出你常用 AI 工具的三项权限：能读什么、会接触谁的内容、能对外发什么；把三者齐全的组合标红。",
      en: "List what each AI tool can read, whose content it ingests, and what it can send. Flag any tool with all three.",
    },
    content: `## 为什么值得读

如果你只是用聊天框问答，安全风险主要是“说错话”。但一旦 AI 能读你的邮件、看网页、查数据库、发消息，风险就变成“数据被偷走”。Simon Willison 这篇短文用一个极简模型，解释了为什么这个问题不是模型厂商能单独修好的。

它也是理解“提示词注入”（prompt injection）最好的入口之一。很多人把它和 jailbreak 混为一谈，导致低估风险。

## 原文在讲什么

Simon 提出“致命三元组”（lethal trifecta）。一个 agent 如果同时具备以下三种能力，就处于高风险：

1. 访问你的私有数据；
2. 接触攻击者可控的不可信内容（网页、邮件、文档、图片）；
3. 能对外通信（发 HTTP 请求、加载图片、给用户一个链接）。

三者齐备，攻击者就能把指令藏在内容里，诱导 agent 读取私有数据并发送出去。原因是 LLM 会跟随内容中的指令，而且无法可靠区分“操作者的指令”和“内容里的指令”——最终都变成同一串 token。

文章列举了大量真实案例：Microsoft 365 Copilot、GitHub 官方 MCP server、GitLab Duo Chatbot、ChatGPT、Google Bard、NotebookLM 等。厂商通常会修掉自己产品里的外发通道，但用户自己混搭工具时，厂商保护不了你。

## 三个关键判断

### 1. Prompt injection ≠ Jailbreak

Jailbreak 是诱导模型说不该说的话；Prompt injection 是把不可信内容混进上下文，劫持 agent 的行为。前者是内容问题，后者是架构问题。把两者混淆，就会觉得“我的应用不会被越狱，所以没关系”。

### 2. 护栏的“95% 拦截率”在安全上是不及格

攻击方式无穷，系统又是非确定性的。只要有一次绕过，数据就可能泄露。厂商卖的“护栏”产品往往给出很高的拦截率，但安全领域 95% 远远不够。

### 3. 最可靠的办法是“断链”

不要让私有数据、不可信内容、对外通信同时出现在一个 agent 的权限里。具体做法：最小权限、隔离执行、敏感动作人工确认、对外通信白名单。不是让模型更听话，而是让它即使被骗也没有外发通道。

## 放到你的学习里

- 列出你常用的 AI 工具：它能读什么？能发什么？会接触谁的内容？
- 任何“读网页 + 读隐私 + 能发消息”的组合，默认视为高风险。
- 涉及付款、发邮件、删文件、对外发布的操作，必须加人工确认。

## 一句话记住

> 不是让模型更听话，而是不要让三种能力同时出现在一个 agent 手里。`,
    lang: "en",
    readMinutes: 8,
    featured: true,
  }),
  item({
    id: "c-g-3",
    title: {
      zh: "一个生成式 AI 平台的五层结构",
      en: "The five layers of a generative AI platform",
    },
    author: "Chip Huyen",
    platform: "工程指南",
    topicId: "guide",
    sourceUrl: "https://huyenchip.com/2024/07/25/genai-platform.html",
    publishedAt: "2024-07-25",
    tags: [
      { zh: "平台架构", en: "Platform architecture" },
      { zh: "RAG", en: "RAG" },
      { zh: "可观测性", en: "Observability" },
    ],
    summary: {
      zh: "从“query → model → response”的最简结构出发，按需叠加：上下文增强、护栏、模型路由与网关、缓存、复杂逻辑与写操作；可观测性和编排贯穿始终。",
      en: "Start from query → model → response, then add context enhancement, guardrails, routing/gateway, caching, complex logic and write actions. Observability and orchestration span all layers.",
    },
    takeaways: [
      { zh: "架构是渐进的：某一层没有明确收益，就跳过。", en: "Architecture is incremental: skip any layer without a clear payoff." },
      { zh: "Context construction 等价于传统 ML 的特征工程。", en: "Context construction is the new feature engineering." },
      { zh: "可观测性要和第一行业务代码一起设计，不能上线后再补。", en: "Design observability with the first line of business code, not after launch." },
    ],
    why: {
      zh: "很多人做 AI 应用是“先堆框架，再想架构”。Chip Huyen 反过来：从最小系统开始，按需加层。这张路线图适合用来检查你的系统缺哪一层。",
      en: "Many stack frameworks before designing architecture. Chip Huyen starts minimal and adds layers on demand. Use it to audit what your system is missing.",
    },
    practice: {
      zh: "画出你当前系统的五层，标出“没有”和“不知道为什么有”的层，只补最影响体验的一层。",
      en: "Draw the five layers for your system, mark missing or unjustified ones, and add only the layer that most affects users.",
    },
    content: `## 为什么值得读

AI 应用很容易过度设计：一开始就上向量库、网关、护栏、缓存、编排框架，结果每一层都没调好。Chip Huyen 这篇文章的价值，是给出一条“按需生长”的路线：先让最简单的系统跑起来，再根据真实瓶颈加层。

它也是一张很好的系统检查表。你可以拿它对照自己的项目，看看缺的是上下文、护栏、路由、缓存，还是可观测性。

## 原文在讲什么

最简结构是：用户 query → 模型 → response。没有护栏、没有上下文增强、没有优化。

然后按常见顺序增加：

1. Enhance context：RAG、query rewriting，把外部知识放进上下文。上下文构建相当于传统 ML 的特征工程。
2. Guardrails：输入护栏（拦截不当请求）和输出护栏（检查生成内容），以及它们对延迟、成本的取舍。
3. Model router + gateway：router 按任务把请求分给不同模型；gateway 统一鉴权、限额、日志、重试。
4. Cache：prompt cache、精确缓存、语义缓存，降低延迟和成本。
5. Complex logic + write actions：多步推理、调用外部系统执行写操作。

可观测性（指标、日志、trace）和编排（把各组件串起来）贯穿始终。评估在每一步都要做。

## 三个关键判断

### 1. 架构是渐进的

不是每个系统都需要五层。某一层没有明确收益，就跳过。先让最简单的版本跑起来，用真实数据判断瓶颈，而不是预先搭建“万能平台”。

### 2. Context construction ≈ feature engineering

RAG 不是“接个向量库”就完事。决定给模型看什么、看多少、怎么排序、如何重写 query，才是核心。上下文质量决定输出质量，和传统 ML 里特征工程质量决定模型上限是一个道理。

### 3. 可观测性不是上线后再补

没有 trace，你无法定位是检索错、提示词错、模型错还是工具错。日志和指标要和第一行业务代码一起设计，否则出了问题只能猜。

## 放到你的学习里

- 画出你当前系统的每一层，标出“没有”的层和“不知道为什么有”的层。
- 先补最影响用户体验的一层，而不是最时髦的一层。
- 给每次模型调用记录输入摘要、耗时、token、结果状态。

## 一句话记住

> 好架构不是一次搭完，而是每加一层都能说清它解决了什么问题。`,
    lang: "en",
    readMinutes: 9,
    featured: false,
  }),
  item({
    id: "c-g-4",
    title: {
      zh: "LLM 产品的七个工程模式",
      en: "Seven engineering patterns for LLM products",
    },
    author: "Eugene Yan",
    platform: "工程指南",
    topicId: "guide",
    sourceUrl: "https://eugeneyan.com/writing/llm-patterns/",
    publishedAt: "2023-07-30",
    tags: [
      { zh: "Evals", en: "Evals" },
      { zh: "RAG", en: "RAG" },
      { zh: "产品化", en: "Production" },
    ],
    summary: {
      zh: "把 LLM 落地拆成七个模式：Evals、RAG、微调、缓存、护栏、防御式 UX、用户反馈。按“提升效果 vs 降低成本/风险”和“靠近数据 vs 靠近用户”排布。",
      en: "Seven patterns for shipping LLM products: evals, RAG, fine-tuning, caching, guardrails, defensive UX and user feedback.",
    },
    takeaways: [
      { zh: "没有 Evals 就是在盲飞：每次改 prompt、换模型都需要固定样本对比。", en: "Without evals you fly blind; every prompt or model change needs a fixed comparison set." },
      { zh: "先 RAG 再微调：RAG 解决“不知道”，微调解决“不稳定/不像”。", en: "RAG first, fine-tuning later: RAG adds knowledge, fine-tuning shapes behavior." },
      { zh: "产品化分水岭是缓存、护栏和防御式 UX。", en: "Caching, guardrails and defensive UX separate demos from products." },
    ],
    why: {
      zh: "这是一篇“把 LLM 从 demo 做成产品”的清单。它不追新模型，而是把工程实践拆成七个可复用模式，适合用来做项目复盘。",
      en: "A checklist for turning LLM demos into products. It ignores model hype and distills seven reusable engineering patterns.",
    },
    practice: {
      zh: "给你的项目建一个 20 条样本的小评测集，并写下三个最可能出错的场景。",
      en: "Build a 20-sample eval set for your project and write down the three most likely failure scenarios.",
    },
    content: `## 为什么值得读

Demo 和产品之间有一道很宽的沟：Demo 只需要成功一次，产品要在各种输入、各种网络、各种用户误用下稳定工作。Eugene Yan 这篇文章把这道沟拆成七个工程模式，每个都给出“为什么、是什么、怎么落地”。

它不追新模型，也不堆框架，适合拿来做项目复盘：你的系统缺的是评测、检索、微调、缓存、护栏、UX，还是反馈闭环？

## 原文在讲什么

七个模式：

1. Evals：用一组可重复的测量判断系统是否变好或变坏。
2. RAG：把外部、最新的知识放进上下文，减少对模型内部知识的依赖。
3. Fine-tuning：让模型更擅长特定任务、风格或输出格式。
4. Caching：缓存 prompt、结果或语义近似结果，降低延迟和成本。
5. Guardrails：输入/输出检查，保证质量与安全。
6. Defensive UX：提前设计错误、空结果、不确定性如何呈现给用户。
7. Collect user feedback：把用户反馈变成新的评测样本和训练数据，形成数据飞轮。

文章还按“提升效果 ↔ 降低成本/风险”和“靠近数据 ↔ 靠近用户”两个轴，把这些模式串起来。

## 三个关键判断

### 1. 没有 Evals 就是在盲飞

每次改 prompt、换模型、调检索，都需要一组固定样本对比。否则你只能凭感觉，也无法发现回归。Evals 不需要一开始很大，20 条覆盖典型场景的样本，就比没有强很多。

### 2. 先 RAG，再微调

RAG 解决“模型不知道”的问题；微调解决“模型知道但做得不稳定、不像、格式不对”的问题。多数知识型应用先用 RAG，只有在风格、格式、领域行为稳定后才考虑微调。反过来做，成本高且容易过拟合。

### 3. 产品化分水岭是缓存、护栏和防御式 UX

Demo 只关心“成功那一次”；产品要处理超时、空结果、幻觉、用户误用、恶意输入。把这些当功能设计，而不是异常。比如：检索不到时怎么说？模型不确定时怎么提示？用户连续失败时怎么引导？

## 放到你的学习里

- 给你的项目建一个 20 条样本的小评测集。
- 写下三个最可能出错的场景，以及 UI 上如何提示/兜底。
- 记录每次线上失败，回流成新的评测样本。

## 一句话记住

> Demo 追求最好的一次，产品追求稳定的大多数次。`,
    lang: "en",
    readMinutes: 8,
    featured: false,
  }),
  item({
    id: "c-b-1",
    title: {
      zh: "LLM 驱动的自主 Agent：规划、记忆与工具",
      en: "LLM-powered autonomous agents: planning, memory and tools",
    },
    author: "Lilian Weng",
    platform: "深度博客",
    topicId: "blog",
    sourceUrl: "https://lilianweng.github.io/posts/2023-06-23-agent/",
    publishedAt: "2023-06-23",
    tags: [
      { zh: "Agent", en: "Agents" },
      { zh: "规划", en: "Planning" },
      { zh: "记忆", en: "Memory" },
    ],
    summary: {
      zh: "把 Agent 拆成三块：规划（任务分解、反思）、记忆（短期上下文、长期向量库）、工具使用（API、代码、检索），并给出案例与挑战。",
      en: "Breaks agents into planning (decomposition, reflection), memory (context and long-term retrieval) and tool use, with case studies and open challenges.",
    },
    takeaways: [
      { zh: "CoT / ToT 是任务分解；ReAct 把推理与行动交错。", en: "CoT and ToT decompose tasks; ReAct interleaves reasoning and action." },
      { zh: "长期记忆靠外部存储与相关性检索，关键在“取什么”。", en: "Long-term memory relies on external storage and relevance retrieval; what you fetch matters." },
      { zh: "工具越多，选择和校验越重要；错误会沿循环累积。", en: "More tools mean more selection and validation; errors compound across loops." },
    ],
    why: {
      zh: "这是 Agent 领域被引用最多的综述之一。它把“Agent”从产品词还原成系统结构，读完再看任何框架，都能看出它补的是哪一块。",
      en: "One of the most cited agent overviews. It turns 'agent' from a product term back into system components.",
    },
    practice: {
      zh: "画一张你的 Agent 结构图，标出规划、记忆、工具三个组件，并写出每个组件最可能失效的方式。",
      en: "Draw your agent's planning, memory and tool components, and note how each most likely fails.",
    },
    content: `## 为什么值得读

Agent 这个词被产品化得太厉害，很多讨论停留在“能不能自动帮我干活”。Lilian Weng 这篇综述的价值，是把 Agent 还原成三个可分析的组件：规划、记忆、工具。读完它，你再看任何 Agent 框架，都能快速判断：它补的是哪一块，缺的是哪一块。

## 原文在讲什么

文章把 LLM 放在 Agent 的核心，作为“大脑”，再配上：

- Planning：任务分解与自我反思。任务分解包括 Chain of Thought（把推理写出来）、Tree of Thoughts（在每一步展开多个可能并搜索）；自我反思包括 ReAct（推理与行动交错）、Reflexion 等。
- Memory：短期记忆是上下文窗口，长期记忆通常靠外部向量库和快速检索（如 MIPS）。
- Tool use：调用外部 API、代码执行器、检索工具，补上模型权重里没有的信息。

文章还分析了几个案例：科学发现 Agent、生成式 Agent 社会模拟、概念验证项目，并列出挑战：长任务规划、记忆检索、工具选择、错误累积、可解释性。

## 三个关键判断

### 1. 规划不是“写个计划”，而是搜索与修正

CoT 让模型把中间步骤写出来，用更多测试时计算换更稳的结果；ToT 在每一步生成多个想法，再用评估器或投票搜索；ReAct 把“想”和“做”交错，用观察修正下一步。共同点是：计划不是一次生成，而是不断根据反馈调整。

### 2. 记忆的关键是“取什么”，不是“存多少”

上下文窗口有限，把所有历史都塞回去不可行。长期记忆靠外部存储 + 相关性检索。写入策略（什么值得记）和检索质量（取回的是否相关），比单纯扩大记忆库更重要。

### 3. 工具让 Agent 变强，也让它更容易错

工具越多，选择越难；工具返回可能是错的，Agent 需要校验，而不是全盘接受。更麻烦的是错误会沿循环累积：一步错，后面都在错的基础上推理。

## 放到你的学习里

- 画一张你的 Agent 结构图：规划、记忆、工具分别在哪？
- 给每一步加“观察-修正”的出口，而不是一条路走到黑。
- 记录失败案例，区分是规划错、记忆错还是工具错。

## 一句话记住

> Agent = 会规划、能记忆、会用工具的 LLM，而不是一个更长的提示词。`,
    lang: "en",
    readMinutes: 10,
    featured: true,
  }),
  item({
    id: "c-b-2",
    title: {
      zh: "图解 Transformer：不读公式也能建立直觉",
      en: "The Illustrated Transformer: intuition without formulas",
    },
    author: "Jay Alammar",
    platform: "深度博客",
    topicId: "blog",
    sourceUrl: "https://jalammar.github.io/illustrated-transformer/",
    publishedAt: "2018-06-27",
    tags: [
      { zh: "Transformer", en: "Transformer" },
      { zh: "注意力", en: "Attention" },
      { zh: "基础", en: "Foundations" },
    ],
    summary: {
      zh: "用图示拆开 encoder-decoder、self-attention、multi-head、位置编码、残差与 softmax，解释 Transformer 为什么能并行、能捕捉长距离依赖。",
      en: "Visual walkthrough of encoder-decoder, self-attention, multi-head, positional encoding, residuals and softmax, and why Transformers parallelize and capture long-range dependencies.",
    },
    takeaways: [
      { zh: "Q/K/V 本质是一次软检索：Query 找什么，Key 提供什么，Value 是取回的内容。", en: "Q/K/V is soft retrieval: Query asks, Key offers, Value is what gets fetched." },
      { zh: "多头注意力并行看不同关系，不必用一套权重处理所有关系。", en: "Multi-head attention looks at different relations in parallel." },
      { zh: "位置编码补上并行丢失的顺序信息。", en: "Positional encoding restores order lost by parallel processing." },
    ],
    why: {
      zh: "Transformer 是所有大模型的地基，但论文公式对初学者不友好。这篇经典图解用颜色、矩阵和步骤图，把 self-attention 讲到“能想象出来”。",
      en: "Transformers underpin all LLMs, but the paper is unfriendly. This classic visual guide makes self-attention imaginable.",
    },
    practice: {
      zh: "用一句话解释 Q/K/V，不许用公式；再画一个 3 个词的注意力矩阵。",
      en: "Explain Q/K/V in one sentence without formulas, then draw a 3-token attention matrix.",
    },
    content: `## 为什么值得读

Transformer 是所有大模型的地基。但直接读《Attention is All You Need》，很容易被矩阵维度和公式劝退。Jay Alammar 这篇图解的价值，是先让你“看见”信息怎么流动，再回头补数学。

它不是最严谨的教材，但可能是最好的第一遍。很多工程师对注意力的直觉，都是从这篇建立起来的。

## 原文在讲什么

文章从整体结构开始：encoder 堆叠、decoder 堆叠、encoder 与 decoder 之间的连接。然后把模型拆开，逐步讲：

- self-attention：每个词如何看其他词，Q、K、V 如何计算，权重如何归一化；
- multi-head attention：多组注意力并行，每组关注不同的关系；
- positional encoding：给并行输入补上顺序信息；
- residual connection 与 layer normalization：让深层网络可训练；
- 最后的 linear + softmax：输出词表上的概率分布。

它用翻译任务做例子，把“编码—解码—生成”的过程一步步画出来。

## 三个关键判断

### 1. Q/K/V 本质是一次“软检索”

Query 是当前词“我要找什么”，Key 是其他词“我能提供什么”，Value 是真正被取回的内容。注意力权重就是 Query 和 Key 的匹配度，加权求和就是一次可微的检索。用“检索”理解注意力，比背公式更直观。

### 2. 多头 = 并行看不同关系

一个头可能关注语法，另一个关注指代，还有一个关注远距离依赖。多头让模型不必用一套权重同时处理所有关系。每个头有自己的 Q/K/V 投影，最后拼接再线性变换。

### 3. 位置编码解决“并行丢失顺序”

Transformer 一次看全句，天然不知道先后。位置编码把顺序信息注入表示，否则“狗咬人”和“人咬狗”在模型眼里没有区别。后来的 RoPE 等方法，都是在这个问题上继续演进。

## 放到你的学习里

- 用一句话解释 Q/K/V，不许用公式。
- 画一个 3 个词的注意力矩阵，标出每行权重。
- 再读你常用模型的架构图，找出 GQA/MLA 改的是哪一块。

## 一句话记住

> Transformer 的核心不是“更深的网络”，而是让每个词按相关性去检索其他词。`,
    lang: "en",
    readMinutes: 11,
    featured: false,
  }),
  item({
    id: "c-b-3",
    title: {
      zh: "2025 大模型架构对比：同构之下的效率竞赛",
      en: "The 2025 LLM architecture comparison: efficiency under a shared skeleton",
    },
    author: "Sebastian Raschka",
    platform: "深度博客",
    topicId: "blog",
    sourceUrl: "https://magazine.sebastianraschka.com/p/the-big-llm-architecture-comparison",
    publishedAt: "2025-07-19",
    tags: [
      { zh: "架构", en: "Architecture" },
      { zh: "MoE", en: "MoE" },
      { zh: "开源模型", en: "Open models" },
    ],
    summary: {
      zh: "对比 DeepSeek V3/R1、Llama 4、Qwen3、Gemma 3 等旗舰开源模型：GQA/MLA、MoE、滑动窗口注意力、归一化与位置编码。结论是骨架高度相似，差异在效率与训练配方。",
      en: "Compares DeepSeek V3/R1, Llama 4, Qwen3, Gemma 3 and others: GQA/MLA, MoE, sliding-window attention, normalization and positional encoding. Similar skeletons, different efficiency choices.",
    },
    takeaways: [
      { zh: "架构在收敛：GQA、SwiGLU、RoPE 成为共同选择。", en: "Architectures are converging on GQA, SwiGLU and RoPE." },
      { zh: "MLA 压 KV cache 省显存，MoE 稀疏激活省算力，解决的不是同一个成本问题。", en: "MLA saves KV-cache memory; MoE saves compute. Different cost problems." },
      { zh: "读架构图比读榜单更能判断模型的上下文、推理成本和显存约束。", en: "Architecture diagrams reveal context, inference cost and memory constraints better than leaderboards." },
    ],
    why: {
      zh: "榜单告诉你“谁强”，架构对比告诉你“为什么强、成本花在哪”。这篇长文适合想从“会用”走向“看懂”的读者。",
      en: "Leaderboards say who is strong; architecture comparisons say why and where the cost goes. For moving from use to understanding.",
    },
    practice: {
      zh: "选一个你常用的开源模型，画出它的注意力与 FFN 结构，估算长上下文下的 KV cache。",
      en: "Pick an open model, draw its attention and FFN structure, and estimate KV cache for a long context.",
    },
    content: `## 为什么值得读

模型榜单每周都在更新，但大多数人不知道分数背后的结构差异。Raschka 这篇长文不看跑分，只看架构：注意力怎么省显存、MoE 怎么省算力、位置编码和归一化怎么演进。它适合想从“会用模型”走向“看懂模型”的读者。

## 原文在讲什么

文章对比 2025 年前后的旗舰开源模型：DeepSeek V3/R1、Llama 4、Qwen3、Gemma 3 等。重点拆解：

- 注意力：从 MHA 到 GQA，再到 MLA。GQA 让多个 query head 共享 key/value，减少 KV cache；MLA 把 key/value 压缩到低维空间再存，推理时再投影回来。
- MoE（Mixture-of-Experts）：用稀疏激活扩大参数量，而不按比例增加推理算力。
- 其他组件：归一化位置、激活函数（SwiGLU）、位置编码（RoPE）、滑动窗口/局部注意力等长上下文策略。

文章的核心观察是：这些模型的骨架高度相似，真正的差异在效率取舍和训练配方。

## 三个关键判断

### 1. 架构在收敛，数据与训练更关键

七年过去，Transformer 骨架没有被根本替换。GQA、SwiGLU、RoPE 成了共同选择。看到“全新架构”时，先找它改的是哪个组件，而不是被营销词带着走。模型之间的差距，越来越多来自数据质量、训练方法和后训练，而不是结构本身。

### 2. MLA 与 MoE 是两种不同的“省”

MLA 压缩 KV cache，省的是显存和带宽；MoE 稀疏激活，省的是推理算力。它们解决的不是同一个成本问题。长上下文场景更关心 KV cache，高并发场景更关心算力与吞吐。

### 3. 读架构图比读榜单更能判断模型

榜单会被训练数据和评测方式影响，甚至被“针对性训练”。架构图能告诉你更稳定的约束：上下文长度、推理成本、显存占用、是否适合本地部署。这些信息不会因为一次评测波动而改变。

## 放到你的学习里

- 选一个你常用的开源模型，画出它的注意力和 FFN 结构。
- 对比两个模型的 KV cache 大小，估算长上下文成本。
- 看到新模型发布，先看技术报告里的架构图，再看跑分。

## 一句话记住

> 模型之间的差距，越来越少来自“新结构”，更多来自“同样的结构，谁训练得更好、跑得更省”。`,
    lang: "en",
    readMinutes: 12,
    featured: false,
  }),
  item({
    id: "c-b-4",
    title: {
      zh: "2025 LLM 年度回顾：六个范式变化",
      en: "2025 LLM year in review: six paradigm shifts",
    },
    author: "Andrej Karpathy",
    platform: "深度博客",
    topicId: "blog",
    sourceUrl: "https://karpathy.bearblog.dev/year-in-review-2025/",
    publishedAt: "2025-12-19",
    tags: [
      { zh: "趋势", en: "Trends" },
      { zh: "RLVR", en: "RLVR" },
      { zh: "Agent", en: "Agents" },
    ],
    summary: {
      zh: "六个变化：RLVR 成为新训练阶段、智能是锯齿状的、Cursor 代表新的 LLM 应用层、Claude Code 让 AI 住在电脑里、Vibe coding 出圈、Nano Banana 指向图形化 LLM 界面。",
      en: "Six shifts: RLVR as a new training stage, jagged intelligence, Cursor as a new app layer, Claude Code on your computer, vibe coding, and visual LLM interfaces.",
    },
    takeaways: [
      { zh: "能力在可验证领域出现“尖峰”，benchmark 越来越容易被针对性训练。", en: "Capability spikes in verifiable domains; benchmarks are increasingly gameable." },
      { zh: "LLM 应用层的价值是 context engineering、多次调用编排、垂直 GUI 与自治滑块。", en: "The app layer's value is context engineering, orchestration, vertical GUI and an autonomy slider." },
      { zh: "编程门槛下降，但定义问题、设计验收、审查结果的能力更稀缺。", en: "Coding gets easier; defining problems, acceptance criteria and reviewing results get scarcer." },
    ],
    why: {
      zh: "Karpathy 的年度回顾不是新闻汇总，而是“哪些变化改变了我的世界观”。六条变化各自对应一个学习方向，适合用来校准你现在学的东西。",
      en: "Karpathy's review is not news; it is a list of shifts that changed his worldview. Each maps to a learning direction.",
    },
    practice: {
      zh: "选你正在学的一个方向，判断它落在六个变化中的哪一条，并写下一个今年要验证的小假设。",
      en: "Map what you are learning to one of the six shifts and write one small hypothesis to test this year.",
    },
    content: `## 为什么值得读

年度回顾很容易写成新闻合集：哪个模型发布了、哪个榜单刷新了。Karpathy 这篇不一样，他挑的是“改变了我世界观”的六个变化。每一条都不是产品发布，而是范式层面的移动。对学习者来说，这是一张校准图：你现在投入的方向，是不是正在变得重要。

## 原文在讲什么

文章列出 2025 年的六个变化：

1. RLVR（Reinforcement Learning from Verifiable Rewards，可验证奖励强化学习）成为预训练、SFT、RLHF 之后的新训练阶段。模型在数学、代码等可自动判分的环境里训练，自发长出分解问题、回退、重试等“推理”策略。
2. 智能是“锯齿状”的（jagged intelligence）。模型在某些点上是天才，在另一些点上很蠢；不能用“动物进化”的直觉去理解。与此同时，benchmark 越来越容易被针对性训练。
3. Cursor 代表新的 LLM 应用层：做 context engineering、编排多次调用、提供垂直 GUI、给用户一个“自治滑块”。
4. Claude Code 让 Agent 住在你的电脑里，带着你的环境、数据、密钥和上下文工作。
5. Vibe coding 让编程不再是专业者专属。
6. Nano Banana / LLM GUI 指向“用图像、信息图、幻灯片而不是纯文本”与模型交互。

## 三个关键判断

### 1. 能力在可验证领域“尖峰”，榜单越来越不可信

RLVR 让模型在能被自动判分的任务上快速提升，也让 benchmark 更容易被“针对性训练”。看到高分，先问：它在我的任务上也可验证吗？如果不可验证，高分未必能迁移。

### 2. LLM 应用层的价值是“编排 + 上下文”

应用不是套壳：它决定给模型什么上下文、怎么串多次调用、如何让人在环、自治到什么程度。Cursor 的护城河不是“调用了一个模型”，而是把上下文、工具和交互组合成垂直体验。

### 3. 编程门槛下降，判断力溢价上升

会写代码的人变多，但能定义问题、设计验收标准、审查结果的人更稀缺。Vibe coding 降低了“做出一个东西”的门槛，却没有降低“判断它是否值得交付”的门槛。

## 放到你的学习里

- 选一个你的任务，判断它是否“可验证”；可验证的部分优先交给模型。
- 给你的 AI 工作流加一个“自治滑块”：哪些步骤自动，哪些必须人确认。
- 练习用图表/幻灯片表达，而不是只发长文本。

## 一句话记住

> 2025 年最重要的变化不是某个模型，而是“如何组织模型”变成了一门新工程。`,
    lang: "en",
    readMinutes: 9,
    featured: true,
  }),
];

export const curatedStats = {
  count: curatedItems.length,
  zhihu: curatedItems.filter((i) => i.topicId === "zhihu").length,
  x: curatedItems.filter((i) => i.topicId === "x").length,
  guide: curatedItems.filter((i) => i.topicId === "guide").length,
  blog: curatedItems.filter((i) => i.topicId === "blog").length,
};

export function getCurated(id: string) {
  return curatedItems.find((i) => i.id === id) ?? null;
}
