# Phase 08 实施方案：方向关联 + 关键人物追踪

> 规格：`COYA-Phase-08-...md` ｜ 基线：`docs/architecture/content-architecture-audit.md`
> 用户三项裁决已写入（见基线第 8 节），其中「不写对别人的评判」**覆盖规格原文**。

---

## 一、你点名的两件事，各自对应什么

| 你要的 | 规格里的名字 | 落点 |
|---|---|---|
| **大方向的关联** | Knowledge Map + `domains` 关系层 | 6 个领域 + 每条内容可挂多个 domain，不复制正文 |
| **关键人物的追踪** | Role Tracker | `/research/roles` + `/research/roles/[slug]` + 观察记录 |

这两件事共用同一套 `domains` 词表 —— 人物的研究领域和内容的领域用**同一个枚举**，这样「某个领域下有哪些内容和人物」是一张图，不是两套。

---

## 二、方向关联（Knowledge Map）

### 2.1 6 个领域（你已确认）

```
ai-native               AI 原生与工程
international-trade     国际贸易
digital-marketing       海外营销
ecommerce               跨境电商与独立站
creative-production     商业视觉与创作
communication-learning  表达与个人学习
```

`config/content-domains.ts` 一个文件定义：slug、中文名、英文辅助名、子主题候选、显示顺序。

### 2.2 关键决策：domain 不建目录

**每条内容仍然只存一份 md。** `domains` 是 **frontmatter 里的可选数组**：

```yaml
domains: [ecommerce, digital-marketing]   # 同一篇 Shopify SEO 挂两个领域
```

→ 一份正文，两个领域都能聚合到。**绝不复制到两个文件夹**（规格第 1 节红线）。

### 2.3 schema 最小扩展（有兼容默认值，不批量迁移）

在 `baseContentSchema` 上加 4 个**全部可选**字段：

| 字段 | 类型 | 默认 | 用途 |
|---|---|---|---|
| `domains` | `DomainSlug[]` | `[]` | 方向关联 |
| `format` | enum | 按 kind 推断 | essay / tutorial / field-note / experiment / playbook |
| `maturity` | enum 可选 | 不填 | capture / learning / verified / mature |
| `related` | `{kind,id}[]` | `[]` | 显式关系 |

**关键：默认值让 289 个历史文件一个都不用改就能编译通过。** 新建内容才逐个补。

### 2.4 `/notes` 改造（不建平行学习站）

现有 `/notes` 有 12 个集合。改造为两层：

```
/notes                  领域索引（6 个领域卡片）+ 保留现有集合列表
/notes/[collection]     现有集合页，加「属于哪些领域」+ 相关人物/项目
```

**不新建 `/learning`、`/course-list`、`/book-list`** —— 那三个都是 308 桩，规格明令不要复活。

领域聚合走已有路由的查询层，不新增页面：
- 领域 → 内容：`getContentByDomain(slug)` 扫所有 kind
- 领域 → 人物：从 `content/roles` 的 `domains` 反查
- 领域 → 空状态：**真实为空就显示空**，不生成 SEO 薄页（规格第 4.1 节）

### 2.5 学习状态：一个都不编

现有 94 篇 notes **没有任何学习状态字段**。规格要求 `planned/learning/practiced/verified`，
但**只有在用户明确记录时才能渲染**。

→ 本轮**不建进度条**。`maturity` 字段建了但默认空，页面上不显示任何「X/Y 完成」。

---

## 三、关键人物追踪（Role Tracker）

### 3.1 首批 4 位（你已确认）

| 人物 | 领域 | 现有材料 |
|---|---|---|
| 哥飞 | digital-marketing / ecommerce | 8 篇，全部含 x.com 来源 |
| 写增长的子木 @CoderJeffLee | digital-marketing / ai-native | 8 篇，含来源 |
| 宝玉 | ai-native | 7 篇，含来源 |
| TogoLiang | international-trade / ecommerce | 7 篇，含来源 |

其余 4 位（章工 / Loki Yan / JokerMaycry / 小小东）**留私人库，不建公开页**。
⚠️ 小小东整目录 0 来源链接 → 即便将来要上，也必须先补来源。

### 3.2 两级数据结构

```
content/roles/<slug>.md                 人物档案（1 个文件）
content/role-observations/<slug>/<date>-<key>.md   观察记录（N 个文件）
```

为什么分两级：规格 5.2 要求 Observations **按时间排列**。若都塞在人物文件里，
加一条新观察就要改人物文件 → 违背「新增内容不改组件/不改存量」的验收项。

### 3.3 迁移必须做一次投影，不能直接塞

你库里的 62 个文件**零 frontmatter、零 observedAt、零 sourceKind**，是「整理稿」不是「观察记录」。
所以迁移规则：

```
Obsidian 的一篇整理稿  →  1 个人物档案（or 1 条 observation）
```

**具体做法**（不读正文，只读标题与链接）：
1. 人物档案从目录名 + 总览文件抽取：displayName、links、whyFollow（留空待你补）
2. 每篇 `【文章】/文章｜/【学习笔记】/学习笔记｜` 转成 1 条 observation：
   - `title` = 去掉前缀的标题
   - `sourceUrl` = 从正文里提取第一个 x.com 链接
   - `observedAt` = **文件 mtime 的日期**（诚实标注为「整理日期」，不是原帖日期）
   - `sourcePublishedAt: null`（不知道就是 null，不编）
   - `attribution: "整理自公开 X 帖"`
