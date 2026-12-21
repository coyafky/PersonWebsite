"use client";

/**
 * UI/UX 学习地图的交互工作台（`/labs/ui-roadmap`）。
 *
 * 为什么这里是 `"use client"`：React Flow 需要测量容器、接管指针事件，无法在
 * Server Component 里运行。这是本仓库「Server Component 优先」约定的一次明确破例，
 * 所以它被关在 /labs 里：不进导航、不进 sitemap、robots noindex。
 *
 * 窄屏降级：640px 以下不挂载画布，直接渲染同一份数据的列表。
 * 150 个节点的画布在手机上没有意义，列表反而更可读。
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import {
  ROADMAP_DOMAINS,
  ROADMAP_TIERS,
  STATUS_LABEL,
  type RoadmapDomain,
} from "@/lib/ui-roadmap";

const COLUMN_WIDTH = 280;
const ROW_HEIGHT = 132;

/** 布局是算出来的，不是拖出来的：tier 决定列，tier 内序号决定行。 */
function buildGraph(): { nodes: Node[]; edges: Edge[] } {
  const perTier = new Map<string, number>();

  const nodes: Node[] = ROADMAP_DOMAINS.map((domain) => {
    const tierIndex = ROADMAP_TIERS.findIndex((tier) => tier.id === domain.tier);
    const row = perTier.get(domain.tier) ?? 0;
    perTier.set(domain.tier, row + 1);

    return {
      id: domain.id,
      position: { x: tierIndex * COLUMN_WIDTH, y: row * ROW_HEIGHT },
      data: {
        label: `${domain.id} ${domain.title}`,
      },
      style: {
        width: 208,
        padding: "10px 12px",
        borderRadius: 0,
        // 红是本设计系统里唯一可点的颜色：已写成文章的域才给红框
        border: domain.article ? "2px solid #b82c1d" : "2px solid #2d2d2d",
        background:
          domain.status === "todo" ? "#f5f0e8" : "#fbf7ef",
        boxShadow:
          domain.status === "todo"
            ? "2px 2px 0 rgba(45,45,45,0.16)"
            : "4px 4px 0 rgba(45,45,45,0.28)",
        fontFamily: '"Inter","PingFang SC",sans-serif',
        fontSize: 14,
        color: "#2d2d2d",
      },
    };
  });

  const edges: Edge[] = ROADMAP_DOMAINS.flatMap((domain) =>
    domain.prerequisites.map((from) => ({
      id: `${from}->${domain.id}`,
      source: from,
      target: domain.id,
      style: { stroke: "rgba(45,45,45,0.45)", strokeWidth: 1.6 },
    })),
  );

  return { nodes, edges };
}

export function UiRoadmap() {
  const { nodes, edges } = useMemo(() => buildGraph(), []);
  const [selected, setSelected] = useState<RoadmapDomain | null>(null);

  const linked = ROADMAP_DOMAINS.filter((domain) => domain.article);

  return (
    <div className="ui-roadmap">
      <header className="ui-roadmap-head">
        <p className="ui-roadmap-note">
          评估用工作台。节点 = 知识域，连线 = 前置依赖。已写成文章的点进去能跳转，
          其余只是排队占位。
        </p>
      </header>

      <div className="ui-roadmap-canvas" aria-label="UI/UX 知识域依赖图">
        <ReactFlow
          defaultNodes={nodes}
          defaultEdges={edges}
          onNodeClick={(_event, node) => {
            const domain = ROADMAP_DOMAINS.find((item) => item.id === node.id);
            setSelected(domain ?? null);
          }}
          fitView
          minZoom={0.3}
          maxZoom={1.4}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="rgba(45,45,45,0.18)" gap={22} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>

      <div className="ui-roadmap-list">
        {ROADMAP_TIERS.map((tier) => (
          <section key={tier.id}>
            <h2 className="ui-roadmap-tier">
              {tier.label}
              <span>{tier.hint}</span>
            </h2>
            <ul>
              {ROADMAP_DOMAINS.filter((domain) => domain.tier === tier.id).map(
                (domain) => (
                  <li key={domain.id}>
                    {domain.article ? (
                      <Link href={`/blog/${domain.article}`}>
                        {domain.id} {domain.title}
                      </Link>
                    ) : (
                      <span>
                        {domain.id} {domain.title}
                      </span>
                    )}
                    <em>{STATUS_LABEL[domain.status]}</em>
                  </li>
                ),
              )}
            </ul>
          </section>
        ))}
      </div>

      {selected ? (
        <aside className="ui-roadmap-panel" aria-live="polite">
          <button
            type="button"
            className="ui-roadmap-close"
            onClick={() => setSelected(null)}
          >
            关闭
          </button>
          <h3>
            {selected.id} {selected.title}
          </h3>
          <p className="ui-roadmap-en">{selected.titleEn}</p>
          <p className="ui-roadmap-status">
            状态：{STATUS_LABEL[selected.status]}
          </p>
          <h4>要讲透的概念</h4>
          <ul>
            {selected.concepts.map((concept) => (
              <li key={concept}>{concept}</li>
            ))}
          </ul>
          {selected.article ? (
            <Link className="ui-roadmap-link" href={`/blog/${selected.article}`}>
              去读这一篇 →
            </Link>
          ) : (
            <p className="ui-roadmap-pending">文章还没写，先记在这里。</p>
          )}
        </aside>
      ) : (
        <p className="ui-roadmap-hint">
          点任意节点看这个域要讲什么。已写好 {linked.length} / {ROADMAP_DOMAINS.length} 篇。
        </p>
      )}
    </div>
  );
}
