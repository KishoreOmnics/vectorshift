// components/PipelineToolbar.jsx
import { NODE_CONFIG } from "../src/nodes/nodeConfig";
import { DraggableNode } from "../src/draggableNode";
export const PipelineToolbar = () => {
  return (
    <div style={{ padding: 12 }}>
      <div
        style={{
          display: "flex",
          gap: 10,
          flexWrap: "wrap",
          marginTop: 10,
        }}
      >
        {Object.keys(NODE_CONFIG).map((type) => (
          <DraggableNode key={type} type={type} />
        ))}
      </div>
    </div>
  );
};
