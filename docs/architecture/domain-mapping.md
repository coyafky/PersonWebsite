# 领域打标映射表（待复核）

> 原则：**只给能明确判断的内容打标，判断不了的留空**。留空不影响任何功能，
> 领域页会如实显示「该领域暂无内容」，不生成薄页。
> 一份内容可挂多个领域 —— 这正是「不复制正文」的实现方式。

## 一、项目（8 个）

| 项目 | domains | 依据 |
|---|---|---|
| `feishu-crm-sales-assistant` | `ai-native`, `international-trade` | AI 助理 + 销售客户跟进 |
| `geoflow-content-pipeline` | `digital-marketing`, `ai-native` | GEOFlow 内容生产线 |
| `sales-knowledge-base-matching` | `ai-native`, `international-trade` | 知识库检索 + 产品目录（外贸） |
| `ark-seedream-car-preview` | `creative-production`, `ai-native` | 生图系统 |
| `card-color-lab-manager` | `creative-production` | 色卡 / 改色预览 |
| `ai-image-generation-learning` | `creative-production`, `ai-native` | 生图学习项目 |
| `openclaw-business-agent` | `ai-native` | 业务 Agent |
| `personal-website` | `ai-native` | 内容系统 / Next.js |

## 二、学习集合（11 个 course + 1 个 topic）

集合级打标（集合内所有笔记继承）：

| 集合 | domains |
|---|---|
| `ai-application-development` | `ai-native` |
| `ai-coding-engineering` | `ai-native` |
| `ai-collaboration-methodology` | `ai-native` |
| `deepseek-harness-dsh` | `ai-native` |
| `generative-software-engineering` | `ai-native` |
| `human-agent-collaboration` | `ai-native` |
| `llm-fundamentals` | `ai-native` |
| `rag-knowledge-base` | `ai-native` |
| `nextjs-fullstack-practice` | `ai-native`, `ecommerce` |
| `frontend-design-taste` | `creative-production` |
| `gpt-image-2` | `creative-production` |
| `thinking-models`（topic） | `communication-learning` |

## 三、已发布博客（29 篇）

只列能明确判断的；未列出的保持留空。

| 文章（slug 片段） | domains |
|---|---|
| `ai-knowledge-base-matching` | `ai-native`, `international-trade` |
| `diagram-design-skill-engineer*` | `ai-native`, `creative-production` |
| `hypit-video-compiler-agent*` | `ai-native`, `creative-production` |
| `xialingguo-ip-cover-skill` | `ai-native`, `creative-production` |
| `agent-skills-catalog-evals` | `ai-native` |
| `strix-pentest-closure*` | `ai-native` |
| `cwebp-batch-image-conversion` | `creative-production` |
| `yichen-skills-source-available` | `ai-native` |
| `json-render-generative-ui-arch*` | `ai-native`, `creative-production` |
| `korean-semi-realistic-anime-prompt` | `creative-production` |
| `chatgpt-notion-knowledge-workflow` | `ai-native`, `communication-learning` |
| `multi-bot-specialized-workflow` | `ai-native` |
| `ai-answer-harvest` | `digital-marketing`, `ai-native` |
| `2026-12-03-shopify-images-and-overseas-accounts` | `ecommerce`, `digital-marketing` |

## 四、刻意留空的内容

- `7-rules-of-power-notes` —— 读书笔记，与 6 个职业领域不对应
- 其余 15 篇未列出的博客 —— 主题散（如纯技术细节、个人记录），判断归属会失真

## 五、审计口径

打标后 `npm run content:audit` 与 `typecheck` 必须全过；
任何 domain 值不在 6 个枚举内都会在 schema 校验期报错（这是刻意的，不做静默改写）。
