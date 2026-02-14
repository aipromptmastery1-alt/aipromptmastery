export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: string
  category: string
  tags: string[]
  metaDescription: string
}

// Blog posts are defined here for simplicity
// As the blog grows, these can be moved to MDX files or a CMS
const posts: BlogPost[] = [
  {
    slug: 'what-is-prompt-engineering',
    title: 'What Is Prompt Engineering? The Complete Beginner\'s Guide (2026)',
    excerpt: 'Prompt engineering is the skill that separates mediocre AI output from extraordinary results. Learn the fundamentals that every AI user needs to know.',
    content: `
## What Is Prompt Engineering?

Prompt engineering is the practice of designing and refining inputs (prompts) to AI models like ChatGPT, Claude, or Midjourney to get the best possible outputs. Think of it as learning to communicate effectively with AI — the better your instructions, the better the results.

## Why Does Prompt Engineering Matter?

The same AI model can produce wildly different results depending on how you ask. A vague prompt like "write about marketing" will give you generic content. A well-engineered prompt like "Write a 500-word LinkedIn post about B2B SaaS marketing trends in 2026, targeting CMOs at mid-size companies, with a contrarian angle and specific data points" will give you something you can actually use.

## The 5 Core Principles of Effective Prompts

### 1. Be Specific
The more specific your prompt, the more useful the output. Include context, constraints, format, tone, and audience.

### 2. Provide Context
Tell the AI who it is, who the audience is, and what the goal is. Context shapes everything.

### 3. Use Examples
Show the AI what you want by including examples of good output. This is called "few-shot prompting" and it dramatically improves results.

### 4. Define the Format
Want bullet points? A table? A step-by-step guide? Tell the AI exactly how to structure its response.

### 5. Iterate
Your first prompt is rarely your best. Refine based on what you get back. Great prompt engineers iterate quickly.

## The CRAFT Framework

We developed the CRAFT framework to make prompt engineering systematic:

- **C**ontext: Set the scene and background
- **R**ole: Define who the AI should be
- **A**ction: Specify exactly what to do
- **F**ormat: Describe the desired output format
- **T**one: Set the communication style

## Getting Started

The best way to learn prompt engineering is to practice. Start with the templates in our free guide, experiment with your own variations, and track what works.

Ready to go deeper? Check out our [ChatGPT Prompt Engineering Toolkit](/products) for 200+ tested templates.
    `,
    date: 'February 14, 2026',
    readTime: '8 min read',
    category: 'Fundamentals',
    tags: ['prompt engineering', 'beginner', 'guide', 'ChatGPT'],
    metaDescription: 'Learn what prompt engineering is and why it matters. Complete beginner\'s guide with the CRAFT framework, 5 core principles, and practical examples for 2026.',
  },
  {
    slug: 'chatgpt-prompts-for-business',
    title: '25 ChatGPT Prompts That Will Transform Your Business in 2026',
    excerpt: 'Stop wasting time on generic prompts. These 25 business-specific ChatGPT prompts are tested, refined, and ready to copy-paste.',
    content: `
## Why Most Business Prompts Fail

Most people type something like "help me with my business plan" into ChatGPT and wonder why the output is generic and useless. The problem isn't ChatGPT — it's the prompt.

Great business prompts are specific, contextual, and structured. Here are 25 that actually work.

## Marketing Prompts

### 1. Competitive Analysis
"Act as a senior market analyst. Analyze the competitive landscape for [your industry] in [your market]. Identify the top 5 competitors, their unique value propositions, pricing strategies, and market positioning. Present findings in a table format with strengths and weaknesses for each."

### 2. Content Calendar
"You are a content marketing strategist for a [type of business]. Create a 4-week content calendar for [platform]. Each post should include: hook, body structure, CTA, and optimal posting time. Target audience: [describe]. Brand voice: [describe]."

### 3. Email Sequence
"Write a 5-email welcome sequence for new subscribers to [business name]. Each email should build trust, provide value, and naturally lead to our [product/service]. Include subject lines with estimated open rates."

## Sales Prompts

### 4. Cold Outreach
"Write a cold email to [role] at [company type] introducing [your product/service]. The email should be under 150 words, lead with a specific pain point, and end with a low-friction CTA. No generic buzzwords."

### 5. Objection Handling
"List the top 10 objections a [role] might have when considering [your product/service]. For each objection, provide: the underlying concern, a reframe, and a response script under 50 words."

## Strategy Prompts

### 6. SWOT Analysis
"Conduct a detailed SWOT analysis for [business description]. For each quadrant, provide at least 5 specific, actionable points. Then recommend 3 strategic priorities based on the analysis."

### 7. Pricing Strategy
"Act as a pricing consultant. I sell [product/service] to [audience]. My costs are [X], competitors charge [Y-Z]. Analyze 3 pricing models (value-based, competitive, tiered) and recommend the best approach with specific price points."

## How to Customize These Prompts

The key is replacing the bracketed sections with your specific context. The more detail you add, the better the output.

Want all 25 prompts plus 175 more? Get our [ChatGPT Prompt Engineering Toolkit](/products).
    `,
    date: 'February 12, 2026',
    readTime: '12 min read',
    category: 'Business',
    tags: ['ChatGPT', 'business', 'prompts', 'marketing'],
    metaDescription: '25 tested ChatGPT prompts for business: marketing, sales, strategy, and operations. Copy-paste ready with customization tips.',
  },
  {
    slug: 'midjourney-prompt-formulas',
    title: 'Midjourney Prompt Formulas: How to Create Stunning AI Art Every Time',
    excerpt: 'Stop getting random results from Midjourney. These proven prompt formulas give you consistent, professional-quality AI art.',
    content: `
## The Anatomy of a Perfect Midjourney Prompt

Every great Midjourney prompt follows a structure. Random words produce random results. Structured prompts produce consistent quality.

## The Universal Formula

**[Subject] + [Style] + [Lighting] + [Mood] + [Technical Parameters]**

Example: "A cyberpunk street market at night, in the style of Blade Runner, neon lighting, moody atmosphere, cinematic composition --ar 16:9 --v 6"

## Style Formulas

### Photorealistic
"[Subject], professional photography, shot on Canon EOS R5, 85mm lens, shallow depth of field, natural lighting, 8K resolution --ar 3:2"

### Digital Art
"[Subject], digital art, highly detailed, vibrant colors, trending on ArtStation, by [artist reference] --ar 16:9"

### Minimalist
"[Subject], minimalist design, clean lines, white background, modern aesthetic, vector style --ar 1:1"

## Advanced Parameters

Understanding Midjourney parameters is the difference between amateur and professional results.

- **--ar** (aspect ratio): 16:9 for cinematic, 1:1 for social media, 9:16 for mobile
- **--v** (version): Always use the latest version for best quality
- **--s** (stylize): Higher values = more artistic interpretation
- **--c** (chaos): Higher values = more variation between outputs

## Common Mistakes to Avoid

The biggest mistake is being too vague. "Beautiful landscape" gives you nothing unique. "Misty Norwegian fjord at sunrise, turquoise water reflecting snow-capped mountains, lone red cabin on shore, aerial drone perspective" gives you something stunning.

Want 150+ ready-to-use formulas? Check out our [Midjourney Prompt Bible](/products).
    `,
    date: 'February 10, 2026',
    readTime: '10 min read',
    category: 'Image Generation',
    tags: ['Midjourney', 'AI art', 'prompts', 'image generation'],
    metaDescription: 'Master Midjourney with proven prompt formulas. Learn the universal structure, style templates, and advanced parameters for stunning AI art.',
  },
]

export function getBlogPosts(): BlogPost[] {
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return posts.find(p => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return posts.map(p => p.slug)
}
