// nodes/DraggableNode.jsx
import { NODE_CONFIG } from "../src/nodes/nodeConfig";
export function DraggableNode({ type, label }) {
  const finalLabel = label || NODE_CONFIG[type]?.label || type;

  const onDragStart = (event) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType: type })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        padding: "8px 14px",
        background: "#f3f4f6",
        borderRadius: 8,
        cursor: "grab",
        border: "1px solid #d1d5db",
        fontSize: 13,
        fontWeight: 500,
      }}
    >
      {finalLabel}
    </div>
  );
}
