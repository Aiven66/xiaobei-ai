import type { LText } from "@/lib/types";
import { lessonPlainText } from "@/data/curriculum";
import { curatedItems, curatedTopics, platformText } from "@/data/curated";

/**
 * 学习目录：基于两份飞书知识库重新梳理的 60 节核心课（含资源库与知识库精选阶段）。
 * - 小北学AI知识库：https://ohokhul7ah.feishu.cn/wiki/ArHWw6T5Ni6mblkiTfNcOOB6njf
 * - 通往 AGI 之路：https://waytoagi.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e
 * 每节课另有站内精读正文（src/data/curriculum），原文链接仅作核对与延伸阅读。
 */
export interface CourseLesson {
  id: string;
  /** 原文 / 延伸阅读地址 */
  file: string;
  title: LText;
  desc: LText;
  tag: LText;
  navTitle: LText;
  partId: string;
  topicId: string;
  keyPoints?: LText[];
  practice?: LText;
  duration?: string;
  sourceName?: LText;
  /** 精选聚合扩展字段 */
  author?: string;
  platform?: string;
  platformLabel?: LText;
  publishedAt?: string;
  why?: LText;
  sourceUrl?: string;
  tags?: LText[];
}

export interface CourseTopic {
  id: string;
  title: LText;
  desc: LText;
  lessons: CourseLesson[];
}

export interface CoursePart {
  id: string;
  num: LText;
  title: LText;
  desc: LText;
  color: string;
  group: string;
  track: "core" | "special" | "bonus";
  outcome?: LText;
  topics: CourseTopic[];
  lessonCount: number;
  topicCount: number;
}

