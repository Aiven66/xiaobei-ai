import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const startLessons: Lesson[] = [
  {
    slug: "what-is-llm",
    stage: "start",
    title: { zh: "大模型到底是什么？", en: "What exactly is a large language model?" },
    summary: {
      zh: "用三个词讲清大模型：参数、训练、推理。理解它其实是在做「下一个词预测」，你就不会再把它当成搜索引擎。",
      en: "Three words explain large models: parameters, training, inference. Once you see it as next-token prediction, you stop treating it like a search engine.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["基础概念", "心智模型"],
    video: { label: { zh: "B站延伸：李沐讲大模型", en: "Bilibili: Li Mu on LLMs" }, url: bili("李沐 大模型 原理") },
    takeaways: [
      { zh: "大模型本质是一个概率性的「下一个 Token 预测器」，不是数据库。", en: "A large model is a probabilistic next-token predictor, not a database." },
      { zh: "它的知识来自训练语料被压缩进参数，而不是实时联网检索。", en: "Its knowledge is compressed from training data into parameters, not fetched live." },
      { zh: "回答流畅和回答正确是两件事，必须分开判断。", en: "Fluent and correct are two different things. Judge them separately." },
    ],
    sections: [
      {
        h: { zh: "它不是在查资料，而是在接话", en: "It is not looking things up, it is continuing the conversation" },
        p: {
          zh: "当你问「中国的首都是哪里」，模型并不是去某个数据库里查询，而是根据前文，计算出「北京」这两个字最可能接在后面。它读过海量文本，因此这个概率分布非常准，看起来就像它「知道」。理解这一点，你就明白为什么它偶尔会编造：概率高不等于事实真。",
          en: "When you ask for China's capital, the model does not query a database. It estimates that \"Beijing\" is the most likely continuation. Having read massive text, its distribution is accurate enough to look like knowledge. That is also why it can invent: high probability is not the same as truth.",
        },
      },
      {
        h: { zh: "参数是经验的压缩包", en: "Parameters are compressed experience" },
        p: {
          zh: "千亿参数可以理解为模型在训练中形成的「经验权重」。训练就是反复看文本、猜下一个词、猜错就微调参数。训练完成后参数固定，这个固定下来的模型才被你调用，这个过程叫推理。所以模型本身不会在使用中「记住」你，除非产品额外做了记忆功能。",
          en: "Hundreds of billions of parameters are learned weights, the model's compressed experience. Training repeatedly predicts the next token and adjusts weights when wrong. After training the weights are fixed; using them is inference. The model does not learn from your chat unless the product adds memory on top.",
        },
      },
      {
        h: { zh: "为什么它看起来什么都懂", en: "Why it seems to know everything" },
        p: {
          zh: "因为训练语料覆盖了百科、论文、代码、论坛和书籍。它见过足够多的表达方式，所以能模仿专家口吻。但「见过」和「验证过」不同：越是冷门、越新、越需要精确计算的问题，越容易露馅。把它当成一个博览群书但偶尔自信过头的实习生，是最合适的心态。",
          en: "Training data spans encyclopedias, papers, code, forums and books, so it can imitate expert tone. But having seen something is not verification. The more niche, recent or calculation-heavy the question, the more likely it fails. Treat it as a well-read intern who is occasionally overconfident.",
        },
      },
    ],
  },
  {
    slug: "why-learn-ai-now",
    stage: "start",
    title: { zh: "为什么现在值得学 AI", en: "Why learning AI now is worth it" },
    summary: {
      zh: "AI 不是一门新学科，而是一层通用生产力。它会重排很多岗位的工作方式，先掌握的人拿到的是时间与机会的双重红利。",
      en: "AI is not just a new subject, it is a general productivity layer. It reshapes how jobs work, and early adopters gain both time and opportunity.",
    },
    minutes: 8,
    level: "beginner",
    type: "article",
    tags: ["趋势", "职业"],
    takeaways: [
      { zh: "AI 提升的是「执行速度」，判断力和审美反而更值钱。", en: "AI accelerates execution, which makes judgment and taste more valuable." },
      { zh: "先用起来，再学原理，比反过来更容易坚持。", en: "Start using it, then learn principles. That order is easier to sustain." },
      { zh: "把 AI 接进真实工作流，才算真的学会。", en: "You have only learned it when AI is wired into a real workflow." },
    ],
    sections: [
      {
        h: { zh: "它替代的是动作，不是岗位", en: "It replaces actions, not jobs" },
        p: {
          zh: "写初稿、做表格、查资料、写样板代码，这些动作正在被快速自动化。但决定写什么、判断结果对不对、为结果负责，仍然是人。所以真正的分水岭不是「会不会用 AI」，而是「有没有能力定义问题、验收结果」。",
          en: "Drafting, spreadsheets, research and boilerplate code are being automated fast. Deciding what to write, judging correctness and owning outcomes remain human. The divide is not whether you use AI, but whether you can define problems and verify results.",
        },
      },
      {
        h: { zh: "三类人收益最大", en: "Three groups benefit most" },
        p: {
          zh: "第一类是内容与知识工作者：写作、设计、运营、教育，AI 能把产出速度提高数倍。第二类是开发者：AI 编程让一个人具备小团队的执行力。第三类是创业者与个体户：获客、交付、客服都能被压缩成本。你不需要成为算法专家，但要成为自己领域里最会用 AI 的人。",
          en: "Content and knowledge workers gain multiples in output speed. Developers gain small-team leverage through AI coding. Founders and solo operators cut cost across acquisition, delivery and support. You do not need to be an algorithm expert, just the best AI user in your field.",
        },
      },
      {
        h: { zh: "学习成本已经很低", en: "The cost of learning has collapsed" },
        p: {
          zh: "过去学 AI 要补数学、搭环境、跑实验；现在你可以直接从真实任务开始：让 AI 帮你改一份简历、做一个落地页、整理一份行业报告。遇到卡点再补原理，学习会变成解决问题的一部分，而不是额外的负担。",
          en: "Learning AI used to require math, environments and experiments. Now you can start from real tasks: rewrite a resume, build a landing page, summarize an industry. Learn principles when you hit a wall, so study becomes part of solving, not extra burden.",
        },
      },
    ],
  },
  {
    slug: "capability-boundaries",
    stage: "start",
    title: { zh: "能力边界：它会一本正经地胡说", en: "Boundaries: it can be confidently wrong" },
    summary: {
      zh: "幻觉不是 bug，而是概率生成的必然副作用。知道它在哪些场景最不可靠，才能放心把任务交给它。",
      en: "Hallucination is not a bug but a necessary side effect of probabilistic generation. Knowing where it is least reliable is how you delegate safely.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["幻觉", "风险"],
    takeaways: [
      { zh: "越具体的事实、数字、引用，越需要核实。", en: "The more specific the fact, number or citation, the more verification is needed." },
      { zh: "它不知道你的私有上下文，除非你提供。", en: "It does not know your private context unless you provide it." },
      { zh: "精确计算和实时信息，交给工具而不是模型。", en: "Give exact computation and real-time data to tools, not the model." },
    ],
    sections: [
      {
        h: { zh: "幻觉的典型场景", en: "Where hallucination shows up" },
        p: {
          zh: "让它列参考文献、报一个具体日期、说出某个小公司的融资额、解释一段它没见过的内部代码，都是高风险动作。它会把格式编得很像真的：作者、年份、页码一应俱全。判断标准很简单——这个信息如果错了，会不会造成实际损失？会，就必须核实。",
          en: "Asking for references, exact dates, obscure funding numbers or internal code it has never seen is high risk. It fabricates convincing formats: authors, years, page numbers. Ask yourself: if this were wrong, would it cause real damage? If yes, verify.",
        },
      },
      {
        h: { zh: "它不掌握你的上下文", en: "It lacks your context" },
        p: {
          zh: "模型不知道你公司的流程、你项目的约束、你客户的偏好。你不说，它只能按「一般情况」回答，而一般情况往往不适用。高质量使用的核心动作，是把必要的背景一次性讲清楚：目标、受众、约束、已有材料、验收标准。",
          en: "The model does not know your company process, project constraints or customer preferences. Without them it answers for the average case, which often does not apply. The core move is to supply context once: goal, audience, constraints, materials and acceptance criteria.",
        },
      },
      {
        h: { zh: "把不确定的任务拆出去", en: "Offload deterministic tasks" },
        p: {
          zh: "算术、日期差、数据统计、抓取最新网页，这些都不该让语言模型硬算。正确做法是让它调用计算器、代码执行或搜索工具，再让它解释结果。能力边界不是限制，而是分工依据。",
          en: "Arithmetic, date math, statistics and fresh web data should not be forced through a language model. Have it call a calculator, code execution or search, then explain the result. Boundaries are not limits, they are a basis for division of labor.",
        },
      },
    ],
  },
  {
    slug: "choose-your-route",
    stage: "start",
    title: { zh: "选一条适合你的学习路线", en: "Choose the route that fits you" },
    summary: {
      zh: "会用、专业、创造是三条不同的路。先定目标，再决定投入深度，避免在不需要的地方消耗热情。",
      en: "Usage, expertise and creation are three different paths. Set the goal first, then decide depth, so you do not burn motivation where it is not needed.",
    },
    minutes: 7,
    level: "beginner",
    type: "article",
    tags: ["学习方法", "路线"],
    takeaways: [
      { zh: "只想提升效率：走「会用」路线，重在场景与工具。", en: "For efficiency only: take the usage route, focused on scenarios and tools." },
      { zh: "想靠 AI 吃饭：走「专业」路线，补原理与工程。", en: "To make a living with AI: take the expertise route with principles and engineering." },
      { zh: "想做产品与内容：走「创造」路线，以作品驱动学习。", en: "To build products and content: take the creation route, driven by shipping." },
    ],
    sections: [
      {
        h: { zh: "路线一：会用（1–2 周）", en: "Route one: usage (1–2 weeks)" },
        p: {
          zh: "目标是让 AI 进入你的日常工作。重点学提示词框架、常用工具、文档与表格场景，配合每天一个真实任务。不需要理解 Transformer，也不需要写代码。学完的标准是：你每天至少有三个动作已经交给 AI。",
          en: "Goal: bring AI into daily work. Focus on prompt frameworks, common tools, documents and spreadsheets, with one real task per day. No Transformers or coding needed. The bar: at least three daily actions handed to AI.",
        },
      },
      {
        h: { zh: "路线二：专业（1–3 个月）", en: "Route two: expertise (1–3 months)" },
        p: {
          zh: "目标是具备 AI 应用开发或算法能力。需要理解 Token、上下文、RAG、Agent、评测，并动手做一个完整项目。建议边学边做：先做一个 RAG 问答，再做一个带工具调用的 Agent，最后补评测与成本优化。",
          en: "Goal: AI application development or algorithm skills. Learn tokens, context, RAG, agents and evaluation, then build a complete project. Learn by shipping: a RAG Q&A first, then an agent with tool calls, then evaluation and cost optimization.",
        },
      },
      {
        h: { zh: "路线三：创造（长期）", en: "Route three: creation (long term)" },
        p: {
          zh: "目标是用 AI 做出可交付的产品、内容或服务。重点不在技术深度，而在选题、审美、交付与分发。建议每两周产出一个可展示的作品，用作品反推需要补的知识。这条路线最容易产生正反馈，也最需要自律。",
          en: "Goal: ship products, content or services with AI. The focus is topic selection, taste, delivery and distribution rather than technical depth. Ship something showable every two weeks and let the work reveal what to learn. This route produces the fastest feedback and demands the most discipline.",
        },
      },
    ],
  },
];