3. 纯标题无前缀的文件（宝玉 7 篇）→ 也按 observation 处理，`sourceKind: post`

⚠️ **正文不直接搬**。整理稿正文是你写的，属你的二次加工；公开页只保存
「必要摘要 + 短引文 + 原始链接」（规格 5.2）。所以：
**observation 的 `summary` 我从整理稿里摘，正文里标记为「待你审校」。**

### 3.4 人物页区块（按你的裁决裁剪）

| 区块 | 建不建 | 说明 |
|---|---|---|
| Profile | ✅ | 名称、领域、为什么关注（待补）、公开链接 |
| Key Ideas | ✅ | 带日期与原始来源的核心观点 |
| Methodology | ✅ | 区分「原作者说法」与「归纳」 |
| Observations | ✅ | 按时间排列 + 来源链接 |
| Evolution | ⚠️ 条件 | 只在该人物 ≥2 条可比证据时展示，不猜动机 |
| **My Thoughts** | ❌ **不建** | **你的裁决：不写对别人的判断和评判** |
| Applications | ✅ 但空 | 标注「待补」，不编造 |
| Sources | ✅ | 去重链接 + 访问日期 |

→ **规格第 10 节「人物详情具备用户理解」这一验收项，按你的裁决改为「具备来源、观点、日期」。**

### 3.5 合规红线（写进代码注释与文档）

- 只研究**公开**内容，不推断敏感属性、不收集私人联系方式
- 不复制原作者全文，只存摘要 + 短引文 + 链接
- 头像：**不抓取**。没有明确授权就用文字占位（首字母方块）
- 原作者删帖时标「已不可访问」，**不伪造历史版本**
- `status: draft` 默认，**只有你点头才改 published**

---

## 四、路由与导航

### 4.1 新增路由（最小集）

```
/research                     研究概览（人物索引 + 说明）
/research/roles               人物索引（搜索 + 领域/平台筛选）
/research/roles/[slug]        人物详情
```

**不建** `/research/playbooks`、`/research/experiments` —— 规格第 3 节明令「达到真实规模再考虑」。

### 4.2 导航（克制，不膨胀）

一级仍 5 项，**把「实验室」换成「研究」**？→ **不换。** 理由：
`/skills` 有 2 条真实内容，`/research` 有 4 位人物 → 两者内容都薄。
**做法：`/research` 放进折叠菜单 + 页脚**，等你觉得够了再提到一级。

| 位置 | 变化 |
|---|---|
| Header 主位 | 不动（写作/笔记/项目/实验室/关于） |
| Header 折叠菜单 | + 研究 |
| Footer Knowledge 组 | + 研究 |
| 首页 | Learning Index 加一个「领域索引」入口链接 |

### 4.3 接入四处（缺一即半成品）

新增 `roles` / `role-observations` 两类内容，必须同时接：
| 处 | 改什么 |
|---|---|
| `app/api/search/route.ts` | 人物 + 观察纳入索引 |
| `app/sitemap.ts` | `/research` + 人物详情（仅 published） |
| `app/feed.xml/route.ts` | 决定是否进 RSS（建议**不进**，研究记录不是文章流） |
| `npm run content:audit` | 新 schema 纳入审计 |

---

## 五、分阶段交付

| 阶段 | 工作 | 验收 |
|---|---|---|
| **A** | `config/content-domains.ts` + base schema 4 个可选字段 | 289 个历史文件**零修改**仍编译通过 |
| **B** | `/notes` 加领域索引层（不建新路由） | 6 个领域显示真实内容数；空领域显示空状态 |
| **C** | roles / role-observations schema + reader + 迁移脚本 | 迁移 4 位 / 30 条观察，`content:audit` 通过 |
| **D** | `/research` 三个路由 + 组件 | 4 位人物页可访问，360/768/1440 无溢出 |
| **E** | 接入搜索 / sitemap / 导航 / 页脚 | 无重复 canonical，旧 URL 不变，draft 不进索引 |
| **F** | 全量验证 + 截图 + 交接 | 8 项门禁全过 |

---

## 六、明确不做（写进技术债）

| 项 | 原因 |
|---|---|
| My Thoughts / 对人物的评判 | **你的裁决** |
| 学习进度条 / X-of-Y | 无真实状态字段，不编 |
| `/research/playbooks` `/experiments` | 规格第 3 节：达到真实规模再说 |
| 恢复 `/learning` `/course-list` `/book-list` | 都是 308 桩，规格明令不要复活 |
| 批量给 132 个 tag 建领域映射 | 只映射真实在用的，不做薄页 |
| 其余 4 位人物的公开页 | 你只批了 4 位 |
| 自动抓取人物更新 | 规格 5.4：手动/半自动，需单独确认频率与权限 |

---

## 七、需要你之后补的三件（现在留空标注，不编造）

1. **Why follow**：每位的「我的关注理由」（4 条）
2. **Applications**：你把他们的方法用到哪了（可空）
3. **观察摘要审校**：我从整理稿摘的 summary 需你过一遍
