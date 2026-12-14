"use client";

import { useState } from "react";

/**
 * HierarchyDemo —— 同一份外卖订单，两种排版形态的对照。
 *
 * 来源：参考 uiux-lesson-02-visual-hierarchy.html 的「亲手把字段列表
 * 变成信息卡片」演示，按本站设计规范重写（不搬原页的配色与骨架）。
 *
 * 为什么做成组件而不是插图：静态截图只能并排看两张，读者无法感知
 * 「同一份数据、只是换了排版」这件事。滑动控件让这个因果自己显现。
 */

type Mode = "table" | "card";

const META = [
  { label: "Day", value: "今天" },
  { label: "Time", value: "9:30" },
];

const ROUTE = [
  { place: "Jamesville, NY", role: "送达", tag: "目的地" },
  { place: "Syracuse, NY", role: "取餐", tag: "起点" },
];

export function HierarchyDemo() {
  const [mode, setMode] = useState<Mode>("table");
  const isCard = mode === "card";

  return (
    <div className="hierarchy-demo">
      <div className="hierarchy-demo-switch" role="group" aria-label="选择排版形态">
        <button
          type="button"
          aria-pressed={!isCard}
          onClick={() => setMode("table")}
        >
          字段列表
        </button>
        <button
          type="button"
          aria-pressed={isCard}
          onClick={() => setMode("card")}
        >
          信息卡片
        </button>
      </div>

      <div className={`hd-stage ${isCard ? "is-card" : "is-table"}`}>
        <div className="hd-card">
          <div className="hd-head">
            <div>
              {isCard ? (
                <span className="hd-eyebrow">你的订单</span>
              ) : null}
              <div className="hd-item">Burrito Bowl</div>
              <div className="hd-sub">
                {isCard ? "Chipotle · 今天 9:30" : "Restaurant: Chipotle"}
              </div>
            </div>
            {isCard ? <div className="hd-price">$32.45</div> : null}
          </div>

          <div className="hd-meta">
            {META.map((row) => (
              <div key={row.label}>
                <div className="hd-meta-label">{row.label}</div>
                <div className="hd-meta-value">{row.value}</div>
              </div>
            ))}
          </div>

          {isCard ? (
            <div className="hd-route">
              <div className="hd-route-body">
                {ROUTE.map((stop, i) => (
                  <div className="hd-stop" key={stop.place}>
                    <span className="hd-rail" aria-hidden="true">
                      <i className={i === 0 ? "hd-dot" : "hd-pin"} />
                      {i === 0 ? <i className="hd-line" /> : null}
                    </span>
                    <div className="hd-stop-text">
                      <strong>{stop.place}</strong>
                      <small>{stop.role}</small>
                    </div>
                    <span className="hd-tag">{stop.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="hd-rows">
              {ROUTE.map((stop) => (
                <div className="hd-row" key={stop.place}>
                  <b>{stop.role === "送达" ? "Deliver To:" : "Pickup From:"}</b>
                  <span>{stop.place}</span>
                </div>
              ))}
              <div className="hd-row">
                <b>Total Cost:</b>
                <span>$32.45</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <p className="hierarchy-demo-note">
        {isCard
          ? "同一份数据。变大的是标题和价格，加上颜色和图标关系——层级不是加装饰，是决定谁先被看见。"
          : "同一份数据。所有字段等大、等重、等距，逻辑清晰，但没有一句话在说「先看这个」。"}
      </p>
    </div>
  );
}