const SRC = {
  xb: {
    name: { zh: "小北学AI知识库", en: "Xiaobei AI Knowledge Base" } as LText,
    url: "https://ohokhul7ah.feishu.cn/wiki/ArHWw6T5Ni6mblkiTfNcOOB6njf",
  },
  xbGpt: {
    name: { zh: "ChatGPT 知识库 · 入门篇", en: "ChatGPT Knowledge Base" } as LText,
    url: "https://ohokhul7ah.feishu.cn/wiki/ZJEUwU3xKigMnRkj7b8cOoE4nLb",
  },
  way: {
    name: { zh: "通往 AGI 之路", en: "WaytoAGI" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e",
  },
  wayStart: {
    name: { zh: "WaytoAGI · 0. 起点", en: "WaytoAGI · Starting Point" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/QPe5w5g7UisbEkkow8XcDmOpn8e#NrgAdtP1roYXnyxV0ftc9QPEnFO",
  },
  wayIntro: {
    name: { zh: "WaytoAGI · AI 入门路径", en: "WaytoAGI · AI Starter Path" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/RJofwtPcci6YMJkzBP2cRFFOnIR",
  },
  wayPrompt: {
    name: { zh: "WaytoAGI · Prompt 提示词", en: "WaytoAGI · Prompting" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/Q5mXww4rriujFFkFQOzc8uIsnah",
  },
  wayAgents: {
    name: { zh: "WaytoAGI · AI Agents", en: "WaytoAGI · AI Agents" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/GFS0wJB78izVBmk3LVgcCn2MnCh",
  },
  wayPaint: {
    name: { zh: "WaytoAGI · AI 绘画", en: "WaytoAGI · AI Art" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/Q5ddwxfkMiVUZBkQXN7cgXf4nOb",
  },
  wayVideo: {
    name: { zh: "WaytoAGI · AI 视频", en: "WaytoAGI · AI Video" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/SPXQwl5TXiau0mkKb1zcqHxVnEm",
  },
  wayDev: {
    name: { zh: "WaytoAGI · AI 编程", en: "WaytoAGI · AI Coding" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/Pxj8wsMmOii7ZSkN0mYc8xdtnHb",
  },
  wayPapers: {
    name: { zh: "WaytoAGI · 论文精选", en: "WaytoAGI · Papers" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/Taqyw9f7hiMMLSk36BycHfjdn5b",
  },
  wayVideoFlow: {
    name: { zh: "WaytoAGI · 小开：视频制作管理流程", en: "WaytoAGI · Video Production Workflow" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/RlE0wZ1mJijmh4k1g71c791cnab",
  },
  wayVideoCase: {
    name: { zh: "WaytoAGI · 《月夜行》动画全流程", en: "WaytoAGI · Animated Short Breakdown" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/AHE4wNJZniRRlqkTlr7cYrKTnCf",
  },
  wayPoster: {
    name: { zh: "WaytoAGI · 即梦字体海报设计", en: "WaytoAGI · Poster Design Tutorial" } as LText,
    url: "https://waytoagi.feishu.cn/docx/OHeUdWg1foUKVZxbMRicn1bDnQg",
  },
  wayCodeZero: {
    name: { zh: "WaytoAGI · 零基础上手 AI 编程", en: "WaytoAGI · AI Coding from Zero" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/UwjzwJroTiK9fok8YfVcocFonYd",
  },
  wayCodeShip: {
    name: { zh: "WaytoAGI · 小白也能用的 AI 编程指南", en: "WaytoAGI · Shipping with AI" } as LText,
    url: "https://waytoagi.feishu.cn/wiki/Jf2dwLo4LiwmIBkySx4c7H5Wnjb",
  },
  lilian: {
    name: { zh: "Lilian Weng · LLM Powered Agents", en: "Lilian Weng · LLM Powered Agents" } as LText,
    url: "https://lilianweng.github.io/posts/2023-06-23-agent/",
  },
  xbImage: {
    name: { zh: "小北学AI · AI 绘画学习", en: "Xiaobei AI · AI Art" } as LText,
    url: "https://ohokhul7ah.feishu.cn/wiki/HcEawjK5siKoC2ksN3zc0XDjnxf",
  },
  xbMap: {
    name: { zh: "小北学AI · 思维导图合集", en: "Xiaobei AI · Mind Maps" } as LText,
    url: "https://ohokhul7ah.feishu.cn/wiki/PoBSwOqL5iqu0ik9KE3cMwCjn1g",
  },
  xbTools: {
    name: { zh: "小北学AI · AI 工具合集", en: "Xiaobei AI · AI Tools" } as LText,
    url: "https://ohokhul7ah.feishu.cn/wiki/HRVWwSIpIiom7QkKoGFcI3W8nle",
  },
  kimi: {
    name: { zh: "Kimi", en: "Kimi" } as LText,
    url: "https://www.kimi.com",
  },
  ollama: {
    name: { zh: "Ollama", en: "Ollama" } as LText,
    url: "https://ollama.com",
  },
  jimeng: {
    name: { zh: "即梦 AI", en: "Jimeng AI" } as LText,
    url: "https://jimeng.jianying.com",
  },
  midjourney: {
    name: { zh: "Midjourney", en: "Midjourney" } as LText,
    url: "https://www.midjourney.com",
  },
  elevenlabs: {
    name: { zh: "ElevenLabs", en: "ElevenLabs" } as LText,
    url: "https://elevenlabs.io",
  },
  feishu: {
    name: { zh: "飞书 AI", en: "Feishu AI" } as LText,
    url: "https://www.feishu.cn",
  },
};

type Seed = Omit<CourseLesson, "partId" | "topicId">;

const short = (t: LText): LText => ({
  zh: t.zh.split("：")[0],
  en: t.en.split(":")[0],
});

const seed = (
  id: string,
  title: LText,
  desc: LText,
  keyPoints: LText[],
  practice: LText,
  duration: string,
  src: { name: LText; url: string },
  tag: LText = { zh: "理解", en: "Understand" },
): Seed => ({
  id,
  file: src.url,
  title,
  navTitle: short(title),
  desc,
  keyPoints,
  practice,
  duration,
  sourceName: src.name,
  tag,
});

const stages: {
  id: string;
  num: LText;
  title: LText;
  desc: LText;
  outcome: LText;
  color: string;
  lessons: Seed[];
}[] = [
  {
    id: "s0",
    num: { zh: "阶段 01", en: "Stage 01" },
    title: { zh: "起点：先建立一张正确的地图", en: "Start: build the right map" },
    desc: {
      zh: "在动手之前，先弄清 AI 是什么、能做什么、学习该按什么顺序走。这一阶段解决“我该从哪开始”的焦虑。",
      en: "Before tools, get clear on what AI is, what it can do and the order to learn it. This stage removes the 'where do I start' anxiety.",
    },
    outcome: {
      zh: "能用自己的话解释大模型，并给自己选出一条 30 天学习路径。",
      en: "Explain LLMs in your own words and choose a 30-day learning path.",
    },
    color: "#D9542B",
    lessons: [
      seed(
        "s0-1",
        { zh: "AI 不是魔法：大模型到底是什么", en: "AI is not magic: what an LLM really is" },
        {
          zh: "用不涉及数学的方式讲清参数、训练与生成，理解它为什么“会说话”，却并不真正“懂”。",
          en: "Understand parameters, training and generation without the math, and why it can talk without truly understanding.",
        },
        [
          { zh: "大模型本质是海量参数的概率模型，根据上下文预测下一个词。", en: "An LLM is a huge probabilistic model predicting the next token from context." },
          { zh: "能力来自数据规模、参数规模与训练方法，而不是被写死的规则。", en: "Capability comes from data, scale and training, not hand-written rules." },
          { zh: "流畅表达不等于事实正确，幻觉是机制的一部分。", en: "Fluent output is not factual truth; hallucination is part of the mechanism." },
        ],
        {
          zh: "用三句话向家人解释大模型，不许出现“神经网络”“参数”这类词。",
          en: "Explain LLMs to a family member in three sentences without jargon.",
        },
        "10 min",
        SRC.xb,
        { zh: "记忆", en: "Remember" },
      ),
      seed(
        "s0-2",
        { zh: "为什么要学 AI：把焦虑换成目标", en: "Why learn AI: turn anxiety into a goal" },
        {
          zh: "就业、效率、创造力是三个最现实的理由。先找到自己的那一项，再决定学什么。",
          en: "Career, leverage and creativity are the three real reasons. Pick yours before picking tools.",
        },
        [
          { zh: "先锁定一个真实场景，而不是“我要系统学 AI”。", en: "Anchor on one real scenario instead of 'I will study AI systematically'." },
          { zh: "工具会过时，提问、判断与验证的方法可以迁移。", en: "Tools expire; questioning, judging and verifying transfer." },
          { zh: "AI 放大的是你的判断力，不是替代它。", en: "AI amplifies your judgment; it does not replace it." },
        ],
        {
          zh: "写下本周最想省下的一小时，指定一个可以交给 AI 的具体任务。",
          en: "Write down one hour you want back this week and one task to hand to AI.",
        },
        "8 min",
        SRC.xbGpt,
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s0-3",
        { zh: "学习路径：记忆 → 理解 → 应用 → 分析 → 评价 → 创造", en: "The path: remember → understand → apply → analyze → evaluate → create" },
        {
          zh: "用布鲁姆分类法安排学习顺序：先看懂，再用起来，最后才是创造。每一层都要有可验证的产出。",
          en: "Use Bloom's taxonomy to sequence learning: understand, apply, then create. Every level needs a verifiable output.",
        },
        [
          { zh: "六层递进，不要一上来就学 Agent 和微调。", en: "Six levels; don't jump straight to agents or fine-tuning." },
          { zh: "每一层都用一个作品或一次实践来验收。", en: "Validate each level with a small deliverable or practice." },
          { zh: "应用层投入的时间应最多，因为它最接近真实收益。", en: "Spend most time applying, because that is where value shows up." },
        ],
        {
          zh: "判断自己现在在第几层，写下这一层要交付的一个成果。",
          en: "Identify your current level and write one deliverable for it.",
        },
        "10 min",
        SRC.wayStart,
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s0-4",
        { zh: "术语地图：20 个词看懂 AI 新闻", en: "Term map: 20 words to read AI news" },
        {
          zh: "大模型、Token、上下文、Prompt、RAG、Agent、微调、多模态……先建立一张能互相连接的概念网。",
          en: "LLM, token, context, prompt, RAG, agent, fine-tuning, multimodal: build a connected concept map.",
        },
        [
          { zh: "把词分成“模型 / 应用 / 工程”三组，记忆负担会小很多。", en: "Group terms into model, application and engineering to reduce load." },
          { zh: "遇到新词先找类比，再让 AI 给出反例。", en: "When you meet a new term, find an analogy, then ask AI for a counterexample." },
          { zh: "能用自己的话解释，才算真的认识。", en: "You only know a term when you can explain it yourself." },
        ],
        {
          zh: "让 AI 用“开餐厅”的类比解释 RAG、Agent 和微调的区别。",
          en: "Ask AI to explain RAG, agents and fine-tuning using a restaurant analogy.",
        },
        "12 min",
        SRC.wayStart,
        { zh: "记忆", en: "Remember" },
      ),
      seed(
        "s0-5",
        { zh: "能力边界：AI 会什么、不会什么", en: "Boundaries: what AI can and cannot do" },
        {
          zh: "擅长生成、总结、翻译、改写与写代码；不擅长事实核查、长期记忆和稳定执行。知道边界，才知道哪里必须人来把关。",
          en: "Strong at generating, summarizing, translating, rewriting and coding; weak at fact-checking, long-term memory and reliable execution.",
        },
        [
          { zh: "概率生成不等于事实，关键信息必须二次核实。", en: "Probabilistic output is not fact; verify anything important." },
          { zh: "上下文窗口有限，长任务要分段并保留摘要。", en: "Context is finite; split long tasks and keep summaries." },
          { zh: "越开放、越长期的任务，越需要人设定验收标准。", en: "The more open-ended the task, the more humans must define done." },
        ],
        {
          zh: "让 AI 回答一个你熟悉的专业问题，标出三处可疑或错误的说法。",
          en: "Ask AI a question in your own field and flag three suspicious claims.",
        },
        "12 min",
        SRC.xb,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s0-6",
        { zh: "学习环境：先固定一个顺手的入口", en: "Set up: pick one tool and stay with it" },
        {
          zh: "ChatGPT、Kimi、豆包、Claude 各有侧重。先用起来，再根据长文、多模态、编程等需求扩展。",
          en: "ChatGPT, Kimi, Doubao and Claude differ. Start with one, then expand for long context, multimodal or coding.",
        },
        [
          { zh: "新手最忌讳同时学五个工具。", en: "The biggest beginner mistake is learning five tools at once." },
          { zh: "长文阅读优先选长上下文产品。", en: "For long documents, choose a long-context product first." },
          { zh: "固定入口并连续使用七天，比收藏十个网址有效。", en: "One tool for seven days beats bookmarking ten sites." },
        ],
        {
          zh: "选定一个主用工具，连续七天只用它完成日常任务。",
          en: "Pick one main tool and use only it for seven days.",
        },
        "6 min",
        SRC.wayIntro,
        { zh: "应用", en: "Apply" },
      ),
    ],
  },
  {
    id: "s1",
    num: { zh: "阶段 02", en: "Stage 02" },
    title: { zh: "入门：学会把话说清楚", en: "Beginner: learn to ask well" },
    desc: {
      zh: "Prompt 不是咒语，而是把角色、目标、背景和输出格式说清楚。这一阶段让你从“能用”走到“稳定好用”。",
      en: "Prompting is not magic; it is stating role, goal, context and format. Move from 'it works' to 'it works reliably'.",
    },
    outcome: {
      zh: "拥有 5 个可复用的 Prompt 模板，并能通过迭代把结果收敛到可用。",
      en: "Own five reusable prompt templates and iterate output to a usable result.",
    },
    color: "#3D6B5B",
    lessons: [
      seed(
        "s1-1",
        { zh: "Prompt 是什么：把要求说清楚", en: "What a prompt is: state the request clearly" },
        {
          zh: "Prompt 是你给模型的完整工作说明。具体永远优于客气，一次只解决一个问题。",
          en: "A prompt is the full work brief. Specific beats polite, and one prompt should solve one problem.",
        },
        [
          { zh: "含糊的输入只会得到含糊的输出。", en: "Vague input produces vague output." },
          { zh: "把“帮我写个方案”改成包含对象、目标、限制和格式的说明。", en: "Turn 'write a plan' into audience, goal, constraints and format." },
          { zh: "先写清楚，再谈技巧。", en: "Clarity comes before tricks." },
        ],
        {
          zh: "把一句模糊需求改写成包含四个要素的 Prompt，并对比输出差异。",
          en: "Rewrite a vague request into a four-part prompt and compare outputs.",
        },
        "10 min",
        SRC.xbGpt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s1-2",
        { zh: "四段式 Prompt：角色、目标、上下文、格式", en: "The four-part prompt: role, goal, context, format" },
        {
          zh: "一个够用的通用骨架：你是谁、要完成什么、已知什么、按什么格式交付。",
          en: "A reliable skeleton: who you are, what to do, what is known, and how to deliver.",
        },
        [
          { zh: "角色决定视角，目标决定取舍。", en: "Role sets perspective; goal sets trade-offs." },
          { zh: "上下文包括读者、场景、已有材料和限制。", en: "Context covers audience, setting, materials and constraints." },
          { zh: "输出格式越明确，返工越少。", en: "The clearer the format, the less rework." },
        ],
        {
          zh: "用四段式让 AI 产出一份你真实需要的周报，并保存为模板。",
          en: "Use the four-part structure to produce a real weekly report and save it as a template.",
        },
        "12 min",
        SRC.wayPrompt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s1-3",
        { zh: "给例子：用 Few-shot 稳住输出", en: "Show examples: stabilize output with few-shot" },
        {
          zh: "与其反复描述风格，不如给一到三个示例。示例要覆盖正常情况和边界情况。",
          en: "Instead of describing style repeatedly, give one to three examples covering normal and edge cases.",
        },
        [
          { zh: "示例是最强的格式约束。", en: "Examples are the strongest format constraint." },
          { zh: "示例风格要一致，否则模型会摇摆。", en: "Keep examples consistent or the model wavers." },
          { zh: "给反例同样有效：告诉它什么不要。", en: "Counterexamples work too: show what to avoid." },
        ],
        {
          zh: "给 AI 两篇你满意的文案，再让它按同样风格写第三条。",
          en: "Give AI two pieces you like, then ask for a third in the same style.",
        },
        "12 min",
        SRC.wayPrompt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s1-4",
        { zh: "让 AI 先想再答：拆解与自检", en: "Think first: decomposition and self-check" },
        {
          zh: "复杂任务不要一步到位。先让它列步骤、标风险，再逐步执行，最后按清单自检。",
          en: "For complex tasks, ask for steps and risks first, execute step by step, then self-check against a list.",
        },
        [
          { zh: "先计划后执行，能显著减少跑偏。", en: "Plan before execution to reduce drift." },
          { zh: "让它列出“可能错在哪”，比笼统要求“仔细点”有用。", en: "Asking where it might be wrong beats 'be careful'." },
          { zh: "长任务拆成小步，每步都可验收。", en: "Split long tasks into verifiable steps." },
        ],
        {
          zh: "让 AI 先写五步计划，你确认后再让它执行第一步。",
          en: "Have AI write a five-step plan; approve it, then execute step one.",
        },
        "14 min",
        SRC.wayPrompt,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s1-5",
        { zh: "迭代：把 AI 培养成你的助手", en: "Iterate: train AI into your assistant" },
        {
          zh: "好结果通常来自三到五轮对话。明确反馈、逐轮收敛，并把好用的 Prompt 存下来。",
          en: "Good output usually takes three to five rounds. Give specific feedback, converge, and save what works.",
        },
        [
          { zh: "反馈要具体到句子和标准，而不是“再改改”。", en: "Point to exact sentences and criteria, not 'try again'." },
          { zh: "每轮只改一个维度，才能知道什么有效。", en: "Change one dimension per round to learn what works." },
          { zh: "建立自己的 Prompt 库，是最划算的复利。", en: "A personal prompt library is the best compounding asset." },
        ],
        {
          zh: "把一次对话迭代三轮，保存最终版 Prompt 和输出。",
          en: "Iterate one conversation three rounds and save the final prompt and output.",
        },
        "15 min",
        SRC.xbGpt,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s1-6",
        { zh: "常见翻车：幻觉、跑题、格式错", en: "Common failures: hallucination, drift, broken format" },
        {
          zh: "三类问题各有对策：要求来源、限定结构、缩短任务并逐段确认。",
          en: "Three fixes: demand sources, constrain structure, shorten tasks and confirm section by section.",
        },
        [
          { zh: "要求给出来源，并真的点开验证。", en: "Ask for sources and actually open them." },
          { zh: "用固定标题和字段约束输出。", en: "Constrain output with fixed headings and fields." },
          { zh: "关键事实至少用两个独立来源交叉验证。", en: "Cross-check key facts with two independent sources." },
        ],
        {
          zh: "让 AI 给出三个来源，逐一打开验证真假，记录结果。",
          en: "Ask for three sources, open each one, and record what holds up.",
        },
        "15 min",
        SRC.xbGpt,
        { zh: "评价", en: "Evaluate" },
      ),
    ],
  },
  {
    id: "s2",
    num: { zh: "阶段 03", en: "Stage 03" },
    title: { zh: "应用：把 AI 用进真实工作", en: "Apply: use AI in real work" },
    desc: {
      zh: "写作、学习、办公、研究、图像与视频。每个场景都按“人定方向、AI 扩产、人做验收”来分工。",
      en: "Writing, learning, office work, research, image and video. In each, humans set direction, AI expands output, humans verify.",
    },
    outcome: {
      zh: "在工作里稳定用上 AI，每周至少省下两小时。",
      en: "Use AI consistently at work and save at least two hours a week.",
    },
    color: "#B08A2E",
    lessons: [
      seed(
        "s2-1",
        { zh: "写作：从选题到改稿的完整分工", en: "Writing: from idea to final draft" },
        {
          zh: "人负责观点、结构和最终判断，AI 负责资料、初稿和改稿。先大纲后正文，最后一定要回到自己的语气。",
          en: "Humans own the thesis, structure and final call; AI handles research, drafts and edits. Outline first, then restore your voice.",
        },
        [
          { zh: "先让 AI 列三个不同角度的提纲，再由你选。", en: "Ask for three angles, then choose one yourself." },
          { zh: "初稿只求结构完整，不追求一次成文。", en: "Draft for structure, not perfection." },
          { zh: "最后一遍必须自己读，删掉不像你说的话。", en: "Read the final pass yourself and cut what doesn't sound like you." },
        ],
        {
          zh: "用 AI 完成一篇 800 字文章的提纲、初稿和一轮改稿。",
          en: "Produce an outline, draft and one revision of an 800-word article with AI.",
        },
        "25 min",
        SRC.wayPrompt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s2-2",
        { zh: "学习：把 AI 当私教，而不是答案机", en: "Learning: use AI as a tutor, not an answer key" },
        {
          zh: "让 AI 解释、追问、出题、批改。用费曼复述检验自己，而不是看完就关掉。",
          en: "Have AI explain, question, quiz and grade. Use Feynman-style recall instead of scrolling and closing.",
        },
        [
          { zh: "先自己讲一遍，再让 AI 指出漏洞。", en: "Explain first, then let AI find the gaps." },
          { zh: "连续追问三个“为什么”，直到触及原理。", en: "Ask 'why' three times until you reach first principles." },
          { zh: "让 AI 出题并批改，比被动阅读有效得多。", en: "Quizzing with feedback beats passive reading." },
        ],
        {
          zh: "学一个陌生概念，让 AI 出五道题并逐题批改。",
          en: "Learn a new concept, then have AI quiz you with five questions and grade them.",
        },
        "20 min",
        SRC.wayIntro,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s2-3",
        { zh: "办公：会议、邮件与表格", en: "Office: meetings, email and spreadsheets" },
        {
          zh: "先给原始材料，再限定输出格式。让 AI 同时产出纪要、待办和跟进邮件，减少二次整理。",
          en: "Give raw material, constrain the format, and produce minutes, action items and a follow-up email in one pass.",
        },
        [
          { zh: "原始记录越完整，纪要越可靠。", en: "Richer raw notes make better minutes." },
          { zh: "待办必须包含负责人和截止时间。", en: "Action items need an owner and a deadline." },
          { zh: "敏感信息先脱敏，再交给 AI。", en: "Redact sensitive data before sending it to AI." },
        ],
        {
          zh: "用一段会议记录生成纪要、待办清单和一封跟进邮件。",
          en: "Turn meeting notes into minutes, action items and a follow-up email.",
        },
        "20 min",
        SRC.wayPrompt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s2-4",
        { zh: "搜索与研究：从信息到结论", en: "Research: from information to conclusion" },
        {
          zh: "让 AI 多源交叉、区分事实与观点，并主动列出反方证据。结论必须能回溯到来源。",
          en: "Cross-check sources, separate fact from opinion, and ask for counterevidence. Conclusions must trace back to sources.",
        },
        [
          { zh: "先让 AI 列问题，再让它找答案。", en: "Have AI list questions before answers." },
          { zh: "强制要求“支持”和“反对”各三条。", en: "Require three points for and three against." },
          { zh: "保存来源链接，避免二手信息层层失真。", en: "Save source links to avoid degradation through summaries." },
        ],
        {
          zh: "选一个争议话题，让 AI 列出支持与反对各三条，并核对来源。",
          en: "Pick a debated topic; get three pros and three cons, then verify the sources.",
        },
        "25 min",
        SRC.way,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s2-5",
        { zh: "图像：写出你的第一个画面", en: "Image: compose your first visual prompt" },
        {
          zh: "图像 Prompt 的四个抓手：主体、风格、构图、光线。先模仿优秀作品，再逐步加入自己的东西。",
          en: "Four handles: subject, style, composition, lighting. Imitate good work first, then add your own.",
        },
        [
          { zh: "先定主体和用途，再谈风格。", en: "Fix subject and use before style." },
          { zh: "一次只改一个变量，才能知道哪句话起作用。", en: "Change one variable at a time to learn what works." },
          { zh: "商用前确认模型与素材的版权边界。", en: "Check licensing before commercial use." },
        ],
        {
          zh: "用四要素写一个图像 Prompt，生成四版并选出最好的一版。",
          en: "Write a four-part image prompt, generate four versions and pick one.",
        },
        "20 min",
        SRC.wayPaint,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s2-6",
        { zh: "视频：一个人完成一条 15 秒短片", en: "Video: ship a 15-second short solo" },
        {
          zh: "按脚本、分镜、画面、配音、剪辑的顺序推进。先做 15 秒，统一风格，再考虑加长。",
          en: "Go script, storyboard, shots, voice, edit. Start with 15 seconds, keep style consistent, then extend.",
        },
        [
          { zh: "先写清一句话故事，再生成画面。", en: "Write the one-line story before generating shots." },
          { zh: "镜头之间保持角色、色调和光线一致。", en: "Keep character, palette and lighting consistent across shots." },
          { zh: "预留返工时间，AI 视频很少一次成功。", en: "Budget for rework; AI video rarely works first try." },
        ],
        {
          zh: "做一条 15 秒、三个镜头的 AI 短片，并写一段复盘。",
          en: "Make a 15-second, three-shot AI video and write a short retrospective.",
        },
        "40 min",
        SRC.wayVideoFlow,
        { zh: "创造", en: "Create" },
      ),
    ],
  },
  {
    id: "s3",
    num: { zh: "阶段 04", en: "Stage 04" },
    title: { zh: "分析：建立自己的判断力", en: "Analyze: build your own judgment" },
    desc: {
      zh: "信息越多，判断越值钱。学会分级信息源、读论文、看评测、算成本，并知道什么不能交给 AI。",
      en: "The more information, the more judgment matters. Grade sources, read papers, evaluate models, count costs and know what not to share.",
    },
    outcome: {
      zh: "能独立判断一条 AI 信息是否可信、一个模型是否适合你的任务。",
      en: "Judge whether an AI claim is credible and whether a model fits your task.",
    },
    color: "#8C5A7A",
    lessons: [
      seed(
        "s3-1",
        { zh: "信息源分级：论文、报告、博客、社媒", en: "Source tiers: papers, reports, blogs, social" },
        {
          zh: "不同来源的可信度和时效性不同。先看来源，再看结论，能过滤掉大部分噪音。",
          en: "Sources differ in credibility and freshness. Check the source before the claim to filter most noise.",
        },
        [
          { zh: "论文看方法与样本，报告看利益相关方。", en: "Papers: methods and samples. Reports: who funded them." },
          { zh: "博客适合建立直觉，不适合当唯一依据。", en: "Blogs build intuition, not sole evidence." },
          { zh: "社媒看线索，必须回到一手来源。", en: "Social media gives leads; return to primary sources." },
        ],
        {
          zh: "挑一条今天的 AI 新闻，追溯它的一手来源并判断可信度。",
          en: "Take today's AI news, trace the primary source and rate its credibility.",
        },
        "18 min",
        SRC.way,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s3-2",
        { zh: "读论文：三遍法，不必逐字读完", en: "Read papers: three passes, not word by word" },
        {
          zh: "第一遍读标题、摘要、图表和结论；第二遍看方法；第三遍才深入细节。大部分论文只需要第一遍。",
          en: "Pass one: title, abstract, figures, conclusion. Pass two: method. Pass three: details. Most papers only need pass one.",
        },
        [
          { zh: "先判断“这篇和我有关吗”，再决定投入。", en: "Decide relevance before investing time." },
          { zh: "图表往往比正文更诚实。", en: "Figures are often more honest than prose." },
          { zh: "让 AI 生成术语表和质疑清单，辅助精读。", en: "Use AI for a glossary and a list of questions." },
        ],
        {
          zh: "用三遍法读一篇论文，写下一个你能复述的结论和两个疑问。",
          en: "Read one paper with three passes; write one takeaway and two questions.",
        },
        "30 min",
        SRC.wayPapers,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s3-3",
        { zh: "模型评测：榜单不等于好用", en: "Model evaluation: leaderboards are not fit" },
        {
          zh: "榜单测的是平均能力，你的任务需要的是特定能力。用自己的真实任务做小规模对比，才有意义。",
          en: "Leaderboards measure average ability; your task needs specific ability. Run a small test on your own work.",
        },
        [
          { zh: "先写验收标准，再比较模型。", en: "Define acceptance criteria before comparing models." },
          { zh: "同一提示词、同一输入，至少测五个样本。", en: "Same prompt, same input, at least five samples." },
          { zh: "速度、价格、稳定性都算评测维度。", en: "Speed, price and reliability are part of evaluation." },
        ],
        {
          zh: "用你的一个真实任务，对比两个模型的输出并打分。",
          en: "Compare two models on one real task and score the outputs.",
        },
        "30 min",
        SRC.way,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s3-4",
        { zh: "成本：Token、订阅与 API", en: "Cost: tokens, subscriptions and APIs" },
        {
          zh: "按用量付费和包月订阅适合不同场景。理解 Token 计费方式，才能判断什么时候该换模型。",
          en: "Usage-based and subscription plans fit different cases. Understand token billing to know when to switch.",
        },
        [
          { zh: "输入和输出都计费，长上下文成本更高。", en: "Input and output both cost; long context costs more." },
          { zh: "高频轻任务用小模型，复杂任务再上大模型。", en: "Small models for frequent light tasks; large models for hard ones." },
          { zh: "先估算月用量，再选订阅或 API。", en: "Estimate monthly usage before choosing a plan." },
        ],
        {
          zh: "估算你一周的 AI 用量，比较订阅与 API 两种方案的成本。",
          en: "Estimate your weekly usage and compare subscription versus API cost.",
        },
        "15 min",
        SRC.way,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s3-5",
        { zh: "安全与隐私：什么不能发给 AI", en: "Security: what never goes into AI" },
        {
          zh: "身份证、密码、客户名单、未公开财务数据都不应直接粘贴。先脱敏，再使用。",
          en: "IDs, passwords, customer lists and unreleased financials should never be pasted directly. Redact first.",
        },
        [
          { zh: "默认所有输入都可能被记录。", en: "Assume every input may be logged." },
          { zh: "用占位符替换姓名、电话和公司名。", en: "Replace names, numbers and companies with placeholders." },
          { zh: "企业场景先确认数据合规要求。", en: "In companies, confirm data compliance first." },
        ],
        {
          zh: "把一段含敏感信息的文本脱敏后，再交给 AI 总结。",
          en: "Redact a sensitive passage, then ask AI to summarize it.",
        },
        "15 min",
        SRC.way,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s3-6",
        { zh: "版权与合规：生成内容的边界", en: "Copyright: the edges of generated content" },
        {
          zh: "AI 生成不等于免版权。商用前确认模型条款、素材来源和平台规则，保留生成记录。",
          en: "AI output is not copyright-free. Check model terms, asset sources and platform rules; keep records.",
        },
        [
          { zh: "不同模型对商用和署名的要求不同。", en: "Models differ on commercial use and attribution." },
          { zh: "模仿在世艺术家风格存在风险。", en: "Imitating living artists carries risk." },
          { zh: "保留 Prompt 与生成记录，便于追溯。", en: "Keep prompts and generation records for traceability." },
        ],
        {
          zh: "查清你常用模型的商用条款，写下三条使用红线。",
          en: "Read the commercial terms of your main model and write three red lines.",
        },
        "18 min",
        SRC.way,
        { zh: "评价", en: "Evaluate" },
      ),
    ],
  },
  {
    id: "s4",
    num: { zh: "阶段 05", en: "Stage 05" },
    title: { zh: "创造：做出自己的 AI 作品", en: "Create: ship your own AI work" },
    desc: {
      zh: "从会用走向会造。理解 Agent 的工具、记忆与规划，用现成平台搭 Bot，再用 AI 编程把想法做成产品。",
      en: "Move from using to building. Learn agent tools, memory and planning; build bots on existing platforms; then ship with AI coding.",
    },
    outcome: {
      zh: "独立做出一个可用的 AI 小工具或工作流，并上线给他人使用。",
      en: "Build and ship a usable AI tool or workflow others can use.",
    },
    color: "#3F6E8C",
    lessons: [
      seed(
        "s4-1",
        { zh: "Agent 是什么：工具、记忆与规划", en: "What an agent is: tools, memory, planning" },
        {
          zh: "Agent 不是更长的 Prompt，而是能调用工具、保留状态、拆解目标的系统。先理解结构，再谈平台。",
          en: "An agent is not a longer prompt; it calls tools, keeps state and decomposes goals. Understand the structure before platforms.",
        },
        [
          { zh: "工具让模型能做事，记忆让它能连续做事。", en: "Tools let it act; memory lets it act over time." },
          { zh: "规划能力决定它能处理多复杂的任务。", en: "Planning determines task complexity it can handle." },
          { zh: "权限越大，越需要人工确认和回滚机制。", en: "More permissions demand confirmation and rollback." },
        ],
        {
          zh: "画出一个你想要的 Agent：输入、工具、记忆、输出各是什么。",
          en: "Sketch your agent: inputs, tools, memory and outputs.",
        },
        "20 min",
        SRC.lilian,
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s4-2",
        { zh: "从 Bot 开始：用扣子搭一个助手", en: "Start with a bot: build on Coze" },
        {
          zh: "用现成平台最快看到结果：选场景、写人设、接知识库、加工具，再发布到聊天入口。",
          en: "Platforms give the fastest feedback: pick a scenario, write persona, connect knowledge, add tools, publish.",
        },
        [
          { zh: "先做一个只解决单一问题的小 Bot。", en: "Start with a bot solving one narrow problem." },
          { zh: "知识库决定事实质量，人设决定语气。", en: "Knowledge sets factual quality; persona sets tone." },
          { zh: "发布后收集真实问题，再迭代。", en: "After launch, collect real questions and iterate." },
        ],
        {
          zh: "在扣子上做一个回答你所在行业常见问题的 Bot，并发给三个朋友试用。",
          en: "Build a Coze bot answering common questions in your field and test it with three friends.",
        },
        "45 min",
        SRC.wayAgents,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s4-3",
        { zh: "工作流：把重复任务串起来", en: "Workflows: chain repetitive tasks" },
        {
          zh: "把“收集—整理—生成—发布”拆成节点，让 AI 在固定流程里工作。稳定来自流程，不来自单次灵感。",
          en: "Split collect, organize, generate and publish into nodes. Reliability comes from process, not one-off inspiration.",
        },
        [
          { zh: "先画流程，再选工具。", en: "Draw the process before choosing tools." },
          { zh: "每个节点都要有明确的输入输出。", en: "Every node needs clear input and output." },
          { zh: "先自动化最高频的一步。", en: "Automate the most frequent step first." },
        ],
        {
          zh: "选一个每周都做的重复任务，画出可自动化的四步流程。",
          en: "Pick a weekly repetitive task and sketch a four-step automatable flow.",
        },
        "30 min",
        SRC.wayAgents,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s4-4",
        { zh: "上下文工程：让 AI 记住重点", en: "Context engineering: make AI remember what matters" },
        {
          zh: "上下文不是越长越好。把目标、约束、已有结论和待办压缩成结构化摘要，才能稳定推进长任务。",
          en: "More context is not better. Compress goals, constraints, findings and todos into a structured brief.",
        },
        [
          { zh: "每轮开始前，先给一页纸的背景摘要。", en: "Start each round with a one-page brief." },
          { zh: "把“已确认”和“待验证”分开写。", en: "Separate confirmed facts from open questions." },
          { zh: "长对话定期压缩，丢掉的必须可恢复。", en: "Compress long threads, but keep dropped details recoverable." },
        ],
        {
          zh: "为你的一个长期项目写一份 300 字上下文摘要，并让 AI 据此继续工作。",
          en: "Write a 300-character context brief for a long project and have AI continue from it.",
        },
        "25 min",
        SRC.wayPrompt,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s4-5",
        { zh: "AI 编程：用自然语言做出产品", en: "AI coding: build with natural language" },
        {
          zh: "从零基础到上线，关键是拆小、验收和迭代。先做能跑的最小版本，再加功能。",
          en: "From zero to launch, the keys are small steps, acceptance checks and iteration. Ship a minimal working version first.",
        },
        [
          { zh: "先把需求写成可验收的页面和动作。", en: "Turn needs into verifiable pages and actions." },
          { zh: "每次只加一个功能，坏了能回滚。", en: "Add one feature at a time so you can roll back." },
          { zh: "让 AI 解释代码，避免自己完全失控。", en: "Have AI explain the code so you stay in control." },
        ],
        {
          zh: "用 AI 编程做一个单页小工具，并部署到可访问的网址。",
          en: "Build a single-page tool with AI and deploy it to a public URL.",
        },
        "60 min",
        SRC.wayCodeZero,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s4-6",
        { zh: "从 Demo 到上线：验证与迭代", en: "From demo to launch: validate and iterate" },
        {
          zh: "上线不是终点。找五个真实用户，观察他们在哪里卡住，再决定下一版做什么。",
          en: "Launch is not the end. Find five real users, watch where they get stuck, then decide the next version.",
        },
        [
          { zh: "先验证有人愿意用，再优化细节。", en: "Validate willingness to use before polishing." },
          { zh: "记录失败路径，比记录成功更有价值。", en: "Log failure paths; they teach more than successes." },
          { zh: "每版只解决一个最大的问题。", en: "Solve the biggest problem in each release." },
        ],
        {
          zh: "把你的小工具发给五个人，记录三个最常见的卡点。",
          en: "Send your tool to five people and record the three most common blockers.",
        },
        "30 min",
        SRC.wayCodeShip,
        { zh: "评价", en: "Evaluate" },
      ),
    ],
  },
  {
    id: "s5",
    num: { zh: "阶段 06", en: "Stage 06" },
    title: { zh: "前沿：持续更新，不被落下", en: "Frontier: keep evolving" },
    desc: {
      zh: "AI 每周都在变，但你不必追每一条新闻。建立固定的信息节奏、论文筛选和个人知识库，让学习可持续。",
      en: "AI changes weekly, but you don't need every headline. Build a steady information rhythm, paper filter and personal knowledge base.",
    },
    outcome: {
      zh: "形成一套每周 30 分钟的更新机制，并留下可复用的个人知识库。",
      en: "Set a 30-minute weekly update ritual and keep a reusable personal knowledge base.",
    },
    color: "#5C6B3D",
    lessons: [
      seed(
        "s5-1",
        { zh: "每周 30 分钟：跟上 AI 变化", en: "30 minutes a week: stay current" },
        {
          zh: "固定时间、固定来源、固定产出。只看三类信息：新模型、新工具、新案例。",
          en: "Fixed time, fixed sources, fixed output. Track three things: new models, new tools, new cases.",
        },
        [
          { zh: "信息摄入要有上限，否则会被噪音淹没。", en: "Cap your intake or drown in noise." },
          { zh: "每周只记录三条真正影响你的变化。", en: "Record only three changes that actually affect you." },
          { zh: "看到新工具，先用 30 分钟做一个小实验。", en: "Give each new tool a 30-minute experiment." },
        ],
        {
          zh: "建立你的每周更新清单：三个来源、30 分钟、三条记录。",
          en: "Create a weekly update ritual: three sources, 30 minutes, three notes.",
        },
        "15 min",
        SRC.way,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s5-2",
        { zh: "论文精选：读什么、怎么读", en: "Paper picks: what and how to read" },
        {
          zh: "不必读全部论文。跟着精选清单，每周一篇，重点看问题、方法和局限。",
          en: "You don't need every paper. Follow a curated list, one per week, focusing on problem, method and limits.",
        },
        [
          { zh: "优先读有开源代码和复现实验的论文。", en: "Prefer papers with code and reproductions." },
          { zh: "先读摘要和结论，再决定是否精读。", en: "Read abstract and conclusion before deep reading." },
          { zh: "用自己的话写三行摘要，才算读完。", en: "Write a three-line summary in your own words." },
        ],
        {
          zh: "从精选清单挑一篇论文，写三行摘要和一个可验证的问题。",
          en: "Pick one paper from a curated list; write a three-line summary and one testable question.",
        },
        "30 min",
        SRC.wayPapers,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s5-3",
        { zh: "新工具实测：30 分钟上手一个", en: "Tool test: 30 minutes on a new tool" },
        {
          zh: "用固定模板测评新工具：解决什么问题、上手成本、输出质量、价格、是否值得留下。",
          en: "Use a fixed template: problem solved, onboarding cost, output quality, price and whether it stays.",
        },
        [
          { zh: "只测与你当前任务相关的工具。", en: "Only test tools relevant to your current work." },
          { zh: "用同一个真实任务对比新旧工具。", en: "Compare old and new on the same real task." },
          { zh: "不值得留下的工具，果断删除。", en: "Delete tools that don't earn a place." },
        ],
        {
          zh: "选一个新工具，用你的真实任务测试 30 分钟并写结论。",
          en: "Test one new tool for 30 minutes on a real task and write a verdict.",
        },
        "30 min",
        SRC.way,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s5-4",
        { zh: "案例拆解：别人怎么用 AI 提效", en: "Case studies: how others use AI" },
        {
          zh: "看案例不要只看结果，要拆解流程、工具、成本和你能否复用。",
          en: "Don't just look at outcomes. Break down process, tools, cost and reusability.",
        },
        [
          { zh: "先看输入和约束，再看产出。", en: "Look at inputs and constraints before output." },
          { zh: "记录对方踩过的坑，比成功经验更有用。", en: "Record their pitfalls; they are more useful than wins." },
          { zh: "只复用与你场景最接近的一步。", en: "Reuse only the step closest to your scenario." },
        ],
        {
          zh: "拆解一个 AI 案例，写出你可以直接复用的一个步骤。",
          en: "Break down one AI case and write one step you can reuse immediately.",
        },
        "25 min",
        SRC.way,
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s5-5",
        { zh: "个人知识库：把学到的留下来", en: "Personal knowledge base: keep what you learn" },
        {
          zh: "用统一格式记录：问题、结论、来源、可复用 Prompt。三个月后，它会成为你的第二大脑。",
          en: "Record in one format: question, conclusion, source, reusable prompt. In three months it becomes a second brain.",
        },
        [
          { zh: "一条笔记只解决一个问题。", en: "One note, one problem." },
          { zh: "必须带来源和日期，方便回溯。", en: "Always include source and date." },
          { zh: "每周整理一次，删掉不再有用的内容。", en: "Prune weekly; delete what no longer helps." },
        ],
        {
          zh: "建立你的笔记模板，并写下本周学到的三条。",
          en: "Create your note template and write three lessons from this week.",
        },
        "20 min",
        SRC.xb,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s5-6",
        { zh: "30 天计划：从今天开始", en: "A 30-day plan: start today" },
        {
          zh: "把整套课压缩成 30 天：每天 20 分钟，先完成一个阶段，再进入下一个。",
          en: "Compress the whole curriculum into 30 days: 20 minutes a day, finish one stage before the next.",
        },
        [
          { zh: "先定一个 30 天能交付的小目标。", en: "Set one small deliverable for 30 days." },
          { zh: "每天固定时间学习，哪怕只有 20 分钟。", en: "Study at a fixed time, even just 20 minutes." },
          { zh: "每周末复盘一次，调整下一周。", en: "Review every weekend and adjust the next week." },
        ],
        {
          zh: "写下你的 30 天目标、每天学习时间和周末复盘时间。",
          en: "Write your 30-day goal, daily study time and weekly review time.",
        },
        "15 min",
        SRC.wayStart,
        { zh: "创造", en: "Create" },
      ),
    ],
  },
  {
    id: "s6",
    num: { zh: "阶段 07", en: "Stage 07" },
    title: { zh: "资源库：把工具用进真实场景", en: "Resource library: tools in real scenarios" },
    desc: {
      zh: "从两份知识库的工具与场景页面里补出 12 节实操课：工具地图、搜索、本地模型、图像、视频、声音、办公、知识管理与 30 天计划。",
      en: "Twelve practical lessons distilled from the two knowledge bases: tool maps, search, local models, image, video, voice, office work, knowledge management and a 30-day plan.",
    },
    outcome: {
      zh: "能按任务选工具，独立完成一个图像/视频/办公小作品，并知道它的边界。",
      en: "Choose tools by task, ship a small image, video or office deliverable, and know its limits.",
    },
    color: "#3F7A62",
    lessons: [
      seed(
        "s6-1",
        { zh: "AI 工具全景：先建一张自己的工具地图", en: "AI tool landscape: build your own map" },
        {
          zh: "按任务而不是产品分类，八类各留 1-2 个主力，写清输入、输出与交付对象。",
          en: "Classify by task rather than product, keep one or two tools per category, and define inputs, outputs and handoff.",
        },
        [
          { zh: "分类维度是任务：对话、搜索、写作、图像、视频、声音、办公、编程。", en: "Organize by task: chat, search, writing, image, video, voice, office, coding." },
          { zh: "每类只留主力工具，避免收藏夹式学习。", en: "Keep one main tool per category; avoid收藏夹-style learning." },
          { zh: "写不出“用在哪”，说明这一类暂时不需要。", en: "If you cannot name a use, you do not need that category yet." },
        ],
        {
          zh: "建一张八类工具表，每类填一个主力工具和一句使用场景。",
          en: "Build an eight-category table with one main tool and one use case each.",
        },
        "10 min",
        SRC.xbTools,
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s6-2",
        { zh: "ChatGPT 高阶：自定义指令、项目与文件", en: "Advanced ChatGPT: instructions, projects and files" },
        {
          zh: "让模型记住你的偏好、带着资料工作，并用结构化输出减少来回修改。",
          en: "Make the model remember preferences, work from your files, and return structured output.",
        },
        [
          { zh: "自定义指令写清身份、目标、输出偏好和禁忌。", en: "Custom instructions should define role, goal, output preferences and taboos." },
          { zh: "把常用资料放进项目，避免每次重传。", en: "Put recurring materials into a project instead of re-uploading." },
          { zh: "需要事实时先联网/给原文，再要求“只基于材料回答”。", en: "For facts, enable search or provide sources, then constrain answers to them." },
        ],
        {
          zh: "写一份 150 字的自定义指令，并用它完成一次真实任务。",
          en: "Write a 150-character custom instruction and use it for one real task.",
        },
        "12 min",
        SRC.xbGpt,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s6-3",
        { zh: "AI 搜索与研究：从“搜到”到“查证”", en: "AI search: from finding to verifying" },
        {
          zh: "让 AI 拆问题、给来源、做交叉验证，并生成待核实清单，而不是直接相信答案。",
          en: "Have AI decompose questions, cite sources, cross-check, and produce a verification list.",
        },
        [
          { zh: "先拆子问题，再检索；不要一句大问题丢进去。", en: "Decompose before searching; do not dump one huge question." },
          { zh: "每个关键结论要求来源，没有来源标为推测。", en: "Require sources for key claims; mark unsourced ones as speculation." },
          { zh: "至少点开 2-3 个原文，防止断章取义。", en: "Open at least 2-3 originals to prevent misreading." },
        ],
        {
          zh: "用 AI 调研一个你关心的主题，输出“结论 + 来源 + 待核实清单”。",
          en: "Research a topic with AI and output conclusions, sources and a verification list.",
        },
        "12 min",
        SRC.kimi,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s6-4",
        { zh: "本地模型与隐私：什么时候值得自己跑", en: "Local models and privacy: when to self-host" },
        {
          zh: "用三个问题判断：数据能否出本机、任务难度、机器能否扛住。",
          en: "Decide with three questions: can data leave the machine, task difficulty, and hardware capacity.",
        },
        [
          { zh: "敏感数据优先本地；复杂推理仍可上云。", en: "Sensitive data favors local; complex reasoning may still need cloud." },
          { zh: "16GB 内存起步，32GB 更稳；显存决定模型大小。", en: "Start at 16GB RAM, 32GB is safer; VRAM limits model size." },
          { zh: "本地模型知识截止早、工具弱，不适合做事实核查。", en: "Local models have older knowledge and weak tools; avoid fact-checking with them." },
        ],
        {
          zh: "用 Ollama 跑一个 7B 模型，和云端模型对比 10 条任务。",
          en: "Run a 7B model in Ollama and compare ten tasks against a cloud model.",
        },
        "15 min",
        SRC.ollama,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s6-5",
        { zh: "图像生成：从提示词到可交付海报", en: "Image generation: from prompt to deliverable poster" },
        {
          zh: "先定规格和层级，再写结构化提示词；文字交给设计工具排版。",
          en: "Define specs and hierarchy first, write structured prompts, and set type in a design tool.",
        },
        [
          { zh: "规格先行：用途、比例、分辨率、必须出现的文字。", en: "Specs first: use, ratio, resolution, required text." },
          { zh: "提示词写主体、场景、构图、光线、风格、色彩、负面词。", en: "Prompt subject, scene, composition, light, style, color and negatives." },
          { zh: "多数模型不擅长长文字，先生成无字底图。", en: "Most models struggle with long text; generate a text-free base first." },
        ],
        {
          zh: "做一张活动海报：三版小样、一版精修，缩到手机尺寸检查可读性。",
          en: "Make an event poster: three drafts and one refined version, checked at phone size.",
        },
        "15 min",
        SRC.xbImage,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s6-6",
        { zh: "图像编辑：局部重绘、扩图与一致性", en: "Image editing: inpainting, outpainting and consistency" },
        {
          zh: "掌握三种编辑动作，用小步、单变量、可回退的方式修改图片。",
          en: "Learn three editing moves and change images incrementally, one variable at a time.",
        },
        [
          { zh: "局部重绘只框选要改的区域，描述新内容与光线材质。", en: "Inpaint only the target area and describe new content plus light and material." },
          { zh: "扩图每次 10-20%，确认边缘后再继续。", en: "Outpaint 10-20% at a time and check seams before continuing." },
          { zh: "角色一致性靠参考图 + 固定描述 + 种子。", en: "Character consistency comes from reference images, fixed descriptions and seeds." },
        ],
        {
          zh: "找一张自己的照片，做一次去背景和一次扩图，比较前后差异。",
          en: "Take one photo, remove its background and outpaint it, then compare.",
        },
        "12 min",
        SRC.xbImage,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s6-7",
        { zh: "AI 视频：脚本、分镜、首尾帧与配音", en: "AI video: script, storyboard, keyframes and voice" },
        {
          zh: "先把 30-60 秒脚本拆成 3-5 秒的分镜，再生成首尾帧，最后做配音字幕。",
          en: "Split a 30-60 second script into 3-5 second shots, generate keyframes, then add voice and captions.",
        },
        [
          { zh: "视频是分镜驱动，不是一句话驱动。", en: "Video is storyboard-driven, not one-prompt-driven." },
          { zh: "每个镜头写清景别与运镜，控制在 5 秒内。", en: "Define shot size and camera move; keep each shot under five seconds." },
          { zh: "AI 视频通常无声音，配音字幕后期单独做。", en: "AI video is usually silent; add voice and captions in post." },
        ],
        {
          zh: "写一个 30 秒脚本，拆成 6 个分镜，生成其中 2 个镜头。",
          en: "Write a 30-second script, split it into six shots and generate two of them.",
        },
        "20 min",
        SRC.xbImage,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s6-8",
        { zh: "声音与数字人：克隆、配音与合规边界", en: "Voice and avatars: cloning, dubbing and compliance" },
        {
          zh: "只克隆有授权的声音和肖像，保留 AI 标识，不模仿真实人物做背书。",
          en: "Clone only authorized voices and likenesses, keep AI labels, and never impersonate real people for endorsement.",
        },
        [
          { zh: "授权优先：本人书面同意，商用另算。", en: "Authorization first: written consent, with separate commercial terms." },
          { zh: "对外内容保留“AI 生成”标识。", en: "Keep an AI-generated label on published content." },
          { zh: "长口播分段生成，避免音色和口型漂移。", en: "Generate long talking-head videos in segments to avoid drift." },
        ],
        {
          zh: "写一段 100 字口播，标注断句和重音，生成后试听并调整一次。",
          en: "Write a 100-character voiceover, mark pauses and stress, generate and revise once.",
        },
        "12 min",
        SRC.elevenlabs,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s6-9",
        { zh: "AI 办公：文档、表格、PPT 三条工作流", en: "AI at work: documents, sheets and slides" },
        {
          zh: "AI 做草稿和结构化，人做判断和最终口径；数字、引用、日期必须回原表核对。",
          en: "AI drafts and structures; humans judge and own the final numbers. Verify figures and citations against source.",
        },
        [
          { zh: "文档：大纲 → 人工改结构 → 逐节扩写 → 结论先行重排。", en: "Docs: outline, human restructure, section drafting, conclusion-first rewrite." },
          { zh: "表格：写清字段和口径，要求解释公式并抽样验算。", en: "Sheets: define fields and definitions, require formula explanations and spot checks." },
          { zh: "PPT：先定每页一句话结论，再让 AI 写结构和讲稿。", en: "Slides: decide one conclusion per page before generating structure and notes." },
        ],
        {
          zh: "用 AI 把一份旧文档改成“结论先行”的一页纸，并核对所有数字。",
          en: "Turn an old document into a conclusion-first one-pager and verify every number.",
        },
        "15 min",
        SRC.feishu,
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s6-10",
        { zh: "思维导图与知识管理：把碎片变成结构", en: "Mind maps and knowledge management: structure the fragments" },
        {
          zh: "只记可复用的观点/方法/反例，每周把同主题笔记收拢成一张导图。",
          en: "Save only reusable ideas, methods and counterexamples; weekly merge related notes into one map.",
        },
        [
          { zh: "每条笔记写：它说什么、为什么存、用在哪。", en: "Each note: what it says, why saved, where to use it." },
          { zh: "让 AI 聚类和找冲突，但不允许新增事实。", en: "Let AI cluster and find conflicts, but forbid new facts." },
          { zh: "输出倒逼输入：每张导图配 300 字总结。", en: "Output drives input: pair each map with a 300-character summary." },
        ],
        {
          zh: "把本周 10 条收藏收拢成一张导图，并写 300 字总结。",
          en: "Merge ten saved items into one map and write a 300-character summary.",
        },
        "20 min",
        SRC.xbMap,
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s6-11",
        { zh: "用 AI 学任何东西：费曼法 + 追问 + 自测", en: "Learn anything with AI: Feynman, probing, self-testing" },
        {
          zh: "让 AI 当学生、陪练和考官；闭卷自测检验是否真的学会。",
          en: "Use AI as student, sparring partner and examiner; closed-book tests reveal real learning.",
        },
        [
          { zh: "费曼法：你用三句话解释，AI 只负责追问为什么。", en: "Feynman: explain in three sentences while AI only asks why." },
          { zh: "反例训练比看正例更能暴露漏洞。", en: "Counterexamples expose gaps better than examples." },
          { zh: "自测要包含概念、应用、迁移三类题。", en: "Self-tests need concept, application and transfer questions." },
        ],
        {
          zh: "选一个刚学的概念，做一次三句话解释 + 5 题闭卷自测。",
          en: "Pick a concept you just learned: explain in three sentences and take a five-question closed-book test.",
        },
        "15 min",
        SRC.way,
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s6-12",
        { zh: "30 天学习计划：从工具到作品", en: "A 30-day plan: from tools to a deliverable" },
        {
          zh: "一周建地图、一周做项目、一周补原理、一周复盘发布；验收标准是作品、记录和外部反馈。",
          en: "One week to map tools, one to build, one to fill theory gaps, one to review and publish. The proof is a deliverable, a write-up and external feedback.",
        },
        [
          { zh: "目标不是学完，而是做出一个可验证的小作品。", en: "The goal is a verifiable deliverable, not finishing a syllabus." },
          { zh: "只学项目里卡住你的概念，学完立刻改一版。", en: "Learn only the concepts blocking your project, then revise immediately." },
          { zh: "发布并收集 3 条反馈，才算闭环。", en: "Publish and collect three pieces of feedback to close the loop." },
        ],
        {
          zh: "写下 30 天目标、每周交付物，以及第 4 周要发布到哪里。",
          en: "Write your 30-day goal, weekly deliverables and where you will publish in week four.",
        },
        "15 min",
        SRC.xb,
        { zh: "创造", en: "Create" },
      ),
    ],
  },
  {
    id: "s7",
    num: { zh: "阶段 08", en: "Stage 08" },
    title: { zh: "知识库精选：把一手资料变成可执行方法", en: "From the knowledge base: turn primary sources into methods" },
    desc: {
      zh: "从小北学AI与 WaytoAGI 2026 年 11–12 月的子页面中，筛出 Agent、编程、写作、视频与学习方法的最新一手教程，重写为 12 节可执行精读。",
      en: "Twelve executable lessons distilled from the latest Xiaobei AI and WaytoAGI subpages on agents, coding, writing, video and learning methods.",
    },
    outcome: {
      zh: "能独立读懂一份 Agent / 视频 / 写作一手教程，并复现一个最小流程。",
      en: "Read a primary agent, video or writing tutorial independently and reproduce a minimal workflow.",
    },
    color: "#5B6C8F",
    lessons: [
      seed(
        "s7-1",
        { zh: "60 天成为公司里的 AI 担当", en: "Become the AI person at work in 60 days" },
        {
          zh: "不靠工具清单，而靠一个可见的流程改进：自己用熟、修一个团队流程、让它脱手、展示并教给别人。",
          en: "Not a tool list but a visible process improvement: get fluent, fix one team workflow, make it run without you, then teach it.",
        },
        [
          { zh: "AI 担当不是懂所有工具的人，而是把 AI 变成团队可见产出的人。", en: "The AI person is not a tool expert but someone who turns AI into visible team output." },
          { zh: "60 天四阶段：自己用熟 → 修一个团队流程 → 让它脱手 → 展示与教学。", en: "Four phases: personal fluency, one team workflow, hand-off, then show and teach." },
          { zh: "先问公司政策、公开做、只选一个主工具，避免收集工具和偷偷用。", en: "Check policy, work in the open and pick one main tool; avoid tool collecting and shadow use." },
        ],
        {
          zh: "写下你岗位最耗时的一个流程，以及 60 天四个阶段各一个可交付成果。",
          en: "Write down your most time-consuming workflow and one deliverable for each of the four phases.",
        },
        "15 min",
        {
          name: { zh: "WaytoAGI · 60 天 AI 担当", en: "WaytoAGI · AI person in 60 days" },
          url: "https://waytoagi.feishu.cn/wiki/P5vnwXDQ7in2ApkNlh1cT5J4nje",
        },
        { zh: "应用", en: "Apply" },
      ),
      seed(
        "s7-2",
        { zh: "Agent 学习路线：会用 → 会搭 → 读懂 Harness", en: "Agent path: use it, build it, read the harness" },
        {
          zh: "把 Anthropic 的官方资料排成三层：先让 Agent 稳定干活，再理解怎么拼起来，最后看懂 Harness 如何管理上下文与验证。",
          en: "Sequence Anthropic's material into three layers: use agents reliably, understand how they are assembled, then read how a harness manages context and verification.",
        },
        [
          { zh: "三层递进：会用、会搭、读懂 Harness，每一层都要有一个动手产物。", en: "Three layers, each with a hands-on artifact." },
          { zh: "学方法别抄产品；具体功能会过时，任务描述、工具与验证可迁移。", en: "Learn methods, not products; task framing, tools and verification transfer." },
          { zh: "每读一层做一个动作：项目说明、最小 Skill、长任务进度文件。", en: "One action per layer: project brief, minimal skill, progress file for a long task." },
        ],
        {
          zh: "选一个重复任务，写一份项目说明，交给 Agent 连续跑三次并记录失败点。",
          en: "Pick a recurring task, write a project brief, run it three times and log failure points.",
        },
        "16 min",
        {
          name: { zh: "WaytoAGI · Agent 新手路线", en: "WaytoAGI · Agent starter path" },
          url: "https://waytoagi.feishu.cn/wiki/MLQDwCfHRiYfLck9QpBcPn0anPg",
        },
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s7-3",
        { zh: "多智能体编排器：四个真正的工程问题", en: "Multi-agent orchestrators: four real engineering problems" },
        {
          zh: "编排工具不是更聪明的 Agent，而是解决跨 Harness 协作。难点在能力注入、通信、状态容错与上下文交接。",
          en: "An orchestrator is not a smarter agent; it solves cross-harness collaboration: capability injection, messaging, state, context hand-off.",
        },
        [
          { zh: "先区分 Agent Harness 与编排工具：前者管单框架，后者包住多个隔离框架。", en: "Separate agent harnesses from orchestration tools: one framework versus many isolated ones." },
          { zh: "四个问题：能力注入、Agent 间通信、状态与容错、上下文交接。", en: "Four problems: capability injection, messaging, state and recovery, context hand-off." },
          { zh: "MCP 注册工具与 CLI + Skill 读手册，是两种能力注入路线。", en: "MCP tool registration and CLI plus skill manuals are two injection routes." },
        ],
        {
          zh: "画一张两个 Agent 协作的流程图，标出每一步的输入、输出、失败处理和人工确认点。",
          en: "Draw a two-agent workflow with inputs, outputs, failure handling and human checkpoints.",
        },
        "14 min",
        {
          name: { zh: "WaytoAGI · 多智能体编排器", en: "WaytoAGI · Multi-agent orchestrator" },
          url: "https://waytoagi.feishu.cn/wiki/Msu1wKdWBikazRkgldPcK6FhnQf",
        },
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s7-4",
        { zh: "常驻 Agent：五个外围原语", en: "Always-on agents: five primitives" },
        {
          zh: "常驻不是一直运行，而是事件唤醒、短 run、状态外置。用 inbox、timers、memory、permissions、outbox 五个原语搭起来。",
          en: "Always-on is not constant running; it is event wake-ups, short runs and external state, built from five primitives.",
        },
        [
          { zh: "常驻 Agent = 不变的 Agent loop + 五个外围原语。", en: "Always-on agent = unchanged loop plus five outer primitives." },
          { zh: "大部分时间休眠；事件唤醒后跑一个短 run，把状态写回外部存储。", en: "Mostly asleep; wake on an event, run briefly, persist state externally." },
          { zh: "最难是权限和发送量：先安静，再逐步赢得用户注意力。", en: "Permissions and send volume are hardest: start quiet, earn attention gradually." },
        ],
        {
          zh: "设计一个“每天检查一次、需要时通知我”的小 Agent，写出五个原语分别放在哪里。",
          en: "Design a daily-check agent that notifies only when needed, and place each of the five primitives.",
        },
        "15 min",
        {
          name: { zh: "WaytoAGI · 常驻 Agent 架构", en: "WaytoAGI · Always-on agent architecture" },
          url: "https://waytoagi.feishu.cn/wiki/PrzJwGk0DifDIjk7TCocmyvsnsg",
        },
        { zh: "分析", en: "Analyze" },
      ),
      seed(
        "s7-5",
        { zh: "Computer Use 与 Browser Use：AI 怎么操作电脑", en: "Computer Use and Browser Use: how AI operates a computer" },
        {
          zh: "有 API 用 API；没有 API 才用图形界面。Browser Use 管网页更稳，Computer Use 管整个桌面但风险更高。",
          en: "Use APIs when available; fall back to GUIs. Browser Use is steadier for web pages; Computer Use covers the desktop but carries more risk.",
        },
        [
          { zh: "Computer Use 操作整个桌面，Browser Use 是其子集，只操作网页。", en: "Computer Use controls the desktop; Browser Use is a web-only subset." },
          { zh: "浏览器有 DOM 和调试协议，比桌面更稳；登录态、验证码、不可信网页是主要风险。", en: "Browsers offer DOM and debugging protocols; sessions, CAPTCHAs and untrusted pages are the risks." },
          { zh: "登录、支付、删除等高风险动作必须保留人工节点。", en: "Login, payment and deletion need human checkpoints." },
        ],
        {
          zh: "列出一个你常做的无 API 网页任务，标出哪些步骤可以自动、哪些必须人工确认。",
          en: "List a recurring web task without an API and mark which steps can be automated or need approval.",
        },
        "13 min",
        {
          name: { zh: "WaytoAGI · Computer Use", en: "WaytoAGI · Computer Use" },
          url: "https://waytoagi.feishu.cn/wiki/XY1vwDQbciGC3Nkjb0dcFawznSe",
        },
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s7-6",
        { zh: "企业 Agent 做减法：薄 Harness 与四把锁", en: "Enterprise agents: thin harnesses and four locks" },
        {
          zh: "模型变强后，厚提示词和多余子智能体会从扶手变成绊脚石。保留任务、验收与预算/权限/合规/验收四把锁。",
          en: "As models get stronger, thick prompts and extra sub-agents become obstacles. Keep the task, acceptance and four locks.",
        },
        [
          { zh: "厚 Harness 适合弱模型；强模型更需要薄外壳。", en: "Thick harnesses suit weak models; strong models need thin shells." },
          { zh: "上下文当内存不当仓库；格式用模型读得懂的代码和网页。", en: "Treat context as memory, not storage; use formats models read well." },
          { zh: "先建评测集再删功能；钱、权限、合规继续留人把关。", en: "Build evals before deleting; keep humans on money, permissions and compliance." },
        ],
        {
          zh: "找一段你写得很厚的提示词，删掉“教模型一步步做”的部分，只留目标、边界和验收，再跑一次评测。",
          en: "Take a thick prompt, remove step-by-step instructions, keep goal, boundaries and acceptance, then rerun evals.",
        },
        "15 min",
        {
          name: { zh: "WaytoAGI · 企业 Agent 做减法", en: "WaytoAGI · Simplifying enterprise agents" },
          url: "https://waytoagi.feishu.cn/wiki/KOdEwjz3iiHpOKkaWHHc7LApnGe",
        },
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s7-7",
        { zh: "AI 编程下半场：评审、测试与验收", en: "AI coding's second half: review, testing, acceptance" },
        {
          zh: "写代码越来越便宜，真正贵的是评审、测试和验收。用机器做第一轮审查，用自家历史仓库当考卷。",
          en: "Writing code is cheap; review, testing and acceptance are expensive. Use machine-first review and your own history as the exam.",
        },
        [
          { zh: "瓶颈已经从写代码搬到评审、测试、验收。", en: "The bottleneck moved from writing to review, testing and acceptance." },
          { zh: "机器做第一轮审查，自家历史 bug 当评测集，变异测试守测试质量。", en: "Machine-first review, historical bugs as evals, mutation testing for test quality." },
          { zh: "评测未跑通前，不要升级更贵模型或放开多智能体并发。", en: "Do not upgrade models or scale concurrency before evals pass." },
        ],
        {
          zh: "收集 20 个历史 bug，建一个回归集；让 AI 修一个，机器先审，你再抽检。",
          en: "Collect 20 historical bugs as a regression set; have AI fix one, machine-review, then spot-check.",
        },
        "16 min",
        {
          name: { zh: "WaytoAGI · AI 编程下半场", en: "WaytoAGI · AI coding's second half" },
          url: "https://waytoagi.feishu.cn/wiki/I2N7wnS2fipGttkqr5TcllplnTe",
        },
        { zh: "评价", en: "Evaluate" },
      ),
      seed(
        "s7-8",
        { zh: "AI 写作 7 步：人机分工与本地优先", en: "Seven-step AI writing: division of labor, local first" },
        {
          zh: "人负责创意、判断与真实材料，AI 负责素材、整理与批量执行。用一份本地 Markdown 驱动多平台发布。",
          en: "Humans own ideas, judgment and real material; AI handles sourcing, organizing and batch execution. One local Markdown source drives every platform.",
        },
        [
          { zh: "选题与创意不交给 AI；真实经历是文章不可替代的部分。", en: "Do not outsource topic and ideas; lived experience cannot be replaced." },
          { zh: "七步：选题 → 素材 → 行文 → 真实材料 → 配图 → 去 AI 味 → 多平台发布。", en: "Seven steps from topic to sourcing, drafting, real material, images, de-AI-ing and publishing." },
          { zh: "本地单一源文件，多平台只做适配，不做多份维护。", en: "One local source file; platforms only adapt it." },
        ],
        {
          zh: "按七步写一篇 800 字短文，至少补充一个只有你知道的真实细节。",
          en: "Write an 800-word piece through the seven steps, adding at least one detail only you know.",
        },
        "16 min",
        {
          name: { zh: "WaytoAGI · AI 写作指南", en: "WaytoAGI · AI writing guide" },
          url: "https://waytoagi.feishu.cn/wiki/YTrrwuxYIiet4PkxH8tcc1ZXn9c",
        },
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s7-9",
        { zh: "AI 视频流水线：六个工具串起来", en: "An AI video pipeline: six tools in a line" },
        {
          zh: "画面、视频、声音、后期分别交给最擅长的工具，再用 Claude Code 做路由与调度。风格统一和声音重做是关键。",
          en: "Give image, video, sound and post-production to the best tools, then route them with Claude Code. Style consistency and rebuilt sound matter most.",
        },
        [
          { zh: "工具链：MJ 出图、Seedance 生成视频、Suno 配乐、豆包音效、Bandit 拆音轨、ffmpeg 后期。", en: "MJ, Seedance, Suno, Doubao audio, Bandit and ffmpeg each own one step." },
          { zh: "风格统一靠 MJ 风格码与情绪板；视频自带声音经常要拆开重做。", en: "Style codes and moodboards keep visuals consistent; built-in audio often needs rebuilding." },
          { zh: "机位、运镜、焦点、光线可以直接写进提示词。", en: "Camera position, movement, focus and lighting can go straight into prompts." },
        ],
        {
          zh: "写一张 5 个镜头的镜头表，每个镜头标明景别、机位、光线和时长。",
          en: "Write a five-shot list with framing, camera position, lighting and duration for each.",
        },
        "18 min",
        {
          name: { zh: "WaytoAGI · AI 视频制作实践", en: "WaytoAGI · AI video production" },
          url: "https://waytoagi.feishu.cn/wiki/SSJnwNCrEiwzTAklDQgceFgJnyh",
        },
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s7-10",
        { zh: "Google 视频五条路径：先选对，再开拍", en: "Five Google video paths: choose first, then shoot" },
        {
          zh: "Neon 不出视频，真正出视频的是 Omni Flash 1.2 与 Veo 3.1 Lite。按“真实感/代码动画”和“是否碰代码”选路径。",
          en: "Neon does not generate video; Omni Flash 1.2 and Veo 3.1 Lite do. Choose by realism versus code animation and whether you touch code.",
        },
        [
          { zh: "Gemini 4 Neon 主要输出文字和代码，不出视频。", en: "Gemini 4 Neon outputs text and code, not video." },
          { zh: "五条路径：Gemini App、Flow、Neon 代码动画、Antigravity、Colab。", en: "Five paths: Gemini App, Flow, Neon code animation, Antigravity and Colab." },
          { zh: "按是否碰代码、要真实感还是代码动画来选，不要按名字选。", en: "Choose by code and output type, not by product name." },
        ],
        {
          zh: "用一个 15 秒片头需求，分别写出 App 路径与 Neon 代码动画路径的做法和成本。",
          en: "For a 15-second intro, outline the App path and the Neon code-animation path with costs.",
        },
        "14 min",
        {
          name: { zh: "WaytoAGI · Google 视频生成", en: "WaytoAGI · Google video generation" },
          url: "https://waytoagi.feishu.cn/wiki/Xp84wFOV2iYoO6kkK6tcsBYdnef",
        },
        { zh: "理解", en: "Understand" },
      ),
      seed(
        "s7-11",
        { zh: "NotebookLM 长文蒸馏：把资料炼成写作 Skill", en: "NotebookLM distillation: turn sources into a writing skill" },
        {
          zh: "用 NotebookLM 建作者资产库，通过 MCP 接入 Agent，再把内容风格、封面与配图风格蒸馏成可复用的写作 Skill。",
          en: "Build an author corpus in NotebookLM, connect it through MCP, and distill content, cover and illustration style into a reusable writing skill.",
        },
        [
          { zh: "双弹匣：NotebookLM 管资料，Gemini 4 管多模态理解与写作。", en: "Two magazines: NotebookLM for sources, Gemini 4 for multimodal understanding and writing." },
          { zh: "官方 MCP 只返回来源元数据，正文、封面与配图要靠多模态 Agent 回抓。", en: "The official MCP returns source metadata only; a multimodal agent must fetch body, cover and images." },
          { zh: "蒸馏的是结构、语气与论证方式，不是复制原文句子。", en: "Distill structure, tone and argument, not sentences." },
        ],
        {
          zh: "选一位你喜欢的作者，收集 10 篇文章，写出 5 条可复用的风格规则，而不是摘抄句子。",
          en: "Pick an author, collect ten pieces, and write five reusable style rules instead of copying sentences.",
        },
        "16 min",
        {
          name: { zh: "WaytoAGI · NotebookLM 蒸馏", en: "WaytoAGI · NotebookLM distillation" },
          url: "https://waytoagi.feishu.cn/wiki/ZRmVwMDuMirHgOkgWqbcini2n1e",
        },
        { zh: "创造", en: "Create" },
      ),
      seed(
        "s7-12",
        { zh: "快速学习陌生领域：六步降维理解法", en: "Learn a strange field: a six-step reduction" },
        {
          zh: "不要一上来啃长文。先用科普动画立轮廓，再用互动网页和流程图摸机制，最后用大白话与联想记忆固定。",
          en: "Do not start with long papers. Use explainer animation for the outline, interactive pages and diagrams for mechanism, plain language and associations for retention.",
        },
        [
          { zh: "理解度 25% 靠科普动画，50% 靠互动网页，75% 靠可动流程图，100% 靠纯文字人话。", en: "Animation gets you to 25%, interaction to 50%, diagrams to 75%, plain text to 100%." },
          { zh: "用记忆宫殿和任务分组，把对话、文件、疑问归到同一主题。", en: "Use memory palaces and task groups to keep conversations, files and questions together." },
          { zh: "最后做一次跨目录联想串讲，把新知识绑到旧知识上。", en: "Finish with a cross-folder associative recap tying new knowledge to old." },
        ],
        {
          zh: "选一个你一直没懂的概念，按六步各做一个产物，最后用 100 字讲给外行听。",
          en: "Pick a concept you never understood, make one artifact per step, and explain it in 100 words to a layperson.",
        },
        "15 min",
        {
          name: { zh: "WaytoAGI · 快速学习陌生领域", en: "WaytoAGI · Learning a new field" },
          url: "https://waytoagi.feishu.cn/wiki/YPmKw5is6iyGgjkR0fzcWcPYnIb",
        },
        { zh: "应用", en: "Apply" },
      ),
    ],
  },
];

const groupOf = (id: string) =>
  id === "s0" || id === "s1" ? "foundation" : id === "s2" || id === "s3" ? "apply" : "build";

export const courseSource = {
  title: { zh: "AI 学习精华课", en: "AI Learning Essentials" } as LText,
  sources: [
    {
      name: { zh: "小北学AI知识库", en: "Xiaobei AI Knowledge Base" } as LText,
      url: SRC.xb.url,
    },
    {
      name: { zh: "通往 AGI 之路（WaytoAGI）", en: "WaytoAGI" } as LText,
      url: SRC.way.url,
    },
  ],
};

export const courseParts: CoursePart[] = [
  ...stages.map((s) => {
    const topicId = `${s.id}-core`;
    const lessons: CourseLesson[] = s.lessons.map((l) => ({
      ...l,
      partId: s.id,
      topicId,
    }));
    return {
      id: s.id,
      num: s.num,
      title: s.title,
      desc: s.desc,
      color: s.color,
      group: groupOf(s.id),
      track: "core" as const,
      outcome: s.outcome,
      topics: [
        {
          id: topicId,
          title: { zh: "核心课", en: "Core lessons" },
          desc: s.desc,
          lessons,
        },
      ],
      lessonCount: lessons.length,
      topicCount: 1,
    };
  }),
  {
    id: "curated",
    num: { zh: "精选 09", en: "Curated 09" },
    title: {
      zh: "精选聚合：全网只留最值得读的",
      en: "Curated: only the best from across the web",
    },
    desc: {
      zh: "从知乎、X（推特）与一线工程博客中筛出 14 篇，逐篇核对后重写为站内精读。只收一手作者、可复用、能验证的内容。",
      en: "Fourteen pieces selected from Zhihu, X and first-party engineering blogs, verified and rewritten as in-platform deep reads. Primary sources only.",
    },
    color: "#B08968",
    group: "special",
    track: "special" as const,
    outcome: {
      zh: "用一张外部优质内容地图，补上原理、工程与判断力。",
      en: "Use a map of external high-quality writing to strengthen principles, engineering and judgment.",
    },
    topics: curatedTopics.map((tp) => {
      const lessons: CourseLesson[] = curatedItems
        .filter((i) => i.topicId === tp.id)
        .map((i) => ({
          id: i.id,
          file: i.sourceUrl,
          title: i.title,
          navTitle: i.title,
          desc: i.summary,
          tag: i.tags[0],
          keyPoints: i.takeaways,
          practice: i.practice,
          duration: `${i.readMinutes} min`,
          sourceName: { zh: i.platform, en: i.platform },
          partId: "curated",
          topicId: tp.id,
          author: i.author,
          platform: i.platform,
          platformLabel: platformText(i.platform),
          publishedAt: i.publishedAt,
          why: i.why,
          sourceUrl: i.sourceUrl,
          tags: i.tags,
        }));
      return {
        id: tp.id,
        title: tp.title,
        desc: tp.desc,
        lessons,
      };
    }),
    lessonCount: curatedItems.length,
    topicCount: curatedTopics.length,
  },
];

export const allLessons: CourseLesson[] = courseParts.flatMap((p) => p.topics.flatMap((t) => t.lessons));
export const lessonMap = new Map(allLessons.map((l) => [l.id, l]));
export const partMap = new Map(courseParts.map((p) => [p.id, p]));

export function findLesson(id: string) {
  return lessonMap.get(id) ?? null;
}

export function lessonUrl(file: string) {
  return file;
}

export function neighborsOf(id: string) {
  const i = allLessons.findIndex((l) => l.id === id);
  return { prev: i > 0 ? allLessons[i - 1] : null, next: i >= 0 && i < allLessons.length - 1 ? allLessons[i + 1] : null };
}

function termHit(text: string, term: string) {
  if (/^[a-z0-9][a-z0-9+#.-]*$/.test(term)) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`\\b${escaped}\\b`, "i").test(text);
  }
  return text.includes(term);
}

function termIndex(text: string, term: string) {
  if (/^[a-z0-9][a-z0-9+#.-]*$/.test(term)) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const m = new RegExp(`\\b${escaped}\\b`, "i").exec(text);
    return m ? m.index : -1;
  }
  return text.indexOf(term);
}

export function searchCourse(q: string, lang: "zh" | "en") {
  const kw = q.trim().toLowerCase();
  if (!kw) return [];
  const stop = new Set([
    "是什么", "什么", "怎么", "如何", "为什么", "哪", "哪里", "开始", "我", "该", "应该",
    "可以", "一个", "的", "了", "吗", "呢", "请", "问", "解释", "介绍",
    "从", "学", "写出", "写出好", "好",
    "what", "is", "how", "to", "the", "a", "an", "do", "i", "should", "start",
  ]);
  const normalized = kw
    .replace(/([\u4e00-\u9fa5])([a-z0-9])/g, "$1 $2")
    .replace(/([a-z0-9])([\u4e00-\u9fa5])/g, "$1 $2");
  const terms = normalized
    .split(/[\s，。？！、,.?!:：;；()（）"“”'‘’]+/)
    .map((t) => t.trim())
    .filter((t) => t && !stop.has(t));

  return allLessons.filter((l) => {
    const hay = [
      l.title[lang],
      l.title.zh,
      l.title.en,
      l.desc[lang],
      l.desc.zh,
      l.desc.en,
      l.tag[lang],
      l.author ?? "",
      l.platform ?? "",
      l.platformLabel?.zh ?? "",
      l.platformLabel?.en ?? "",
      l.publishedAt ?? "",
      ...(l.tags ?? []).flatMap((k) => [k.zh, k.en]),
      ...(l.keyPoints ?? []).flatMap((k) => [k.zh, k.en]),
      lessonPlainText(l.id),
    ]
      .join(" ")
      .toLowerCase();
    if (termHit(hay, kw)) return true;
    if (!terms.length) return false;
    return terms.every((t) => termHit(hay, t));
  });
}

export function rankCourse(q: string, lang: "zh" | "en"): { lesson: CourseLesson; snippet: string }[] {
  const kw = q.trim().toLowerCase();
  if (!kw) return [];
  const stop = new Set([
    "是什么", "什么", "怎么", "如何", "为什么", "哪", "哪里", "开始", "我", "该", "应该",
    "可以", "一个", "的", "了", "吗", "呢", "请", "问", "解释", "介绍",
    "从", "学", "写出", "写出好", "好",
    "what", "is", "how", "to", "the", "a", "an", "do", "i", "should", "start",
  ]);
  const normalized = kw
    .replace(/([\u4e00-\u9fa5])([a-z0-9])/g, "$1 $2")
    .replace(/([a-z0-9])([\u4e00-\u9fa5])/g, "$1 $2");
  const terms = normalized
    .split(/[\s，。？！、,.?!:：;；()（）"“”'‘’]+/)
    .map((t) => t.trim())
    .filter((t) => t && !stop.has(t));
  if (!terms.length) return [];

  return allLessons
    .map((lesson) => {
      const title = `${lesson.title.zh} ${lesson.title.en}`.toLowerCase();
      const points = (lesson.keyPoints ?? []).map((k) => `${k.zh} ${k.en}`).join(" ").toLowerCase();
      const desc = `${lesson.desc.zh} ${lesson.desc.en}`.toLowerCase();
      const body = lessonPlainText(lesson.id).toLowerCase();
      let score = 0;
      let snippet = lesson.desc.zh;
      for (const t of terms) {
        if (termHit(title, t)) score += 12;
        if (termHit(points, t)) score += 6;
        if (termHit(desc, t)) score += 3;
        if (termHit(body, t)) score += 1;
        if (!termHit(snippet.toLowerCase(), t)) {
          const hit = (lesson.keyPoints ?? []).find((k) => termHit(k.zh.toLowerCase(), t));
          if (hit) snippet = hit.zh;
          else if (termHit(body, t)) {
            const idx = termIndex(body, t);
            snippet = lessonPlainText(lesson.id).slice(Math.max(0, idx - 30), idx + 80);
          }
        }
      }
      return { lesson, score, snippet };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

export const courseStats = {
  lessons: allLessons.length,
  parts: courseParts.length,
  topics: courseParts.reduce((a, p) => a + p.topicCount, 0),
};
