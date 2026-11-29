import type { Stage } from "@/lib/types";

export const stages: Stage[] = [
  {
    slug: "start",
    order: 1,
    title: { zh: "认知起步", en: "Get Oriented" },
    subtitle: { zh: "先搞懂 AI 是什么、能做什么", en: "Understand what AI really is" },
    desc: {
      zh: "用最短的时间建立正确的心智模型：大模型不是搜索引擎，也不是全知全能。知道它的能力边界，后面的学习才不会走偏。",
      en: "Build the right mental model first. Large models are neither search engines nor know-it-alls. Knowing the boundaries keeps the rest of your learning on track.",
    },
    glyph: "compass",
    accent: "#5EEAD4",
    outcomes: [
      { zh: "用自己的话解释大模型的工作原理", en: "Explain how large models work in your own words" },
      { zh: "判断哪些任务适合交给 AI", en: "Judge which tasks are a good fit for AI" },
      { zh: "选出一条适合自己的学习路线", en: "Pick a learning route that fits you" },
    ],
  },
  {
    slug: "prompt",
    order: 2,
    title: { zh: "提示词与对话", en: "Prompt & Dialogue" },
    subtitle: { zh: "把 AI 变成听得懂人话的同事", en: "Turn AI into a colleague who gets you" },
    desc: {
      zh: "提示词不是玄学，而是一套可复用的沟通结构。掌握角色、背景、任务、格式、示例五要素，再配合澄清与迭代，输出质量会稳定上一个台阶。",
      en: "Prompting is not magic, it is a reusable communication structure. Role, context, task, format and examples, plus clarification and iteration, lift output quality consistently.",
    },
    glyph: "message",
    accent: "#7DD3FC",
    outcomes: [
      { zh: "套用五段式框架写出高质量提示词", en: "Write strong prompts with a five-part framework" },
      { zh: "用三轮迭代把模糊需求打磨清楚", en: "Refine vague requests in three rounds" },
      { zh: "用三道防线降低幻觉风险", en: "Reduce hallucination risk with three checks" },
    ],
  },
  {
    slug: "foundations",
    order: 3,
    title: { zh: "大模型原理", en: "How Models Work" },
    subtitle: { zh: "Token、训练、幻觉与 RAG", en: "Tokens, training, hallucination, RAG" },
    desc: {
      zh: "不需要会推导公式，但要知道 Token 怎么计费、上下文为什么会溢出、幻觉从哪来。原理通了，所有新产品和新概念你都能自己看懂。",
      en: "No formulas required, but you should know how tokens are billed, why context overflows and where hallucinations come from. Once the principles click, every new product becomes readable.",
    },
    glyph: "layers",
    accent: "#A78BFA",
    outcomes: [
      { zh: "理解 Token、上下文窗口与计费关系", en: "Connect tokens, context windows and pricing" },
      { zh: "说清楚幻觉的成因与四种应对", en: "Explain hallucination and four mitigations" },
      { zh: "判断什么时候该用 RAG 或微调", en: "Decide when to use RAG or fine-tuning" },
    ],
  },
  {
    slug: "visual",
    order: 4,
    title: { zh: "AI 绘画与多模态", en: "AI Art & Multimodal" },
    subtitle: { zh: "从会抽卡到能交付", en: "From lucky draws to deliverable work" },
    desc: {
      zh: "文生图已经进入生产流程。学会描述主体、风格、构图、光影，掌握角色一致性与商用边界，才能把图片真正用进项目里。",
      en: "Text-to-image is production-ready. Learn subject, style, composition and lighting, plus character consistency and licensing, to ship real work.",
    },
    glyph: "palette",
    accent: "#F0ABFC",
    outcomes: [
      { zh: "用公式化提示词稳定产出可用图", en: "Produce reliable images with a prompt formula" },
      { zh: "解决角色与风格一致性难题", en: "Solve character and style consistency" },
      { zh: "避开商用与版权风险", en: "Avoid commercial and copyright risks" },
    ],
  },
  {
    slug: "tools",
    order: 5,
    title: { zh: "AI 工具与工作流", en: "Tools & Workflows" },
    subtitle: { zh: "把 AI 接进每天的工作", en: "Wire AI into your daily work" },
    desc: {
      zh: "工具不在于多，而在于串成流程。从文档、表格、PPT 到编程、Agent 与自动化，把重复劳动交给系统，把判断留给自己。",
      en: "Tool count does not matter, flow does. From docs, sheets and slides to coding, agents and automation, hand repetition to systems and keep judgment for yourself.",
    },
    glyph: "workflow",
    accent: "#FCD34D",
    outcomes: [
      { zh: "搭建属于自己的 AI 工具组合", en: "Build your own AI tool stack" },
      { zh: "用 Agent 完成多步骤任务", en: "Complete multi-step tasks with agents" },
      { zh: "把重复工作变成自动化流程", en: "Turn repetitive work into automation" },
    ],
  },
  {
    slug: "create",
    order: 6,
    title: { zh: "应用与创造", en: "Build & Create" },
    subtitle: { zh: "做出作品，而不只是学会", en: "Ship work, not just knowledge" },
    desc: {
      zh: "学习的终点是产出。用 AI 做内容、做产品、做一人公司，把能力变成可展示的作品与可验证的结果。",
      en: "Learning ends in output. Use AI to create content, products and a one-person business, turning skills into visible work and verifiable results.",
    },
    glyph: "rocket",
    accent: "#FB923C",
    outcomes: [
      { zh: "跑通一条 AI 内容生产流水线", en: "Run an AI content pipeline end to end" },
      { zh: "从 0 到 1 做出一个小产品", en: "Build a small product from zero" },
      { zh: "沉淀可展示的作品集", en: "Build a portfolio that proves your skills" },
    ],
  },
];
