import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const toolLessons: Lesson[] = [
  {
    slug: "ai-tool-map",
    stage: "tools",
    title: { zh: "2026 年值得用的 AI 工具地图", en: "The 2026 AI tool map" },
    summary: {
      zh: "工具更新很快，但分类很稳定：对话、搜索、写作、设计、音视频、编程、自动化。按类别选一两个主力即可。",
      en: "Tools change fast, categories do not: chat, search, writing, design, media, coding, automation. Pick one or two per category.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["工具", "效率"],
    video: { label: { zh: "B站延伸：AI 工具实测", en: "Bilibili: AI tool reviews" }, url: bili("AI工具 实测 效率") },
    takeaways: [
      { zh: "每个类别只保留一个主力工具，减少切换成本。", en: "Keep one primary tool per category to reduce switching." },
      { zh: "先解决高频痛点，再考虑尝鲜。", en: "Solve high-frequency pain first, then experiment." },
      { zh: "工具组合的价值大于单个最强工具。", en: "A stack beats a single strongest tool." },
    ],
    sections: [
      {
        h: { zh: "七类工具", en: "Seven categories" },
        list: [
          { zh: "对话与推理：日常主力，选一个响应稳定、支持长文本的。", en: "Chat and reasoning: your daily driver, stable with long context." },
          { zh: "搜索与研究：能给出处、能读网页的深度搜索工具。", en: "Search and research: citations and page reading." },
          { zh: "写作与文档：中文润色、结构化改写、会议纪要。", en: "Writing and docs: Chinese polish, restructuring, meeting notes." },
          { zh: "设计与图像：配图、海报、产品图、批量改图。", en: "Design and images: visuals, posters, product shots, batch edits." },
          { zh: "音视频：配音、字幕、剪辑、数字人。", en: "Audio and video: voiceover, subtitles, editing, avatars." },
          { zh: "编程：代码补全、Agent 编程、调试。", en: "Coding: completion, agents, debugging." },
          { zh: "自动化：把多个工具串成工作流。", en: "Automation: chaining tools into workflows." },
        ],
      },
      {
        h: { zh: "如何避免工具焦虑", en: "Avoiding tool anxiety" },
        p: {
          zh: "新工具每周都有，但你的时间有限。判断标准只有三个：是否解决你真实的高频问题、是否能接进现有流程、学习成本是否低于收益。三个都满足再上手，否则先收藏，等有具体需求再试。",
          en: "New tools appear weekly, your time does not. Three tests: does it solve a real high-frequency problem, fit your existing flow, and cost less to learn than it returns. All three yes, then adopt; otherwise bookmark and wait for a concrete need.",
        },
      },
      {
        h: { zh: "一个够用的起点组合", en: "A workable starter stack" },
        p: {
          zh: "一个对话模型做日常思考与写作，一个深度搜索做资料，一个图像工具做配图，一个编程 Agent 做实现，一个自动化平台把重复动作串起来。先跑通一条完整链路，比如「选题—检索—成稿—配图—发布」，再逐步替换其中弱的环节。",
          en: "One chat model for thinking and writing, one deep search for research, one image tool for visuals, one coding agent for implementation, one automation platform for repetition. Get one full chain working, such as topic, research, draft, visuals, publish, then upgrade weak links.",
        },
      },
    ],
  },
  {
    slug: "office-ai",
    stage: "tools",
    title: { zh: "AI 办公三件套：文档、表格、PPT", en: "Office AI: docs, sheets, slides" },
    summary: {
      zh: "办公场景是 AI 最容易产生即时回报的地方。掌握三个动作，每天能省下一到两小时。",
      en: "Office work is where AI pays back fastest. Three moves save one to two hours a day.",
    },
    minutes: 11,
    level: "beginner",
    type: "article",
    tags: ["办公", "效率"],
    takeaways: [
      { zh: "文档：先给结构和素材，再让它写。", en: "Docs: give structure and material before writing." },
      { zh: "表格：让它生成公式和清洗步骤，而不是直接给结论。", en: "Sheets: ask for formulas and cleaning steps, not conclusions." },
      { zh: "PPT：先定叙事线，再生成页面，最后人工调版式。", en: "Slides: outline the story, generate pages, then hand-tune layout." },
    ],
    sections: [
      {
        h: { zh: "文档：从骨架到血肉", en: "Docs: skeleton to flesh" },
        p: {
          zh: "不要一上来就让它「写一份方案」。先让它根据目标给出三个不同结构的目录，你选一个；再逐节提供事实和观点，让它扩写。这样产出可控，也不会出现大段空话。会议纪要则反过来：先贴原始记录，要求按「结论—待办—负责人—时间」提取。",
          en: "Do not ask for a proposal in one shot. Have it propose three outlines, pick one, then supply facts and opinions section by section. This keeps output controlled and avoids filler. For meeting notes, paste the raw transcript and extract decisions, actions, owners and dates.",
        },
      },
      {
        h: { zh: "表格：让 AI 当分析师", en: "Sheets: AI as analyst" },
        p: {
          zh: "把表头和几行样例贴进去，描述你想算什么，让它给出公式并解释每一步。复杂清洗可以要求它输出脚本，或分步骤列出操作。重要数字必须自己抽查，尤其是跨表引用和日期格式，模型很容易在这里出错。",
          en: "Paste headers and sample rows, describe the calculation and ask for a formula with step explanations. For complex cleaning, request a script or step-by-step operations. Spot-check important numbers, especially cross-sheet references and date formats where models often err.",
        },
      },
      {
        h: { zh: "PPT：叙事优先", en: "Slides: narrative first" },
        p: {
          zh: "PPT 的难点不是排版，而是讲故事。先让它输出「每页一句话结论 + 支撑证据」的提纲，确认逻辑后再生成页面。版式交给模板或设计工具，AI 负责内容和结构调整。最后一定要人工过一遍字号、留白和对齐，这是专业感的分水岭。",
          en: "The hard part of slides is the story. Ask for a one-sentence takeaway plus evidence per page, confirm the logic, then generate. Let templates or design tools handle layout while AI handles content and structure. Always hand-check font size, spacing and alignment; that separates professional from amateur.",
        },
      },
    ],
  },
  {
    slug: "vibe-coding",
    stage: "tools",
    title: { zh: "Vibe Coding 入门：不会写代码也能做软件", en: "Vibe coding: build software without writing code" },
    summary: {
      zh: "用自然语言描述需求，让 AI 写代码、跑起来、再修。关键不是代码能力，而是把需求说清楚、把结果验收好。",
      en: "Describe needs in natural language; AI writes, runs and fixes. The skill is clear requirements and good verification, not syntax.",
    },
    minutes: 12,
    level: "beginner",
    type: "article",
    tags: ["编程", "AI 开发"],
    video: { label: { zh: "B站延伸：AI 编程实战", en: "Bilibili: AI coding in practice" }, url: bili("AI编程 vibe coding 实战") },
    takeaways: [
      { zh: "先写清楚要什么，再让 AI 动手。", en: "Define what you want before AI starts." },
      { zh: "小步交付，每步都能运行、能验证。", en: "Ship in small, runnable, verifiable steps." },
      { zh: "让 AI 解释改动，避免自己失去掌控。", en: "Have AI explain changes so you stay in control." },
    ],
    sections: [
      {
        h: { zh: "四步流程", en: "A four-step loop" },
        p: {
          zh: "复述需求（让它用自己的话讲一遍）→ 给出最小可运行版本 → 运行并指出具体问题 → 在原有基础上修改。不要一次让它做十个功能，也不要接受「大概能跑」。每一步都要有明确的验收动作，比如打开页面看到一个按钮。",
          en: "Restate the requirement, build the smallest runnable version, run it and report specific issues, then modify. Do not request ten features at once or accept \"should work\". Each step needs a concrete check, such as seeing a button on the page.",
        },
      },
      {
        h: { zh: "把约束写进规则", en: "Write constraints into rules" },
        p: {
          zh: "告诉它技术栈、目录结构、命名习惯、不能引入的依赖、必须支持的浏览器。把这些写成一份项目规则文件，每次对话都让它遵守。没有约束，AI 会自由发挥，最后代码风格混乱、难以维护。",
          en: "Specify stack, folder structure, naming, forbidden dependencies and browser support. Put them in a project rules file and require compliance. Without constraints AI improvises, producing inconsistent, hard-to-maintain code.",
        },
      },
      {
        h: { zh: "验收比生成更重要", en: "Verification beats generation" },
        p: {
          zh: "AI 最容易在边界条件上出错：空数据、超长文本、网络失败、重复提交。让它为这些场景补状态与提示，并手动点一遍。上线前至少过三关：核心流程能走通、错误有提示、移动端不塌。做不到就继续修，不要急着发布。",
          en: "AI fails most at edge cases: empty data, long text, network errors, duplicate submits. Have it add states and messages, then click through manually. Before launch, pass three gates: core flow works, errors are surfaced, mobile layout holds. Otherwise keep fixing.",
        },
      },
    ],
  },
  {
    slug: "agent-tool-calling",
    stage: "tools",
    title: { zh: "Agent 与工具调用：让 AI 自己动手", en: "Agents and tool calls: let AI act" },
    summary: {
      zh: "聊天模型只会说，Agent 会做。工具调用让模型能搜索、读文件、执行代码，但也带来权限与可靠性问题。",
      en: "Chat models talk; agents act. Tool calls let models search, read files and run code, bringing both power and permission risks.",
    },
    minutes: 12,
    level: "advanced",
    type: "article",
    tags: ["Agent", "工具调用"],
    takeaways: [
      { zh: "工具描述的质量，直接决定调用准确率。", en: "Tool descriptions determine call accuracy." },
      { zh: "给 Agent 的权限要最小化，危险操作必须确认。", en: "Grant least privilege; require confirmation for risky actions." },
      { zh: "多步任务要设上限与超时，防止死循环。", en: "Cap steps and timeouts to prevent loops." },
    ],
    sections: [
      {
        h: { zh: "工具调用是怎么发生的", en: "How tool calls happen" },
        p: {
          zh: "你把可用工具的名称、用途、参数告诉模型。模型判断需要调用时，输出一个结构化请求，你的程序执行后把结果回传，模型再继续。它不会真的「操作电脑」，真正执行的是你的代码。理解这一点，权限设计才有依据。",
          en: "You describe tools, purposes and parameters. When needed, the model emits a structured call; your code executes it and returns the result. The model does not operate the computer itself, your code does. This is the basis for permission design.",
        },
      },
      {
        h: { zh: "写好工具描述", en: "Write good tool descriptions" },
        p: {
          zh: "描述要说明「什么时候用」「参数含义」「返回什么」「失败怎么办」。含糊的描述会导致该调用时不调用、不该调用时乱调用。参数尽量用枚举和必填约束，减少模型自由发挥。工具数量也不宜过多，按场景分组。",
          en: "Explain when to use, parameter meaning, return shape and failure behavior. Vague descriptions cause missed or wrong calls. Use enums and required fields to constrain. Avoid too many tools; group by scenario.",
        },
      },
      {
        h: { zh: "安全边界", en: "Safety boundaries" },
        list: [
          { zh: "删除、支付、发送消息等操作必须二次确认。", en: "Deletes, payments and sending messages need confirmation." },
          { zh: "文件与数据库权限按最小必要授予。", en: "Grant least-privilege file and database access." },
          { zh: "记录每次工具调用，便于审计与回滚。", en: "Log every tool call for audit and rollback." },
          { zh: "设置最大步数与超时，避免无限循环。", en: "Set max steps and timeouts to avoid infinite loops." },
        ],
      },
    ],
  },
  {
    slug: "second-brain",
    stage: "tools",
    title: { zh: "个人知识库与第二大脑", en: "A personal knowledge base as a second brain" },
    summary: {
      zh: "收藏不等于学会。用 AI 把碎片信息变成可检索、可复用的结构化知识，才叫第二大脑。",
      en: "Saving is not learning. Use AI to turn fragments into searchable, reusable structured knowledge.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["知识管理", "RAG"],
    takeaways: [
      { zh: "先定主题，再收集，避免无边界囤积。", en: "Set topics before collecting; avoid unbounded hoarding." },
      { zh: "每条笔记都要有自己的话总结。", en: "Summarize every note in your own words." },
      { zh: "让 AI 定期做主题串联，而不是只做检索。", en: "Have AI connect themes periodically, not just retrieve." },
    ],
    sections: [
      {
        h: { zh: "三层结构", en: "A three-layer structure" },
        p: {
          zh: "收件箱：随手保存，不整理。主题库：按项目或领域归档，一条笔记只属于一个主题。输出层：文章、方案、作品，把知识变成可验证的成果。大多数人卡在只建收件箱，从不输出。",
          en: "Inbox: capture without organizing. Topic library: one note, one topic. Output: articles, plans, work that verify knowledge. Most people build only an inbox and never output.",
        },
      },
      {
        h: { zh: "让 AI 参与整理", en: "Let AI help organize" },
        p: {
          zh: "每周把收件箱丢给 AI，要求它「按主题聚类、给每组写一句话摘要、标出互相矛盾的观点」。不要让它替你决定保留什么，决定权仍在你。整理的价值在于重新阅读和判断，而不是把文件挪个位置。",
          en: "Weekly, give the inbox to AI: cluster by topic, summarize each cluster in one sentence, flag contradictions. Do not let it decide what to keep. Organizing is valuable because you reread and judge, not because files moved.",
        },
      },
      {
        h: { zh: "从检索到创造", en: "From retrieval to creation" },
        p: {
          zh: "真正有用的提问是「我过去半年关于这个主题写过什么，有哪些观点变了」，而不是「帮我找一篇关于 X 的文章」。前者会逼你形成自己的判断。知识库的上限，取决于你提出问题的质量。",
          en: "Useful questions sound like \"what have I written on this topic in six months and what changed\", not \"find me an article about X\". The former forces your own judgment. A knowledge base is capped by the quality of your questions.",
        },
      },
    ],
  },
  {
    slug: "automation",
    stage: "tools",
    title: { zh: "把重复工作变成自动化", en: "Turn repetitive work into automation" },
    summary: {
      zh: "自动化不是炫技，而是把时间从搬运中解放出来。从一个每天都要做、每次五分钟的动作开始。",
      en: "Automation is not showing off; it frees time from manual transfer. Start with a five-minute task you do daily.",
    },
    minutes: 11,
    level: "advanced",
    type: "article",
    tags: ["自动化", "工作流"],
    takeaways: [
      { zh: "先找高频、规则明确、容错高的任务。", en: "Start with frequent, well-defined, fault-tolerant tasks." },
      { zh: "自动化前先把手动流程写成清单。", en: "Write the manual steps as a checklist before automating." },
      { zh: "必须有失败通知与人工兜底。", en: "Always include failure alerts and a manual fallback." },
    ],
    sections: [
      {
        h: { zh: "什么值得自动化", en: "What is worth automating" },
        p: {
          zh: "每周至少三次、步骤固定、结果容易检查的工作最适合：日报汇总、内容分发、数据同步、邮件分类。一次性任务、需要大量判断的任务、容错极低的任务，先别碰。用「频率 × 单次耗时 × 稳定性」粗略排序。",
          en: "Best candidates happen at least three times a week, have fixed steps and easy checks: daily summaries, content distribution, data sync, email triage. Skip one-off, judgment-heavy or low-tolerance tasks. Rank by frequency times duration times stability.",
        },
      },
      {
        h: { zh: "触发器与动作", en: "Triggers and actions" },
        p: {
          zh: "任何自动化都由「什么时候开始」和「做什么」组成。触发器可以是定时、新邮件、表单提交、文件变化；动作可以是调用 AI、写表、发通知、生成文档。先把一条最短链路跑通，再增加分支和异常处理。",
          en: "Every automation is a trigger plus actions. Triggers can be schedules, new email, form submissions or file changes. Actions can call AI, write sheets, notify or generate docs. Get the shortest chain working, then add branches and error handling.",
        },
      },
      {
        h: { zh: "可观测性", en: "Observability" },
        p: {
          zh: "自动化最危险的失败是「静默失败」：看起来在跑，其实没产出。每次执行都记录时间、输入、输出、耗时和错误，并设置异常通知。关键流程保留手动重跑入口，别让系统坏了却没人知道。",
          en: "The dangerous failure is silent: looks like it runs but produces nothing. Log time, input, output, duration and errors for every run, and alert on anomalies. Keep a manual rerun path for critical flows so breakage is visible.",
        },
      },
    ],
  },
];
