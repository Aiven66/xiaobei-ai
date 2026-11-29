import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const createLessons: Lesson[] = [
  {
    slug: "content-pipeline",
    stage: "create",
    title: { zh: "用 AI 做内容：从选题到成片", en: "AI content pipeline: from topic to publish" },
    summary: {
      zh: "内容生产不是「让 AI 写一篇」，而是一条流水线：选题、资料、结构、草稿、视觉、分发。每一环都可以提效。",
      en: "Content is not one prompt but a pipeline: topic, research, structure, draft, visuals, distribution. Every stage can be accelerated.",
    },
    minutes: 12,
    level: "beginner",
    type: "article",
    tags: ["内容", "自媒体"],
    video: { label: { zh: "B站延伸：AI 内容工作流", en: "Bilibili: AI content workflows" }, url: bili("AI 自媒体 工作流 教程") },
    takeaways: [
      { zh: "选题决定上限，AI 只能帮你更快验证。", en: "Topic choice sets the ceiling; AI only speeds validation." },
      { zh: "把资料和观点先喂进去，再让它写。", en: "Feed sources and opinions before writing." },
      { zh: "最后一定要人工重写开头和结尾。", en: "Always rewrite the opening and ending yourself." },
    ],
    sections: [
      {
        h: { zh: "选题：找真实问题", en: "Topic: find real questions" },
        p: {
          zh: "让 AI 帮你从评论、社群、搜索联想里提取高频问题，而不是凭空生成标题。判断标准：有人正在为它发愁、现有答案不够好、你有独特经验。三个都满足，才值得做。",
          en: "Use AI to extract frequent questions from comments, communities and search suggestions instead of inventing titles. Criteria: people struggle with it, existing answers are weak, you have unique experience. All three, then proceed.",
        },
      },
      {
        h: { zh: "成稿：结构先行", en: "Drafting: structure first" },
        p: {
          zh: "先让它给出三个结构方案，你选一个并补上自己的案例与观点。AI 负责扩写、补过渡、改语气，你负责事实、判断和细节。成稿后做一次「删掉所有形容词」测试，如果还剩信息量，说明骨架是扎实的。",
          en: "Ask for three outlines, pick one, add your own cases and opinions. AI expands, adds transitions and adjusts tone; you own facts, judgment and detail. After drafting, delete every adjective. If information remains, the skeleton is solid.",
        },
      },
      {
        h: { zh: "视觉与分发", en: "Visuals and distribution" },
        p: {
          zh: "封面和标题决定点击，正文决定留存。用图像工具做三版封面 A/B 测试，用 AI 生成五条不同风格的开头，挑最不像 AI 的那条。分发时按平台改写：公众号重结构，小红书重钩子，B 站重标题与封面。",
          en: "Cover and title drive clicks; body drives retention. Make three cover variants for A/B testing. Generate five opening styles and pick the least AI-sounding. Adapt per platform: structure for WeChat, hooks for Xiaohongshu, titles and covers for Bilibili.",
        },
      },
    ],
  },
  {
    slug: "build-a-product",
    stage: "create",
    title: { zh: "用 AI 做一个产品：0 到 1", en: "Build a product with AI: zero to one" },
    summary: {
      zh: "一个人做出可用产品，已经是现实。关键不是技术，而是把范围缩小到一个具体问题。",
      en: "One person shipping a usable product is realistic. The key is scope, narrowing to one concrete problem.",
    },
    minutes: 13,
    level: "advanced",
    type: "article",
    tags: ["产品", "创业"],
    takeaways: [
      { zh: "先找十个真实用户，再写第一行代码。", en: "Find ten real users before the first line of code." },
      { zh: "第一版只做一个核心动作，其他都砍掉。", en: "V1 does one core action; cut the rest." },
      { zh: "上线不是终点，收集反馈才是开始。", en: "Launch is not the end; feedback is the beginning." },
    ],
    sections: [
      {
        h: { zh: "验证：先卖再做", en: "Validate before building" },
        p: {
          zh: "用一页说明和三条文案，去找目标用户聊。问过去怎么解决、花了多少钱和时间、哪里最烦。如果没人愿意留下联系方式或预付，说明问题不够痛。AI 可以帮你写访谈提纲、整理记录，但不能代替真实对话。",
          en: "Use a one-pager and three posts to talk to target users. Ask how they solved it, cost in money and time, biggest annoyance. If nobody shares contact or prepays, the pain is not sharp enough. AI drafts interview guides and summarizes, but cannot replace conversations.",
        },
      },
      {
        h: { zh: "开发：最小闭环", en: "Build the smallest loop" },
        p: {
          zh: "定义一个完整闭环：用户带着问题来，完成一个动作，拿到结果，愿意再来。登录、支付、管理后台都可以后置。用现成服务拼装：认证、数据库、部署、支付各有成熟方案。先把闭环跑通，再谈体验和扩展。",
          en: "Define a complete loop: user arrives with a problem, does one action, gets a result, returns. Login, payments and admin can wait. Assemble managed services for auth, database, deploy and payments. Close the loop before polishing or expanding.",
        },
      },
      {
        h: { zh: "上线：发布与迭代", en: "Launch and iterate" },
        p: {
          zh: "上线当天就把反馈入口放在最显眼的位置。前两周每天看用户卡在哪，优先修阻断问题。功能请求先记下来，不要立刻做。判断是否继续投入的标准：有没有人第二次使用，有没有人愿意付费。",
          en: "Put feedback front and center on launch day. For two weeks, watch where users get stuck and fix blockers first. Record feature requests, do not build immediately. Decide whether to continue by repeat usage and willingness to pay.",
        },
      },
    ],
  },
  {
    slug: "one-person-business",
    stage: "create",
    title: { zh: "一人公司的商业模式", en: "The one-person business model" },
    summary: {
      zh: "AI 把交付成本压到极低，一个人也能提供过去需要一个团队的服务。核心是找到可重复的收入结构。",
      en: "AI collapses delivery cost, letting one person offer what used to need a team. The core is a repeatable revenue structure.",
    },
    minutes: 11,
    level: "advanced",
    type: "article",
    tags: ["商业化", "个体"],
    takeaways: [
      { zh: "先卖服务，再产品化，是最稳的路径。", en: "Sell services first, productize later; the safest path." },
      { zh: "收入要可重复，而不是一次性项目。", en: "Revenue should repeat, not be one-off projects." },
      { zh: "把交付流程标准化，才能规模化。", en: "Standardize delivery to scale." },
    ],
    sections: [
      {
        h: { zh: "三种收入结构", en: "Three revenue structures" },
        list: [
          { zh: "服务：帮企业做 AI 落地、内容代运营、自动化搭建。", en: "Services: AI implementation, content operations, automation builds." },
          { zh: "产品：模板、工具、课程、订阅制内容。", en: "Products: templates, tools, courses, subscriptions." },
          { zh: "混合：用服务理解需求，用产品承接长尾。", en: "Hybrid: services learn demand, products serve the long tail." },
        ],
      },
      {
        h: { zh: "定价与交付", en: "Pricing and delivery" },
        p: {
          zh: "不要按小时计价，按结果和价值计价。把交付拆成标准步骤：诊断、方案、执行、验收，每一步都有明确产出物。AI 负责重复部分，你负责判断与客户沟通。交付越标准，毛利越高，也越容易复制。",
          en: "Price by outcome and value, not hours. Split delivery into diagnosis, plan, execution, acceptance, each with a deliverable. AI handles repetition, you handle judgment and client communication. Standard delivery means higher margin and easier replication.",
        },
      },
      {
        h: { zh: "获客：内容即销售", en: "Acquisition: content as sales" },
        p: {
          zh: "持续公开你的工作过程，比投广告更有效。写你如何解决一个具体问题、用了什么工具、结果如何。真正买单的人，往往是被你展示的判断力说服的，而不是被话术说服的。",
          en: "Publishing your process beats ads. Write how you solved a specific problem, what tools you used, what happened. Buyers are persuaded by demonstrated judgment, not scripts.",
        },
      },
    ],
  },
  {
    slug: "portfolio",
    stage: "create",
    title: { zh: "作品集：用结果证明你会", en: "Portfolio: prove it with results" },
    summary: {
      zh: "在 AI 时代，「会用」很容易被声称，作品是唯一的硬证据。三个作品，胜过一份漂亮的简历。",
      en: "In the AI era, claiming skills is cheap; work is the only hard evidence. Three projects beat a polished resume.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["职业", "作品"],
    takeaways: [
      { zh: "作品要展示问题、过程与结果，而不只是成品。", en: "Show problem, process and result, not just the artifact." },
      { zh: "三个作品覆盖不同能力：效率、创造、系统。", en: "Three projects covering efficiency, creation and systems." },
      { zh: "把过程写出来，比成品更有说服力。", en: "Documenting process is more persuasive than the artifact." },
    ],
    sections: [
      {
        h: { zh: "选哪三个作品", en: "Which three projects" },
        p: {
          zh: "一个效率类：你用 AI 把某项工作提速数倍，有前后对比数据。一个创造类：你从零做出内容或产品，有真实用户反馈。一个系统类：你搭建了可复用的流程或工具，别人能照着用。三个作品讲三种能力，避免同质化。",
          en: "One efficiency project with before-and-after metrics. One creation project with real user feedback. One system project others can reuse. Three projects demonstrate three capabilities and avoid repetition.",
        },
      },
      {
        h: { zh: "怎么写过程", en: "How to document process" },
        p: {
          zh: "按「问题—约束—尝试—失败—调整—结果」写。失败的部分最能体现判断力，不要藏。附上关键截图、数据、链接。控制在两页内，让人三分钟能看懂你解决了什么。",
          en: "Write problem, constraints, attempts, failures, adjustments, results. Failures best show judgment; do not hide them. Include key screenshots, data and links. Keep it under two pages so readers grasp the value in three minutes.",
        },
      },
      {
        h: { zh: "持续更新", en: "Keep updating" },
        p: {
          zh: "每完成一个项目就更新一次，而不是找工作前才整理。把作品集当成公开的学习日志，既能记录成长，也能吸引同频的人。很多机会来自别人看到你持续在做一件事。",
          en: "Update after every project, not before a job hunt. Treat the portfolio as a public learning log; it records growth and attracts like-minded people. Many opportunities come from others seeing you consistently ship.",
        },
      },
    ],
  },
  {
    slug: "keep-learning",
    stage: "create",
    title: { zh: "持续学习：建立自己的信息源", en: "Keep learning: build your own sources" },
    summary: {
      zh: "AI 领域每周都在变。与其追每一条新闻，不如建立一套稳定的信息过滤系统。",
      en: "AI changes weekly. Rather than chasing every headline, build a stable information filter.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["学习方法", "信息源"],
    takeaways: [
      { zh: "少而准的信息源，胜过每天刷十个小时。", en: "Few accurate sources beat ten hours of scrolling." },
      { zh: "分层：一手论文/官方文档、深度解读、社区讨论。", en: "Layer sources: primary docs, deep analysis, community." },
      { zh: "每周输出一次，检验是否真的学会。", en: "Publish weekly to test real understanding." },
    ],
    sections: [
      {
        h: { zh: "三层信息源", en: "Three layers" },
        p: {
          zh: "第一层是一手信息：官方文档、模型卡、论文、发布会。第二层是深度解读：靠谱的博主与工程博客。第三层是社区讨论：真实使用体验与踩坑。只看第三层容易焦虑，只看第一层容易脱离实际，三层结合才稳。",
          en: "Layer one: official docs, model cards, papers, launches. Layer two: reliable analysis and engineering blogs. Layer three: community experience and pitfalls. Only layer three breeds anxiety; only layer one loses touch. Combine them.",
        },
      },
      {
        h: { zh: "建立过滤规则", en: "Set filter rules" },
        p: {
          zh: "给自己三条规则：只关注与当前项目相关的更新；重要变化必须找到一手来源；每周固定时间清理收藏夹。信息不是越多越好，能转化为行动的才值得占用注意力。",
          en: "Three rules: follow updates relevant to current projects, require a primary source for important changes, clean saved items weekly. More information is not better; only what becomes action deserves attention.",
        },
      },
      {
        h: { zh: "用输出倒逼输入", en: "Let output drive input" },
        p: {
          zh: "每周写一篇短笔记：这周学到的一个概念、一个反例、一个可执行的动作。写不出来，说明没真的懂。长期坚持，你会拥有别人没有的判断力，而这正是 AI 时代最稀缺的能力。",
          en: "Write a short note weekly: one concept learned, one counterexample, one action. If you cannot write it, you did not understand it. Over time you build judgment others lack, the scarcest skill in the AI era.",
        },
      },
    ],
  },
];
