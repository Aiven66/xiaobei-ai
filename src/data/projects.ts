import type { LText } from "@/lib/types";

/**
 * 7 个阶段项目：每个阶段一个可交付的小作品。
 * 不追求大而全，重点是让学习者留下可验证的产出。
 */
export interface StageProject {
  id: string;
  stageId: string;
  stageNum: string;
  color: string;
  title: LText;
  desc: LText;
  outcome: LText;
  duration: string;
  steps: string[];
  checklist: string[];
  deliverable: string;
}

export const stageProjects: StageProject[] = [
  {
    id: "p0",
    stageId: "s0",
    stageNum: "01",
    color: "#D9542B",
    title: { zh: "我的一页 AI 学习地图", en: "A one-page AI learning map" },
    desc: {
      zh: "把“我为什么要学、从哪开始、先学什么”写成一页纸，作为 30 天的起点。",
      en: "Put your why, starting point and first steps on one page as the starting point for 30 days.",
    },
    outcome: {
      zh: "一张能贴在桌前的一页纸，包含目标、路径和第一个可交付成果。",
      en: "A one-pager with your goal, path and first deliverable.",
    },
    duration: "40 分钟",
    steps: [
      "写下三个真实目标：工作里想省下的一小时、想做出的一个作品、想弄懂的一个概念。",
      "用“记忆 → 理解 → 应用 → 分析 → 评价 → 创造”给自己当前水平定位。",
      "从 7 个阶段里选 3 个最相关的，排出一个 30 天顺序。",
      "写下一个 30 天后要拿给别人看的具体成果。",
    ],
    checklist: [
      "目标不超过 3 个，且都能在一句话内说清",
      "每个阶段都对应一个具体任务，而不是“学习 XX”",
      "写清楚了每天可以投入多少分钟",
      "有一个可展示的最终成果",
    ],
    deliverable: "一页纸（文档或手写照片），包含目标、阶段顺序、每日时间与最终成果。",
  },
  {
    id: "p1",
    stageId: "s1",
    stageNum: "02",
    color: "#C99A2E",
    title: { zh: "我的 30 条 Prompt 工具箱", en: "My 30-prompt toolkit" },
    desc: {
      zh: "把日常重复任务整理成 30 条可复用提示词，每条都经过一次真实使用和修正。",
      en: "Turn recurring tasks into 30 reusable prompts, each tested and revised once.",
    },
    outcome: {
      zh: "一份按场景分类的 Prompt 库，能直接复制使用。",
      en: "A scenario-based prompt library you can copy and use immediately.",
    },
    duration: "2 小时",
    steps: [
      "列出你每周重复 3 次以上的 10 个任务。",
      "每个任务写一条 Prompt：角色、背景、输入、输出格式、验收标准。",
      "每条至少真实运行一次，记录失败原因并改一版。",
      "按“写作 / 分析 / 学习 / 生活”分类，标注适用模型。",
    ],
    checklist: [
      "30 条中至少有 10 条来自你的真实工作",
      "每条都有明确的输出格式",
      "至少 10 条经过一次失败后修正",
      "每条不超过 200 字，能直接复制",
    ],
    deliverable: "一个表格或文档：场景、Prompt、示例输出、修正记录。",
  },
  {
    id: "p2",
    stageId: "s2",
    stageNum: "03",
    color: "#4F7CAC",
    title: { zh: "个人知识库问答原型", en: "A personal knowledge-base Q&A prototype" },
    desc: {
      zh: "用 10 篇自己的资料做一个最小 RAG：能提问、能引用、答不出会说不知道。",
      en: "Build a minimal RAG over ten of your own documents: answer, cite, and admit when unsure.",
    },
    outcome: {
      zh: "一个能回答你专属问题的问答原型，并知道它的失败边界。",
      en: "A Q&A prototype for your own material, with known failure boundaries.",
    },
    duration: "3 小时",
    steps: [
      "选 10 篇同一主题的资料，统一转成纯文本。",
      "按 500-800 字切块，保留标题与来源。",
      "用一个支持文件/知识库的工具导入，或手写关键词检索。",
      "设计 10 个测试问题，记录答对、答错、拒答各多少。",
    ],
    checklist: [
      "每个回答都能指回原文段落",
      "资料里没有的问题，系统会明确说“找不到”",
      "记录了至少 3 个失败案例",
      "写清楚下一版要补的资料或规则",
    ],
    deliverable: "一个可运行的问答链接或录屏 + 10 题测试记录。",
  },
  {
    id: "p3",
    stageId: "s3",
    stageNum: "04",
    color: "#7A5AA6",
    title: { zh: "一个 Agent 工作流设计", en: "An agent workflow design" },
    desc: {
      zh: "不写代码也可以：把一个多步骤任务拆成角色、工具、状态和验收条件。",
      en: "No code required: decompose a multi-step task into roles, tools, state and acceptance criteria.",
    },
    outcome: {
      zh: "一张 Agent 流程图和一份失败预案。",
      en: "An agent flow diagram and a failure plan.",
    },
    duration: "2 小时",
    steps: [
      "选一个 3 步以上的真实任务，例如“收集竞品 → 对比 → 出报告”。",
      "画出每一步的输入、输出、由谁执行、失败时怎么办。",
      "标出哪些步骤必须人工确认，哪些可以自动。",
      "用一次真实任务跑通，记录卡点和绕过方式。",
    ],
    checklist: [
      "每个步骤都有明确输入和输出",
      "至少有一个“人工确认”节点",
      "有失败重试或降级方案",
      "跑通了一次真实任务",
    ],
    deliverable: "一张流程图 + 一次运行记录 + 失败预案。",
  },
  {
    id: "p4",
    stageId: "s4",
    stageNum: "05",
    color: "#3F7A62",
    title: { zh: "一个可交付的 AI 工作流", en: "A deliverable AI workflow" },
    desc: {
      zh: "选文档、表格或 PPT 中的一条链路，用 AI 把前后步骤串起来并交付给真实对象。",
      en: "Pick one document, sheet or slide workflow, connect it with AI and deliver it to a real audience.",
    },
    outcome: {
      zh: "一个别人能照着复用的工作流说明，以及一次真实交付。",
      en: "A reusable workflow guide and one real delivery.",
    },
    duration: "2-3 小时",
    steps: [
      "画出当前工作流：谁在什么节点做什么、卡在哪里。",
      "只替换最耗时的一步，保留其余人工环节。",
      "写一份 SOP：输入、Prompt、检查点、输出。",
      "交付给一个真实同事/朋友，收集一条反馈。",
    ],
    checklist: [
      "只改一个环节，能说清前后对比",
      "SOP 别人能照着做",
      "所有数字和引用都人工核对过",
      "拿到至少一条外部反馈",
    ],
    deliverable: "一份 SOP + 前后耗时对比 + 一条反馈。",
  },
  {
    id: "p5",
    stageId: "s5",
    stageNum: "06",
    color: "#B08968",
    title: { zh: "一个能发布的 AI 作品", en: "A publishable AI artifact" },
    desc: {
      zh: "图像、视频、网页或短文任选其一，按“规格 → 草稿 → 迭代 → 发布”完成。",
      en: "Choose an image, video, page or essay and ship it through spec, draft, iteration and publish.",
    },
    outcome: {
      zh: "一个公开链接，以及一份从 0 到 1 的过程记录。",
      en: "A public link and a process write-up.",
    },
    duration: "3-5 小时",
    steps: [
      "写清规格：给谁看、在哪发布、尺寸/时长、必须出现的信息。",
      "做三个小样，选一个方向。",
      "只改一个变量迭代三轮，记录每轮变化。",
      "发布并收集 3 条反馈。",
    ],
    checklist: [
      "规格在开工前写清楚",
      "至少迭代 3 轮，每轮只改一个变量",
      "作品有公开链接",
      "收集到 3 条具体反馈",
    ],
    deliverable: "公开作品链接 + 过程记录（问题、方案、结果、下一步）。",
  },
  {
    id: "p6",
    stageId: "s6",
    stageNum: "07",
    color: "#3F7A62",
    title: { zh: "30 天学习复盘与下一步", en: "A 30-day review and next step" },
    desc: {
      zh: "把 30 天的学习、作品和反馈收拢成一份复盘，决定下一阶段只学什么。",
      en: "Consolidate 30 days of learning, artifacts and feedback into a review and one next focus.",
    },
    outcome: {
      zh: "一份可分享的复盘，以及下一个 30 天的唯一重点。",
      en: "A shareable review and a single focus for the next 30 days.",
    },
    duration: "1 小时",
    steps: [
      "列出 30 天里完成的课程、练习、项目和外部反馈。",
      "写下三个“我以为会但实际不会”的点。",
      "选一个最有价值的短板，作为下一个 30 天的唯一重点。",
      "把复盘发布到任意平台，附上作品链接。",
    ],
    checklist: [
      "有作品链接，而不只是课程完成数",
      "至少 3 条外部反馈",
      "下一个重点只有一个",
      "写清楚下个 30 天的验收标准",
    ],
    deliverable: "一篇 800 字复盘 + 作品链接 + 下一个 30 天计划。",
  },
];
