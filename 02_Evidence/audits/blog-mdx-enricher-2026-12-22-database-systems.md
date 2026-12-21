# MDX 视觉审计：《数据库系统原理一小时速通：从关系模型、SQL 到事务、恢复与并发控制》

- 文件：`content/blog/2026-12-18-database-systems-one-hour-guide.mdx`
- 状态：`applied`（3 个候选片段已应用到文章，并通过浏览器验收）
- 总体判断：文章已经用 3 张结构图、多个表格和 Callout 建立了清楚的骨架，不需要大改。真正值得补的是两处“文字已经在描述结构，但读者还必须在脑中重建”的位置：查询处理链路和毕业实践目录；另有一处写操作安全提醒值得从长段落中提出来。

## 选中的机会（3 个）

### 1. `## 五、查询处理与优化` → `Mermaid`

- 读者问题：一条 SQL 到结果之间经过哪些阶段，统计信息和索引分别在哪一步起作用？
- 关系类型：多阶段顺序链路 + 两个外部影响因素。
- 当前表达：一段用箭头串起来的长句，紧接着是执行节点说明；读者需要把句子在脑中重新排成流程图。
- 推荐理由：把优化器、执行计划和执行引擎放在同一条可回看的路径上。
- 插入或替换位置：放在“数据库收到 SQL 后，通常经过 Parser……”段落之后、解释“全表扫描”之前；保留原段落作为文字版本，图下补一句图注。
- 参考 MDX：

```mermaid
flowchart LR
  SQL["SQL 查询"] --> Parser["Parser 语法分析"]
  Parser --> Tree["Parse Tree"]
  Tree --> Rewrite["Semantic Analysis / Rewrite"]
  Rewrite --> Optimizer["Query Optimizer 成本估算"]
  Optimizer --> Plan["Execution Plan"]
  Plan --> Engine["Execution Engine"]
  Engine --> Result["查询结果"]
  Stats[("统计信息")] -.->|成本估算| Optimizer
  Index[("索引")] -.->|访问路径| Engine
```

图：SQL 从解析到执行，优化器依据统计信息估算成本并生成执行计划，索引影响实际访问路径。

- 风险与验收：应用时必须检查真实 Mermaid SVG、节点宽度和移动端横向滚动，确认无 `.mermaid-error`。

### 2. `## 七、综合实践：构建一个外贸 CRM 数据库` → `FileTree`

- 读者问题：这是一个真实项目结构吗？哪些目录负责文档、迁移、查询、测试和运维？
- 关系类型：目录层级和文件职责。
- 当前表达：一个 `text` 代码围栏里的 ASCII 目录树；可以读，但不会获得 FileTree 的可复制结构、目录图标和移动端区域语义。
- 推荐理由：目录本身就是内容的载体，换成已注册的 `FileTree` 不改变任何事实。
- 插入或替换位置：替换“建议的项目目录”下方的 `text` 围栏。
- 参考 MDX：

```mdx
<FileTree title="建议的项目目录" items={[
  { name: "trade-crm-database", children: [
    { name: "README.md" },
    { name: "docs", children: [
      { name: "requirements.md" },
      { name: "er-diagram.md" },
      { name: "data-dictionary.md" },
      { name: "database-security.md" },
      { name: "backup-recovery.md" },
      { name: "query-performance.md" },
    ] },
    { name: "migrations", children: [
      { name: "001_create_customers.sql" },
      { name: "002_create_contacts.sql" },
      { name: "003_create_products.sql" },
      { name: "004_create_inquiries.sql" },
      { name: "005_create_quotations.sql" },
      { name: "006_add_indexes.sql" },
    ] },
    { name: "seeds", children: [
      { name: "demo_data.sql" },
    ] },
    { name: "queries", children: [
      { name: "customer_search.sql" },
      { name: "inquiry_pipeline.sql" },
      { name: "quotation_report.sql" },
      { name: "supplier_capability.sql" },
    ] },
    { name: "tests", children: [
      { name: "constraints.sql" },
      { name: "transactions.sql" },
      { name: "concurrency.md" },
    ] },
    { name: "operations", children: [
      { name: "backup.sh" },
      { name: "restore.md" },
    ] },
  ] },
]} />
```

