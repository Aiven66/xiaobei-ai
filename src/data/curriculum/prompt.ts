import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const promptLessons: Lesson[] = [
  {
    slug: "prompt-first-principles",
    stage: "prompt",
    title: { zh: "把 AI 当新同事：提示词的第一性原理", en: "Treat AI like a new colleague: first principles of prompting" },
    summary: {
      zh: "提示词不是咒语，而是一次完整的任务交接。把背景、目标、约束讲清楚，比堆砌「专业术语」有效得多。",
      en: "A prompt is a complete handoff, not a spell. Clear context, goals and constraints beat stacked buzzwords.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["Prompt", "沟通"],
    video: { label: { zh: "B站延伸：提示词入门", en: "Bilibili: prompting basics" }, url: bili("提示词工程 入门 教程") },
    takeaways: [
      { zh: "把模型当成刚入职、能力很强但不了解情况的同事。", en: "Treat the model as a capable new colleague who lacks context." },
      { zh: "一次只交代一个清晰任务，胜过一段模糊的长需求。", en: "One clear task beats a long vague request." },
      { zh: "把「什么叫做好」写进提示词，验收标准决定输出质量。", en: "Write the definition of good into the prompt; acceptance criteria drive quality." },
    ],
    sections: [
      {
        h: { zh: "为什么「你是一个专家」作用有限", en: "Why \"you are an expert\" helps little" },
        p: {
          zh: "角色设定能调整语气，但不会凭空增加知识。真正决定输出的是：你是否提供了足够的材料、是否说清了目标、是否限定了格式。与其写「你是顶级营销专家」，不如写「这是我们的产品资料和三位竞品文案，请为一群 25–35 岁的独立开发者写三条推文，每条不超过 120 字，语气克制，不要感叹号」。",
          en: "Role prompts adjust tone but do not add knowledge. Output is driven by materials, goal and format. Instead of \"you are a top marketer\", say: here are our product notes and three competitor posts; write three tweets for indie developers aged 25-35, under 120 characters, restrained tone, no exclamation marks.",
        },
      },
      {
        h: { zh: "任务交接的四要素", en: "Four elements of a handoff" },
        p: {
          zh: "背景（为什么做、给谁看）、目标（要达成什么）、约束（长度、语气、不能出现什么）、材料（原文、数据、示例）。四项齐全，模型就不会靠猜。你会发现，写提示词的过程本身就是在梳理需求，很多问题在写的时候就已经暴露。",
          en: "Context (why, for whom), goal (what to achieve), constraints (length, tone, what to avoid) and materials (source text, data, examples). With all four, the model does not guess. Writing the prompt also clarifies the requirement; many problems surface before generation.",
        },
      },
      {
        h: { zh: "从「生成」转向「协作」", en: "From generation to collaboration" },
        p: {
          zh: "最有效的用法不是一次要一个完美答案，而是把 AI 当成可以来回讨论的搭档：先让它复述理解，再让它给两个方案，你选一个方向，它再展开。多轮小步推进，比一次长提示更稳定，也更容易纠偏。",
          en: "The most effective use is not one perfect answer but a back-and-forth partner: ask it to restate, request two options, pick a direction, then expand. Small iterative steps are more stable and easier to correct than one giant prompt.",
        },
      },
    ],
  },
  {
    slug: "five-part-framework",
    stage: "prompt",
    title: { zh: "五段式提问框架", en: "The five-part prompting framework" },
    summary: {
      zh: "角色、背景、任务、格式、示例。五个槽位填满，普通人的提示词质量就能超过大多数人。",
      en: "Role, context, task, format, examples. Fill all five slots and your prompts outperform most people's.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["Prompt", "模板"],
    takeaways: [
      { zh: "模板不是束缚，而是防止遗漏的检查清单。", en: "A template is a checklist against omission, not a cage." },
      { zh: "格式要求越具体，返工次数越少。", en: "The more specific the format, the fewer revisions." },
      { zh: "示例是最强的隐性指令，一条好例子胜过三句形容词。", en: "Examples are the strongest implicit instruction." },
    ],
    sections: [
      {
        h: { zh: "五个槽位", en: "The five slots" },
        p: {
          zh: "角色：它要以什么身份回答。背景：这件事的来龙去脉。任务：具体要产出什么。格式：字数、结构、语气、是否用表格。示例：一段你认可的样本。日常使用不必写全，但漏掉哪一项，就在那一项上承担随机性。",
          en: "Role: whose perspective. Context: the situation. Task: the deliverable. Format: length, structure, tone, tables. Example: a sample you approve. You need not fill all daily, but every missing slot adds randomness.",
        },
      },
      {
        h: { zh: "把形容词换成可验收的描述", en: "Replace adjectives with verifiable descriptions" },
        p: {
          zh: "「写得好一点」是无效指令。换成「开头用一句反常识结论，中间给三个可执行步骤，结尾给一个具体行动号召，全文不超过 600 字，避免『赋能』『闭环』这类词」。可验收的标准让模型有明确优化方向，也让你能快速判断是否合格。",
          en: "\"Make it better\" is useless. Say: open with a counterintuitive claim, give three actionable steps, close with one concrete call to action, under 600 words, avoid buzzwords. Verifiable criteria give the model a direction and you a fast pass/fail check.",
        },
      },
      {
        h: { zh: "一个可复用的通用模板", en: "A reusable general template" },
        list: [
          {
            zh: "你是【角色】。背景：【谁】【在什么场景】【要解决什么问题】。",
            en: "You are [role]. Context: [who], [situation], [problem to solve].",
          },
          {
            zh: "任务：【具体产出】。必须包含：【要点 1/2/3】。",
            en: "Task: [deliverable]. Must include: [point 1/2/3].",
          },
          {
            zh: "格式：【长度/结构/语气】。参考示例：【粘贴一段你认可的样本】。",
            en: "Format: [length/structure/tone]. Reference: [paste a sample you approve].",
          },
        ],
      },
    ],
  },
  {
    slug: "ask-ai-to-clarify",
    stage: "prompt",
    title: { zh: "让 AI 先反问你三个问题", en: "Let AI ask you three questions first" },
    summary: {
      zh: "需求模糊时，最好的第一句不是「帮我写」，而是「在动手前，先问我三个关键问题」。",
      en: "When the request is vague, the best first line is not \"write this\" but \"ask me three key questions before you start.\"",
    },
    minutes: 8,
    level: "beginner",
    type: "article",
    tags: ["Prompt", "需求澄清"],
    takeaways: [
      { zh: "先澄清再执行，能显著减少无效返工。", en: "Clarify before executing to cut wasted revisions." },
      { zh: "让 AI 提问，也是在帮你发现自己没想清楚的地方。", en: "AI questions reveal what you have not thought through." },
      { zh: "把回答补齐后，再让它复述理解并确认。", en: "After answering, have it restate and confirm understanding." },
    ],
    sections: [
      {
        h: { zh: "为什么这一步重要", en: "Why this step matters" },
        p: {
          zh: "大多数人给 AI 的第一次指令都信息不足。模型只能按照最常见的情况补全，于是产出看起来合理但不对味。让它先提问，相当于把隐藏假设翻到桌面上。你回答完，它拿到的就是「你的情况」，而不是「一般情况」。",
          en: "Most first instructions lack information, so the model fills gaps with common defaults, producing plausible but off-target output. Letting it ask surfaces hidden assumptions; after you answer, it works with your situation rather than the average.",
        },
      },
      {
        h: { zh: "可直接复制的开场白", en: "A ready-to-copy opener" },
        p: {
          zh: "「我要完成【任务】，但我还没有想清楚细节。请先不要动手，问我三个最能影响结果的问题，每个问题给出选项。等我回答后，先用五句话复述你的理解，确认无误再开始。」这段开场白适用于写作、方案、设计、编程几乎所有场景。",
          en: "\"I need to [task] but have not nailed the details. Do not start yet. Ask me three questions that most affect the outcome, with options for each. After I answer, restate your understanding in five sentences and wait for confirmation.\" This works for writing, planning, design and coding.",
        },
      },
      {
        h: { zh: "确认理解，防止跑偏", en: "Confirm understanding to prevent drift" },
        p: {
          zh: "复述环节很关键。模型常常会把你说的 A 理解成 B，如果直接产出，你要花更多时间改。让它先用自己的话总结目标、受众、约束和交付物，你只需要回复「对」或纠正一处，成本极低。",
          en: "Restating is critical. Models often read A as B; catching it before generation saves revision time. Have it summarize goal, audience, constraints and deliverable in its own words. You reply yes or correct one point at minimal cost.",
        },
      },
    ],
  },
  {
    slug: "few-shot-examples",
    stage: "prompt",
    title: { zh: "用示例教会模型", en: "Teach the model with examples" },
    summary: {
      zh: "一条好示例，胜过十句形容词。少样本提示是把「你的标准」变成「模型可模仿的样本」。",
      en: "One good example beats ten adjectives. Few-shot prompting turns your standards into patterns the model can imitate.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["Prompt", "少样本"],
    takeaways: [
      { zh: "给 2–3 条高质量示例，效果通常优于长篇规则。", en: "Two or three strong examples usually beat long rule lists." },
      { zh: "示例要覆盖「好」和「不好」的边界。", en: "Examples should cover the boundary between good and bad." },
      { zh: "保持示例格式一致，模型才能学到结构。", en: "Keep example formats consistent so structure is learnable." },
    ],
    sections: [
      {
        h: { zh: "示例比规则更直观", en: "Examples are more direct than rules" },
        p: {
          zh: "你很难用语言描述「我们的品牌语气」，但给出三条历史文案，模型立刻能抓住节奏、句长和用词偏好。规则描述抽象特征，示例展示具体形态，两者结合最稳：先用一句话说规则，再给两三条示例。",
          en: "It is hard to describe your brand voice in words, but three past posts convey rhythm, sentence length and word choice instantly. Rules describe abstract traits; examples show concrete form. Combine them: one sentence of rule plus two or three examples.",
        },
      },
      {
        h: { zh: "覆盖边界情况", en: "Cover edge cases" },
        p: {
          zh: "只给正面示例，模型会过度模仿。补一条「这样写不行」的反例，并说明原因，能明显减少跑偏。例如做客服话术时，给一条太官腔的反例，标注「缺少共情，先复述用户问题再回答」。",
          en: "Only positive examples cause over-imitation. Add one negative example with a reason to reduce drift. For support scripts, show an overly formal version labelled \"lacks empathy; restate the user's issue first.\"",
        },
      },
      {
        h: { zh: "格式一致是关键", en: "Consistency is key" },
        p: {
          zh: "示例之间的结构、长度、标点习惯要统一，否则模型会学到混乱的模式。把示例放在明确的分隔符中，例如【示例 1】【示例 2】，并告诉它「模仿示例的结构，不要照抄内容」。",
          en: "Keep structure, length and punctuation consistent across examples, or the model learns noise. Wrap examples in clear delimiters like [Example 1] and instruct: imitate the structure, do not copy the content.",
        },
      },
    ],
  },
  {
    slug: "iterate-in-three-rounds",
    stage: "prompt",
    title: { zh: "三轮迭代：把 60 分打磨到 90 分", en: "Three rounds: from 60 to 90" },
    summary: {
      zh: "第一次输出只是草稿。用「指出问题—限定修改—保留优点」的三轮法，稳定拿到可用结果。",
      en: "The first output is a draft. Use a three-round loop: diagnose, constrain the fix, preserve strengths.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["Prompt", "迭代"],
    takeaways: [
      { zh: "不要只说「不好」，要指出具体哪一句、为什么。", en: "Do not just say \"bad\"; name the sentence and the reason." },
      { zh: "每轮只改一到两个维度，避免越改越乱。", en: "Change one or two dimensions per round to avoid chaos." },
      { zh: "让模型保留上一版优点，防止改一处坏三处。", en: "Ask it to preserve previous strengths so fixes do not break others." },
    ],
    sections: [
      {
        h: { zh: "第一轮：结构对不对", en: "Round one: structure" },
        p: {
          zh: "先看骨架：有没有回答真正的问题、逻辑顺序是否成立、该有的部分是否缺失。这一轮不要纠结措辞，直接说「第二部分论证不足，补一个具体案例；结尾删掉口号，改成一句行动建议」。结构定了，后面才有意义。",
          en: "Check the skeleton first: does it answer the real question, is the order sound, are parts missing. Ignore wording this round. Say: part two needs a concrete case; replace the slogan ending with an action. Structure first, polish later.",
        },
      },
      {
        h: { zh: "第二轮：细节与证据", en: "Round two: detail and evidence" },
        p: {
          zh: "补齐数据、案例、引用，删掉空话。指令要具体到段落：「第三段把『显著提升』换成具体数字，如果没有数据就标注待补充，不要编造。」这一步能显著降低幻觉和空泛感。",
          en: "Add data, cases and citations; remove filler. Be paragraph-specific: in paragraph three, replace \"significantly improved\" with a number; if unavailable, mark it as pending, do not invent. This sharply reduces hallucination and vagueness.",
        },
      },
      {
        h: { zh: "第三轮：语气与节奏", en: "Round three: tone and rhythm" },
        p: {
          zh: "最后处理可读性：句子长短交替、删掉重复词、统一人称。可以让模型「朗读一遍，把读起来拗口的地方改顺」，也可以要求它「保持内容不变，只优化节奏」。三轮之后，通常已经达到可发布状态。",
          en: "Finally, work on readability: vary sentence length, cut repetition, unify voice. Ask it to read aloud and smooth awkward spots, or to keep content unchanged and only improve rhythm. After three rounds the draft is usually publishable.",
        },
      },
    ],
  },
  {
    slug: "anti-hallucination",
    stage: "prompt",
    title: { zh: "防幻觉三道防线", en: "Three lines of defense against hallucination" },
    summary: {
      zh: "只靠「请不要编造」没用。真正有效的是限定材料、强制引用、逐条核对这三道机制。",
      en: "\"Please do not make things up\" does not work. What works is restricted sources, forced citations and item-by-item checks.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["幻觉", "可靠性"],
    takeaways: [
      { zh: "把原文贴给它，并要求「只根据原文回答」。", en: "Paste the source and require answers only from it." },
      { zh: "要求每条结论标注出处位置，便于抽查。", en: "Require each claim to cite its location for spot checks." },
      { zh: "让它列出「最不确定的三点」，优先人工复核。", en: "Ask for the three least certain points and review those first." },
    ],
    sections: [
      {
        h: { zh: "第一道：限定信息源", en: "Defense one: restrict the source" },
        p: {
          zh: "在提示词中明确：「只使用我提供的材料，材料里没有的信息写『未提及』，不要补充外部知识。」这会把开放式生成变成受约束的阅读理解，幻觉率会明显下降。处理合同、财报、论文时，这一条是底线。",
          en: "State: use only the provided material; write \"not mentioned\" for anything absent; do not add outside knowledge. This turns open generation into constrained reading comprehension and cuts hallucination. For contracts, filings and papers, this is mandatory.",
        },
      },
      {
        h: { zh: "第二道：强制引用", en: "Defense two: force citations" },
        p: {
          zh: "要求它「每条结论后面用括号标出原文段落编号或原句片段」。无法标注的结论，可信度直接降级。你也获得了快速核验的入口：只看带引用的部分是否对得上，不必逐字重读全文。",
          en: "Require each conclusion to cite the paragraph number or exact sentence in parentheses. Claims without citations are downgraded. You also get a fast verification path: check cited passages instead of rereading everything.",
        },
      },
      {
        h: { zh: "第三道：让它自我标记不确定", en: "Defense three: have it flag uncertainty" },
        p: {
          zh: "追加一句：「回答最后列出你最不确定的三点，并说明原因。」模型往往知道哪些地方是猜的，只是默认不说。让它主动暴露，你就能把有限的人工复核时间用在最危险的地方。涉及金额、日期、人名时，务必逐条核对。",
          en: "Add: end with the three least certain points and why. Models often know where they guessed but stay silent by default. Surfacing those focuses limited human review on the riskiest parts. For amounts, dates and names, verify each one.",
        },
      },
    ],
  },
];
