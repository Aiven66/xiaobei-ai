import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const foundationLessons: Lesson[] = [
  {
    slug: "token-and-context",
    stage: "foundations",
    title: { zh: "Token 与上下文窗口", en: "Tokens and the context window" },
    summary: {
      zh: "模型按 Token 计费，也按 Token 记忆。理解上下文窗口，你就能解释「为什么聊久了它会忘事」以及「为什么长文档这么贵」。",
      en: "Models bill by tokens and remember by tokens. Understanding the context window explains both forgetfulness in long chats and the cost of long documents.",
    },
    minutes: 10,
    level: "advanced",
    type: "article",
    tags: ["Token", "成本"],
    video: { label: { zh: "B站延伸：Tokenizer 原理", en: "Bilibili: tokenizer explained" }, url: bili("Tokenizer 分词 大模型 原理") },
    takeaways: [
      { zh: "中文一个汉字约等于 1–2 个 Token，英文一个词约 1–3 个 Token。", en: "One Chinese character is roughly 1-2 tokens; one English word roughly 1-3." },
      { zh: "上下文窗口是模型一次能看到的全部内容，超出就会被截断或压缩。", en: "The context window is everything the model can see at once; overflow gets truncated or compressed." },
      { zh: "多轮对话的成本会随历史累积线性增长。", en: "Multi-turn cost grows linearly with accumulated history." },
    ],
    sections: [
      {
        h: { zh: "Token 是什么", en: "What is a token" },
        p: {
          zh: "模型不直接处理文字，而是把文本切成 Token（子词片段）再转成数字。常见英文单词通常是一个 Token，长词会被拆开，中文常按字或词组切分。你输入的提示词、模型读到的历史、它生成的回答，全部按 Token 计数。",
          en: "Models do not process raw text. Text is split into tokens (subword pieces) and mapped to numbers. Common English words are often one token, long words split, Chinese often per character or phrase. Prompts, history and outputs are all counted in tokens.",
        },
      },
      {
        h: { zh: "上下文窗口是工作记忆", en: "The context window is working memory" },
        p: {
          zh: "每次请求，模型只能看到窗口内的内容：系统提示、历史对话、你新贴的材料。窗口满了，旧内容会被挤出或压缩。这就是为什么长对话里它「忘了」前面的约定。解决办法不是反复提醒，而是把关键信息固化成一段简短摘要，或在产品层做记忆与检索。",
          en: "Each request, the model sees only what fits: system prompt, history and new material. When full, older content is dropped or compressed. That is why long chats forget earlier agreements. The fix is not repeating yourself but pinning key facts in a short summary, or adding memory and retrieval at the product level.",
        },
      },
      {
        h: { zh: "成本视角", en: "The cost view" },
        p: {
          zh: "输入和输出分别计价，通常输出更贵。长文档总结时，把全文塞进去一次，成本可能是一次普通对话的几十倍。实用技巧：先分段摘要再汇总、只传相关片段、复用缓存。理解计费结构，才能在效果和成本之间做取舍。",
          en: "Input and output are priced separately, usually output costs more. Summarizing a long document in one shot can cost dozens of normal chats. Practical tactics: summarize in chunks, send only relevant passages, reuse caches. Understanding billing lets you trade off quality and cost.",
        },
      },
    ],
  },
  {
    slug: "training-vs-inference",
    stage: "foundations",
    title: { zh: "训练 vs 推理：模型是怎么学会说话的", en: "Training vs inference: how models learn to talk" },
    summary: {
      zh: "训练是「看海量文本、猜下一个词、修正参数」的循环；推理是用固定参数回答问题。分清这两件事，很多概念就不再混乱。",
      en: "Training loops over massive text, predicts the next token and adjusts weights. Inference answers with fixed weights. Separating them clears up many concepts.",
    },
    minutes: 11,
    level: "advanced",
    type: "article",
    tags: ["训练", "原理"],
    takeaways: [
      { zh: "预训练学到语言与世界的统计规律，是能力的地基。", en: "Pretraining learns statistical patterns of language and the world; it is the foundation." },
      { zh: "后训练（SFT/RLHF）把「会接话」调成「会帮忙」。", en: "Post-training (SFT/RLHF) turns a completer into a helper." },
      { zh: "推理阶段参数不变，模型不会从你的对话里学习。", en: "Weights are fixed at inference; the model does not learn from your chat." },
    ],
    sections: [
      {
        h: { zh: "预训练：读遍互联网", en: "Pretraining: read the internet" },
        p: {
          zh: "预训练的目标极其简单：给一段文本，预测下一个 Token。为了把这个任务做好，模型被迫学会语法、事实关联、推理套路甚至代码结构。这个过程消耗巨大算力，产出的是一个 Base 模型，它擅长续写，但还不擅长听指令。",
          en: "The objective is simple: given text, predict the next token. To do this well the model must absorb grammar, facts, reasoning patterns and code structure. It consumes enormous compute and yields a base model that completes text well but does not yet follow instructions.",
        },
      },
      {
        h: { zh: "后训练：从续写到助手", en: "Post-training: from completer to assistant" },
        p: {
          zh: "SFT 用大量「问题—优质回答」样本教它对话格式；RLHF 或偏好优化再用人类偏好排序，让它更愿意帮忙、更少胡说。你感受到的「礼貌、结构化、会拒绝」，大部分来自后训练，而不是预训练本身。",
          en: "SFT teaches dialogue format with question-answer pairs; RLHF or preference optimization then aligns it with human preferences, making it more helpful and less prone to nonsense. The politeness, structure and refusals you feel come mostly from post-training.",
        },
      },
      {
        h: { zh: "推理：固定参数下的计算", en: "Inference: computation with fixed weights" },
        p: {
          zh: "你每次调用模型，都是一次推理：参数不变，只是根据输入做前向计算。所谓「温度」「Top-P」是采样参数，控制随机性，不是在学习。想让它记住你的偏好，需要上下文、记忆系统或微调，而不是多聊几句。",
          en: "Every call is inference: fixed weights, a forward pass over the input. Temperature and top-p are sampling controls, not learning. To make it remember preferences you need context, a memory system or fine-tuning, not more chatting.",
        },
      },
    ],
  },
  {
    slug: "completion-to-chat",
    stage: "foundations",
    title: { zh: "从续写到对话：Chat Template 与 SFT", en: "From completion to chat: templates and SFT" },
    summary: {
      zh: "你在聊天框里看到的「对话」，本质是一段被特殊标记格式化的文本。理解 Chat Template，就能解释很多奇怪行为。",
      en: "The chat you see is formatted text with special markers. Understanding chat templates explains many odd behaviors.",
    },
    minutes: 9,
    level: "advanced",
    type: "article",
    tags: ["对话", "SFT"],
    takeaways: [
      { zh: "对话本质是带角色标记的文本序列。", en: "Chat is a text sequence with role markers." },
      { zh: "系统提示、用户消息、助手回复共享同一个上下文窗口。", en: "System, user and assistant messages share one context window." },
      { zh: "格式错误会导致模型「答非所问」，尤其是自部署时。", en: "Format errors cause off-target answers, especially when self-hosting." },
    ],
    sections: [
      {
        h: { zh: "对话是被拼出来的", en: "Chat is assembled" },
        p: {
          zh: "模型看到的其实类似：<系统>你是助手</系统><用户>你好</用户><助手>。不同模型的标记不同，这就是 Chat Template。API 帮你自动拼好，所以你感觉是在「聊天」。自部署时如果模板写错，模型表现会明显下降。",
          en: "What the model sees looks like: <system>you are an assistant</system><user>hello</user><assistant>. Markers differ by model; this is the chat template. APIs assemble it for you, which feels like chatting. When self-hosting, a wrong template noticeably degrades quality.",
        },
      },
      {
        h: { zh: "为什么系统提示更「硬」", en: "Why system prompts feel stronger" },
        p: {
          zh: "系统提示通常放在最前面，并在后训练中被反复强化「要遵守」。它并不是不可突破的规则，但在正常对话中权重更高。敏感场景不要只靠系统提示做安全，还要在应用层做输入输出校验。",
          en: "System prompts sit first and are reinforced during post-training. They are not unbreakable rules but carry more weight in normal dialogue. For sensitive scenarios, do not rely on system prompts alone; validate inputs and outputs in the application layer.",
        },
      },
      {
        h: { zh: "多轮对话的真相", en: "The truth about multi-turn" },
        p: {
          zh: "每一轮请求，服务端都会把历史消息重新拼进上下文再发一次。所谓「它记得」，是因为历史一直在窗口里。一旦超出窗口，早期内容被裁掉，它就会「失忆」。这也是为什么长任务需要摘要、检索和结构化记忆。",
          en: "Every turn resends the assembled history. It \"remembers\" because history stays in the window. Once the window overflows, early content is dropped and it forgets. That is why long tasks need summaries, retrieval and structured memory.",
        },
      },
    ],
  },
  {
    slug: "hallucination-origin",
    stage: "foundations",
    title: { zh: "幻觉从哪来", en: "Where hallucination comes from" },
    summary: {
      zh: "幻觉不是偶发故障，而是概率生成的固有特性。理解它的三类成因，才能设计有效的缓解方案。",
      en: "Hallucination is inherent to probabilistic generation, not an occasional bug. Understanding three causes enables effective mitigation.",
    },
    minutes: 10,
    level: "advanced",
    type: "article",
    tags: ["幻觉", "原理"],
    takeaways: [
      { zh: "训练目标是「像真的」，不是「是真的」。", en: "Training optimizes for plausibility, not truth." },
      { zh: "知识截止与数据稀疏是主要诱因。", en: "Knowledge cutoffs and sparse data are main triggers." },
      { zh: "缓解靠检索、约束、验证，而不是靠一句「别编」。", en: "Mitigate with retrieval, constraints and verification, not a single instruction." },
    ],
    sections: [
      {
        h: { zh: "成因一：目标函数不奖励「诚实」", en: "Cause one: the objective does not reward honesty" },
        p: {
          zh: "预训练只奖励「预测得准」，也就是生成看起来合理的文本。当它不知道答案时，最合理的文本往往是一个格式正确、语气自信的编造。除非后训练专门教它说「不知道」，否则它会倾向于给答案。",
          en: "Pretraining rewards accurate prediction, meaning plausible text. When it does not know, the most plausible continuation is a well-formatted, confident fabrication. Unless post-training teaches it to say \"I do not know\", it tends to answer.",
        },
      },
      {
        h: { zh: "成因二：知识有截止时间", en: "Cause two: knowledge has a cutoff" },
        p: {
          zh: "训练数据有时间边界。模型不知道上周发布的模型、昨天的股价、刚刚改版的产品。你问它新信息，它只能用旧模式外推，于是张冠李戴。涉及时效性的问题，必须接搜索或数据库。",
          en: "Training data ends at a point in time. The model does not know last week's release, yesterday's price or today's redesign. Asked about new information it extrapolates old patterns and mixes things up. Time-sensitive questions require search or a database.",
        },
      },
      {
        h: { zh: "成因三：长尾知识稀疏", en: "Cause three: sparse long-tail knowledge" },
        p: {
          zh: "越冷门的实体、越细的条款、越小的公司，训练语料里出现次数越少，模型越容易把相似实体的属性嫁接过来。典型表现是「名字对、细节错」。对策是提供一手材料，并要求逐条引用，而不是依赖模型记忆。",
          en: "The more obscure the entity, clause or company, the fewer examples in training data, and the more likely attributes from similar entities get transplanted. The classic pattern is right name, wrong details. Provide primary sources and require citations instead of relying on memory.",
        },
      },
    ],
  },
  {
    slug: "rag-explained",
    stage: "foundations",
    title: { zh: "RAG：给模型装一个外脑", en: "RAG: give the model an external brain" },
    summary: {
      zh: "检索增强生成不是新模型，而是一套「先查资料再回答」的流程。它解决知识过时与私有数据两大问题。",
      en: "Retrieval-augmented generation is not a new model but a retrieve-then-answer pipeline. It solves stale knowledge and private data.",
    },
    minutes: 12,
    level: "advanced",
    type: "article",
    tags: ["RAG", "检索"],
    takeaways: [
      { zh: "RAG 的核心是「切片—向量化—检索—拼上下文」四步。", en: "RAG is chunk, embed, retrieve, assemble context." },
      { zh: "检索质量决定回答质量，切片策略比模型选型更关键。", en: "Retrieval quality drives answer quality; chunking matters more than model choice." },
      { zh: "没有评测的 RAG 只是看起来能跑。", en: "RAG without evaluation only appears to work." },
    ],
    sections: [
      {
        h: { zh: "四个步骤", en: "The four steps" },
        p: {
          zh: "先把文档切成合适大小的片段，用嵌入模型转成向量存进向量库；用户提问时，把问题也向量化，检索最相似的几个片段；再把片段和问题一起拼进提示词，让模型「基于材料回答」。整个过程不需要重新训练模型。",
          en: "Split documents into chunks, embed them into vectors, store them. Embed the question, retrieve the most similar chunks, then put them into the prompt and ask the model to answer from the material. No retraining required.",
        },
      },
      {
        h: { zh: "切片决定上限", en: "Chunking sets the ceiling" },
        p: {
          zh: "切得太碎，片段缺少上下文；切得太大，检索不精准且浪费 Token。常见做法是按语义段落切，保留标题层级，并让相邻片段有一定重叠。表格、代码、问答对需要单独处理，不能一刀切。",
          en: "Too small and chunks lack context; too large and retrieval is imprecise and wasteful. Common practice is semantic paragraph chunking with heading hierarchy and overlap. Tables, code and Q&A pairs need dedicated handling.",
        },
      },
      {
        h: { zh: "如何知道它靠不靠谱", en: "How to know it works" },
        p: {
          zh: "准备一批真实问题，标注正确答案所在片段，分别评估「检索有没有召回」和「回答是否忠于材料」。只测最终答案，会把检索失败和生成失败混在一起。上线后持续收集用户追问和差评，回补到评测集。",
          en: "Build a set of real questions with known source passages. Evaluate retrieval recall and answer faithfulness separately. Testing only final answers conflates retrieval and generation failures. After launch, feed follow-ups and negative feedback back into the eval set.",
        },
      },
    ],
  },
  {
    slug: "finetune-distill-local",
    stage: "foundations",
    title: { zh: "微调、蒸馏与本地模型", en: "Fine-tuning, distillation and local models" },
    summary: {
      zh: "不是所有问题都要微调。先分清「缺知识」还是「缺格式」，再决定用 RAG、提示词还是微调。",
      en: "Not every problem needs fine-tuning. Distinguish missing knowledge from missing format, then choose RAG, prompting or tuning.",
    },
    minutes: 11,
    level: "advanced",
    type: "article",
    tags: ["微调", "本地部署"],
    takeaways: [
      { zh: "缺知识用 RAG，缺行为与格式用微调。", en: "Missing knowledge: RAG. Missing behavior or format: fine-tuning." },
      { zh: "蒸馏是用大模型教小模型，换取成本与速度。", en: "Distillation uses a large model to teach a small one, trading for cost and speed." },
      { zh: "本地模型优先看显存与量化，不要只看参数。", en: "For local models, watch VRAM and quantization, not parameter count alone." },
    ],
    sections: [
      {
        h: { zh: "先判断缺什么", en: "Diagnose the gap first" },
        p: {
          zh: "模型答错，多数时候是因为材料没给到，而不是能力不够。先试提示词和 RAG；只有当你需要它稳定输出特定结构、特定语气、特定业务流程时，微调才划算。微调也更容易过时，知识更新还得靠检索。",
          en: "Wrong answers often come from missing material, not missing ability. Try prompting and RAG first. Fine-tune only when you need stable structure, tone or business process. Fine-tuned knowledge also ages, so updates still need retrieval.",
        },
      },
      {
        h: { zh: "蒸馏的逻辑", en: "How distillation works" },
        p: {
          zh: "用强模型生成大量高质量输入输出对，训练一个小模型模仿。小模型推理便宜、速度快，适合高并发或端侧场景。代价是泛化能力下降，遇到训练分布外的问题更容易崩。蒸馏适合「任务明确、边界清晰」的场景。",
          en: "Generate many high-quality input-output pairs with a strong model and train a small model to imitate. Small models are cheap and fast, suitable for high concurrency or on-device use. The cost is weaker generalization and fragility outside the training distribution. Fit for clear, bounded tasks.",
        },
      },
      {
        h: { zh: "本地跑的边界", en: "Limits of local models" },
        p: {
          zh: "能否本地运行，主要看显存而不是参数量。7B 模型量化后可在 8–16GB 显存运行，但上下文长度、并发和速度都会受限。本地模型适合隐私敏感、离线、高频调用的简单任务；复杂推理仍建议用云端大模型。",
          en: "Local feasibility depends on VRAM, not parameter count. A quantized 7B model runs in 8-16GB but with limits on context, concurrency and speed. Local models fit privacy-sensitive, offline or high-frequency simple tasks; complex reasoning still favors cloud models.",
        },
      },
    ],
  },
];