- 风险与验收：确认 `FileTree` 静态属性通过 `npm run mdx:check`；检查窄屏横向滚动和键盘焦点。

### 3. `## 五、查询处理与优化` 的 `EXPLAIN ANALYZE` 提醒 → `Callout`

- 读者问题：我能不能直接在生产库上对 `UPDATE` 或 `DELETE` 执行 `EXPLAIN ANALYZE`？
- 关系类型：操作危险边界，不是普通补充信息。
- 当前表达：“注意 `EXPLAIN ANALYZE` 会实际执行查询，对 UPDATE、DELETE 等语句要格外谨慎”埋在介绍执行节点的长段落末尾，容易滑读。
- 推荐理由：这是可能导致真实写操作的安全提醒，独立成 `warning` 后不会被当作普通术语说明。
- 插入或替换位置：从“常见执行节点有……”段落末尾拆出提醒句，放在该段之后、下一段解释 `rows` / `actual rows` 之前。
- 参考 MDX：

```mdx
<Callout type="warning" title="EXPLAIN ANALYZE 会实际执行语句">
`EXPLAIN ANALYZE` 会实际执行查询，对 UPDATE、DELETE 等语句要格外谨慎，可在测试环境或可回滚事务中分析。
</Callout>
```

- 风险与验收：正文原段落不再重复同一句话；不新增事实或示例。

## 保持原样（重要非改动）

- `## 三、安全、完整性与范式` 的范式表：并列字段适合 Markdown 表格，不要再换成 Tabs 或重复信息图。
- `### 3.4 Armstrong 公理、闭包与候选码` 的四步闭包计算：线性步骤，有序列表已经足够；画 Mermaid 只会增加噪声。
- `## 二` 的完整性约束和关系术语：概念列表与表格足够，不需要因为“内容多”就包 Accordion。
- `## 四、数据库设计与数据库编程` 的 SQL 代码块：单段 SQL 围栏已经足够，不需要 CodeTabs；这里没有同一示例的多语言等价版本。
- `### 6.2 日志恢复与检查点` 的备份命令：只有命令和注释，没有真实输出，保持 bash 围栏比 Terminal 更准确。
- `## 十二、RAG 系统应该如何验收` 的两张指标表：已经能同时比较全部指标，不要改成 Tabs 隐藏一半。
- 已有的 3 张示意图和文首 `Callout`：已经覆盖对应关系，不在附近重复加图或 Callout。

## 应用与验收

- 应用文件：`content/blog/2026-12-18-database-systems-one-hour-guide.mdx`
- `npm run mdx:check -- content/blog/2026-12-18-database-systems-one-hour-guide.mdx`：通过，`2 种组件 · 4 张图片`。
- `npm run build`：通过，485 个静态页面生成成功。
- 浏览器自检报告：`02_Evidence/screenshots/mdx-enrichment-2026-12-22/browser-report.json`
  - 桌面 1440×1000 与移动 390×844 均返回 200。
  - Mermaid 实际生成 SVG，无 `.mermaid-error`，文本包含查询结果、Execution Plan、统计信息和索引。
  - 发现并修复宽 Mermaid 图在 `justify-content: center` 下左半被裁切的问题：`app/styles/article-extras.css` 改为左对齐并以 `margin-inline: auto` 居中，宽图可从头横向滚动。
  - FileTree 渲染 30 个条目，保留目录与文件；可键盘聚焦。
  - Warning Callout 标题与正文正确，原 Info Callout 保留；无页面级横向溢出、无 pageerror。
- 全站验证：`verify-personalwebsite` `mdx-enrichment-2026-12-22-verify` 8/8 PASS。
- 唯一控制台错误是本地预览已知的 `/_vercel/insights/script.js` 404。

## 限制

- 不提议新增 MDX 组件或安装 OpenUI 运行时；现有组件足够覆盖这次审计。
