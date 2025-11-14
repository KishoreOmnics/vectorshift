import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";
import { NODE_CONFIG } from "../nodes/nodeConfig";
import { useStore } from "../store";

const posMap = {
  Left: Position.Left,
  Right: Position.Right,
  Top: Position.Top,
  Bottom: Position.Bottom,
};

function extractVariables(text = "") {
  const regex = /{{\s*([\w$]+)\s*}}/g;
  const found = new Set();
  let match;

  while ((match = regex.exec(text)) !== null) {
    found.add(match[1]);
  }

  return Array.from(found);
}

function getTextNodeSize(text = "", baseWidth = 260, baseHeight = 140) {
  if (!text.trim()) {
    return { width: baseWidth, height: baseHeight };
  }

  const lines = text.split("\n");
  const maxLineLength = Math.max(...lines.map((l) => l.length));

  const extraWidth = Math.max(0, maxLineLength - 30) * 6;
  const width = Math.min(baseWidth + extraWidth, 600);

  const extraHeight = Math.max(0, lines.length - 1) * 24;
  const height = Math.min(baseHeight + extraHeight, 400);

  return { width, height };
}

export default function CommonNode({ id, type, data }) {
  const config = NODE_CONFIG[type];

  const [values, setValues] = useState(() => {
    if (!config) return {};
    const initial = {};
    config.fields.forEach((f) => {
      initial[f.key] = data?.[f.key] ?? f.default;
    });
    return initial;
  });

  const updateNodeData = useStore((s) => s.updateNodeData);

  useEffect(() => {
    if (config) updateNodeData(id, values);
  }, [values]);

  const updateValue = (key, val) =>
    setValues((prev) => ({ ...prev, [key]: val }));

  if (!config) {
    return (
      <div style={{ padding: 10, background: "#fee", border: "1px solid red" }}>
        Unknown node: {type}
      </div>
    );
  }

  const isTextNode = type === "text";

  const baseWidth = config.width ?? 260;
  const baseHeight = 140;

  const { width, height } = isTextNode
    ? getTextNodeSize(values.content || "", baseWidth, baseHeight)
    : { width: baseWidth, height: undefined };

  const variableNames = isTextNode
    ? extractVariables(values.content || "")
    : [];

  const dynamicHandleStartY = 50;
  const dynamicHandleGap = 24;
  const rightHandleOffset = (height ?? 150) / 2;

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 8,
        border: "1px solid #ddd",
        width,
        minHeight: height ?? undefined,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: config.headerBg ?? "#1E293B",
          color: config.headerColor ?? "white",
          padding: "8px 12px",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        {config.label}
      </div>

      {/* BODY */}
      <div style={{ padding: 12 }}>
        {config.fields.map((f) => (
          <div key={f.key} style={{ marginBottom: 10 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 500,
                marginBottom: 4,
                display: "block",
              }}
            >
              {f.label}
            </label>

            {f.type === "text" && (
              <input
                type="text"
                style={{
                  width: "94%",
                  padding: "6px 8px",
                  border: "1px solid #ccc",
                  borderRadius: 6,
                }}
                value={values[f.key] ?? ""}
                onChange={(e) => updateValue(f.key, e.target.value)}
              />
            )}

            {f.type === "textarea" && (
              <textarea
                style={{
                  width: "94%",
                  height: 70,
                  padding: "6px 8px",
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  resize: "none",
                }}
                value={values[f.key] ?? ""}
                onChange={(e) => updateValue(f.key, e.target.value)}
              />
            )}

            {f.type === "select" && (
              <select
                style={{
                  width: "94%",
                  padding: "6px 8px",
                  border: "1px solid #ccc",
                  borderRadius: 6,
                }}
                value={values[f.key] ?? ""}
                onChange={(e) => updateValue(f.key, e.target.value)}
              >
                {f.options.map((op) => (
                  <option key={op} value={op}>
                    {op}
                  </option>
                ))}
              </select>
            )}
          </div>
        ))}
      </div>

      {config.inputs?.map((h) => (
        <Handle
          key={`static-${h.idSuffix}`}
          type="target"
          id={`${id}-${h.idSuffix}`}
          position={posMap[h.pos]}
          style={{
            top: 50,
          }}
        />
      ))}

      {isTextNode &&
        variableNames.map((varName, idx) => (
          <Handle
            key={`var-${varName}`}
            type="target"
            id={`${id}-var-${varName}`}
            position={Position.Left}
            style={{
              top: dynamicHandleStartY + idx * dynamicHandleGap,
            }}
          />
        ))}

      {config.outputs?.map((h) => (
        <Handle
          key={`out-${h.idSuffix}`}
          type="source"
          id={`${id}-${h.idSuffix}`}
          position={Position.Right}
          style={{
            top: rightHandleOffset,
          }}
        />
      ))}
    </div>
  );
}
