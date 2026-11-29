import type { Lesson } from "@/lib/types";
import { bili } from "./helpers";

export const visualLessons: Lesson[] = [
  {
    slug: "t2i-vs-i2i",
    stage: "visual",
    title: { zh: "文生图 vs 图生图", en: "Text-to-image vs image-to-image" },
    summary: {
      zh: "一个是「描述出来」，一个是「照着改」。理解两者的控制方式，才知道什么时候该用哪种。",
      en: "One generates from description, the other edits from a reference. Knowing the control model tells you which to use.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["AI 绘画", "基础"],
    video: { label: { zh: "B站延伸：Nenly 的 AI 绘画课", en: "Bilibili: Nenly's AI art course" }, url: bili("Nenly AI绘画 入门") },
    takeaways: [
      { zh: "文生图适合找灵感与概念图，控制力最弱。", en: "Text-to-image is best for ideation and concept art, with the least control." },
      { zh: "图生图适合改风格、换材质、做局部重绘。", en: "Image-to-image suits style transfer, material changes and inpainting." },
      { zh: "参考图越接近目标，提示词越要描述「差异」。", en: "The closer the reference, the more the prompt should describe differences." },
    ],
    sections: [
      {
        h: { zh: "文生图：从零开始", en: "Text-to-image: from zero" },
        p: {
          zh: "模型从噪声中一步步去噪，最终形成图像。你只能用文字影响结果，所以构图、主体、风格都要写清楚。同一段提示词多次生成结果差异较大，这是采样随机性，不是 bug。适合概念探索、情绪板、初稿。",
          en: "The model denoises from randomness step by step. You influence it only through text, so subject, composition and style must be explicit. Repeated runs vary due to sampling, not bugs. Good for concept exploration, moodboards and first drafts.",
        },
      },
      {
        h: { zh: "图生图：带着参考改", en: "Image-to-image: edit with a reference" },
        p: {
          zh: "把参考图作为起点，通过重绘强度控制改变幅度。强度低时保留结构改风格，强度高时接近重新生成。局部重绘（Inpaint）只改指定区域，是做产品图、换背景、修瑕疵的常用手段。",
          en: "Start from a reference and control change with denoising strength. Low strength keeps structure and shifts style; high strength approaches regeneration. Inpainting edits only a mask, useful for product shots, background swaps and fixes.",
        },
      },
      {
        h: { zh: "怎么选", en: "How to choose" },
        p: {
          zh: "没有参考、只要方向：文生图。已有素材、要保持一致：图生图。需要精确控制姿势与构图：上 ControlNet 或参考图 + 结构约束。需要改一小块：局部重绘。工具选择跟着控制需求走，而不是跟着热度走。",
          en: "No reference, just direction: text-to-image. Existing assets, need consistency: image-to-image. Precise pose or composition: ControlNet or structural conditioning. Small fixes: inpainting. Choose tools by control needs, not hype.",
        },
      },
    ],
  },
  {
    slug: "image-prompt-formula",
    stage: "visual",
    title: { zh: "绘画提示词公式", en: "The image prompt formula" },
    summary: {
      zh: "主体、风格、构图、光影、参数，五段式公式让出图从「抽卡」变成「可控生产」。",
      en: "Subject, style, composition, lighting, parameters. A five-part formula turns image generation from luck into production.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["提示词", "AI 绘画"],
    takeaways: [
      { zh: "先写清楚主体和动作，再谈风格。", en: "Nail subject and action before style." },
      { zh: "摄影术语是最有效的风格控制词。", en: "Photography terms are the most effective style controls." },
      { zh: "负面提示词用于排除常见瑕疵，不要堆砌。", en: "Use negative prompts for common flaws, not piles of words." },
    ],
    sections: [
      {
        h: { zh: "五段式结构", en: "The five-part structure" },
        list: [
          { zh: "主体：谁/什么，外貌、服装、动作、表情。", en: "Subject: who or what, appearance, clothing, action, expression." },
          { zh: "环境：地点、时间、天气、背景元素。", en: "Environment: place, time, weather, background elements." },
          { zh: "风格：摄影/插画/3D/胶片/品牌视觉。", en: "Style: photo, illustration, 3D, film, brand visual." },
          { zh: "构图与光影：特写/全景、逆光/柔光、色调。", en: "Composition and light: close-up or wide, backlight or soft light, palette." },
          { zh: "参数：比例、清晰度、负面词。", en: "Parameters: aspect ratio, sharpness, negatives." },
        ],
      },
      {
        h: { zh: "用摄影语言控制质感", en: "Control texture with photographic language" },
        p: {
          zh: "「85mm 镜头、f/1.8 浅景深、柔和窗光、柯达 Portra 400 色调」比「高级感」有效得多。因为训练数据里，这些词与具体视觉特征强相关。想要产品图，就写布光方式；想要电影感，就写镜头焦段与色彩风格。",
          en: "\"85mm lens, f/1.8 shallow depth of field, soft window light, Kodak Portra 400 palette\" works far better than \"premium\". These terms correlate strongly with visual features in training data. For product shots describe lighting; for cinematic looks describe focal length and color.",
        },
      },
      {
        h: { zh: "负面提示词别贪多", en: "Do not overload negatives" },
        p: {
          zh: "负面词只需覆盖当前模型最常见的瑕疵：多余手指、文字乱码、过曝、低清晰度。把几十个词全部堆上去，反而会干扰生成。更好的做法是每次只加最影响结果的两三个，观察变化后再决定是否保留。",
          en: "Negatives should cover the model's most common flaws: extra fingers, garbled text, overexposure, low resolution. Stacking dozens interferes with generation. Add the two or three that matter most, observe, then decide whether to keep them.",
        },
      },
    ],
  },
  {
    slug: "consistency",
    stage: "visual",
    title: { zh: "角色与风格一致性", en: "Character and style consistency" },
    summary: {
      zh: "同一角色出现在十张图里还不崩，是 AI 绘画从玩具走向生产的关键一步。",
      en: "Keeping one character intact across ten images is the step from toy to production.",
    },
    minutes: 12,
    level: "advanced",
    type: "article",
    tags: ["一致性", "工作流"],
    takeaways: [
      { zh: "固定种子、参考图与角色描述三件套是基础。", en: "Fixed seeds, reference images and character sheets are the baseline." },
      { zh: "角色表（多角度）比单张参考更稳。", en: "A multi-angle character sheet beats a single reference." },
      { zh: "风格一致性靠统一的提示词模板与色彩规范。", en: "Style consistency comes from a shared prompt template and color spec." },
    ],
    sections: [
      {
        h: { zh: "角色一致性", en: "Character consistency" },
        p: {
          zh: "先做一张角色定妆照，确认脸型、发型、服装、配色；再用图生图、角色参考或 LoRA 固定特征。每次生成都复用同一段角色描述，只改变动作与环境。若平台支持角色 ID，优先使用，稳定性远高于纯文字。",
          en: "Create a character sheet first: face, hair, outfit, palette. Then lock features with image-to-image, character references or a LoRA. Reuse the same character description each run, changing only action and environment. If the platform supports character IDs, use them; they are far more stable than text alone.",
        },
      },
      {
        h: { zh: "风格一致性", en: "Style consistency" },
        p: {
          zh: "把风格拆成可复用的参数：媒介（胶片/3D/矢量）、光线（柔光/硬光）、色板（三到五个主色）、构图习惯（中心/三分法）。做成模板后，整套图看起来才像同一个品牌出的。",
          en: "Break style into reusable parameters: medium (film/3D/vector), light (soft/hard), palette (three to five colors), composition habit (centered/rule of thirds). Templating these makes a set look like one brand.",
        },
      },
      {
        h: { zh: "批量生产时的检查清单", en: "Checklist for batch production" },
        list: [
          { zh: "角色脸型、发型、服装是否一致？", en: "Are face, hair and outfit consistent?" },
          { zh: "色调与光线是否属于同一套视觉语言？", en: "Do palette and lighting share one visual language?" },
          { zh: "分辨率、比例、留白是否满足投放要求？", en: "Do resolution, ratio and margins meet delivery specs?" },
          { zh: "手部、文字、边缘是否有明显瑕疵？", en: "Any obvious flaws in hands, text or edges?" },
        ],
      },
    ],
  },
  {
    slug: "tool-selection",
    stage: "visual",
    title: { zh: "Midjourney、SD 与国产模型怎么选", en: "Midjourney, Stable Diffusion or domestic models" },
    summary: {
      zh: "选工具不是选最强，而是选最匹配工作流。审美、可控性、成本、合规，四个维度决定答案。",
      en: "Choose by workflow fit, not raw power. Aesthetics, control, cost and compliance decide.",
    },
    minutes: 10,
    level: "beginner",
    type: "article",
    tags: ["工具选型", "AI 绘画"],
    takeaways: [
      { zh: "追求审美与出图速度，Midjourney 仍是标杆。", en: "For aesthetics and speed, Midjourney remains a benchmark." },
      { zh: "需要精细控制与本地部署，选 Stable Diffusion 系。", en: "For fine control and local deployment, choose Stable Diffusion." },
      { zh: "面向国内商用与中文理解，国产模型更省心。", en: "For domestic commercial use and Chinese understanding, domestic models are smoother." },
    ],
    sections: [
      {
        h: { zh: "四个判断维度", en: "Four dimensions" },
        p: {
          zh: "审美上限（默认出图好不好看）、控制能力（构图、姿势、局部修改）、成本（订阅费与算力）、合规（商用授权、内容审核、数据存放）。先明确你的主要场景，再看哪个维度是硬约束。",
          en: "Aesthetic ceiling, control (composition, pose, local edits), cost (subscription and compute) and compliance (commercial license, moderation, data residency). Clarify your main scenario, then identify the hard constraint.",
        },
      },
      {
        h: { zh: "典型组合", en: "Typical stacks" },
        p: {
          zh: "自媒体配图：Midjourney 出图 + 设计工具排版。电商产品图：SD/ComfyUI 固定工作流 + 局部重绘。企业内训与中文海报：国产模型，中文提示词理解更稳，商用条款也更清晰。混合使用很常见，不必绑定一家。",
          en: "Social visuals: Midjourney plus a design tool. E-commerce product shots: Stable Diffusion or ComfyUI workflows with inpainting. Corporate training and Chinese posters: domestic models with better Chinese prompting and clearer commercial terms. Mixing is normal.",
        },
      },
      {
        h: { zh: "不要忽略工作流", en: "Do not ignore workflow" },
        p: {
          zh: "真正决定效率的不是单张图质量，而是从需求到交付的链路：素材管理、批量生成、筛选、修图、尺寸适配。选工具时问自己：它能不能接进我现有的流程？如果需要大量手工搬运，再强的模型也会拖慢整体速度。",
          en: "Efficiency comes from the path from request to delivery: asset management, batch generation, selection, retouching, resizing. Ask whether a tool fits your existing flow. If it requires heavy manual transfer, even a strong model slows you down.",
        },
      },
    ],
  },
  {
    slug: "image-copyright",
    stage: "visual",
    title: { zh: "商用与版权红线", en: "Commercial use and copyright red lines" },
    summary: {
      zh: "AI 生成图能不能商用，取决于平台条款、训练来源与你的使用方式。三条底线先记牢。",
      en: "Commercial use depends on platform terms, training sources and how you use the output. Three rules to remember.",
    },
    minutes: 9,
    level: "beginner",
    type: "article",
    tags: ["合规", "版权"],
    takeaways: [
      { zh: "先看平台商用条款，免费版往往不能商用。", en: "Check commercial terms; free tiers often forbid commercial use." },
      { zh: "不要生成与真实品牌、名人高度相似的图像。", en: "Do not generate images closely resembling real brands or celebrities." },
      { zh: "保留生成记录与素材来源，便于举证。", en: "Keep generation logs and source records for evidence." },
    ],
    sections: [
      {
        h: { zh: "平台条款是第一道", en: "Platform terms come first" },
        p: {
          zh: "不同平台的商用授权差异很大：有的免费版仅限个人使用，有的要求标注来源，有的对生成内容归属有明确约定。商用前务必读一遍条款，尤其是「商业用途」「再分发」「模型输出所有权」这几节。",
          en: "Commercial licenses vary widely: some free tiers are personal-only, some require attribution, some define output ownership explicitly. Before commercial use, read the sections on commercial purpose, redistribution and output ownership.",
        },
      },
      {
        h: { zh: "不要碰的三种图", en: "Three kinds of images to avoid" },
        list: [
          { zh: "与真实品牌 Logo、包装高度相似的图。", en: "Images closely resembling real brand logos or packaging." },
          { zh: "真实人物肖像，尤其是名人面部特征。", en: "Real people's likeness, especially celebrity faces." },
          { zh: "可能误导消费者的伪造场景（如假代言）。", en: "Fabricated scenes that could mislead consumers, such as fake endorsements." },
        ],
      },
      {
        h: { zh: "留证据、做标注", en: "Keep evidence, add disclosure" },
        p: {
          zh: "保存提示词、生成时间、平台记录和原始文件。对外发布时，按平台与地区要求标注「AI 生成」。这不只是合规，也是建立信任的方式。涉及合同、广告投放等高风险场景，建议让法务提前过一遍。",
          en: "Save prompts, timestamps, platform records and originals. Disclose AI generation where required by platform or local rules. This is both compliance and trust building. For contracts or advertising, have legal review early.",
        },
      },
    ],
  },
];
