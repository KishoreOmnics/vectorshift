// nodes/nodeConfig.js

export const NODE_CONFIG = {
  customInput: {
    label: "Input",
    headerBg: "#1E40AF",
    headerColor: "white",
    width: 260,
    fields: [
      { key: "name", label: "Name", type: "text", default: "" },
      {
        key: "inputType",
        label: "Type",
        type: "select",
        options: ["Text", "File"],
        default: "Text",
      },
    ],
    inputs: [],
    outputs: [{ idSuffix: "value", pos: "Right" }],
  },

  llm: {
    label: "LLM",
    headerBg: "#0E7490",
    headerColor: "white",
    width: 300,
    fields: [
      {
        key: "model",
        label: "Model",
        type: "select",
        options: ["GPT-4", "Llama2", "Claude"],
        default: "GPT-4",
      },
      { key: "prompt", label: "Prompt", type: "textarea", default: "" },
    ],
    inputs: [{ idSuffix: "input", pos: "Left" }],
    outputs: [{ idSuffix: "result", pos: "Right" }],
  },

  customOutput: {
    label: "Output",
    headerBg: "#DC2626",
    headerColor: "white",
    fields: [{ key: "name", label: "Name", type: "text", default: "output" }],
    inputs: [{ idSuffix: "value", pos: "Left" }],
    outputs: [],
  },

  text: {
    label: "Text",
    headerBg: "#6D28D9",
    headerColor: "white",
    width: 260,
    fields: [
      { key: "content", label: "Content", type: "textarea", default: "" },
    ],
    inputs: [],
    outputs: [{ idSuffix: "value", pos: "Right" }],
  },

  // ------------------------------------
  // FIVE NEW NODES
  // ------------------------------------
  imageGenerator: {
    label: "Image Generator",
    headerBg: "#059669",
    headerColor: "white",
    fields: [
      { key: "prompt", label: "Prompt", type: "textarea", default: "" },
      {
        key: "size",
        label: "Size",
        type: "select",
        options: ["256", "512", "1024"],
        default: "512",
      },
    ],
    inputs: [],
    outputs: [{ idSuffix: "image", pos: "Right" }],
  },

  summarizer: {
    label: "Summarizer",
    headerBg: "#CA8A04",
    headerColor: "white",
    fields: [
      { key: "text", label: "Text", type: "textarea", default: "" },
      {
        key: "ratio",
        label: "Ratio",
        type: "select",
        options: ["short", "medium", "long"],
        default: "medium",
      },
    ],
    inputs: [{ idSuffix: "text", pos: "Left" }],
    outputs: [{ idSuffix: "summary", pos: "Right" }],
  },

  translator: {
    label: "Translator",
    headerBg: "#7C3AED",
    headerColor: "white",
    fields: [
      {
        key: "source",
        label: "From",
        type: "select",
        options: ["en", "es", "fr"],
        default: "en",
      },
      {
        key: "target",
        label: "To",
        type: "select",
        options: ["en", "es", "fr"],
        default: "es",
      },
      { key: "text", label: "Text", type: "textarea", default: "" },
    ],
    inputs: [{ idSuffix: "input", pos: "Left" }],
    outputs: [{ idSuffix: "output", pos: "Right" }],
  },

  decisionRouter: {
    label: "Decision Router",
    headerBg: "#B91C1C",
    headerColor: "white",
    fields: [
      { key: "rule", label: "Condition (JS)", type: "text", default: "" },
    ],
    inputs: [{ idSuffix: "input", pos: "Left" }],
    outputs: [
      { idSuffix: "true", pos: "Right" },
      { idSuffix: "false", pos: "Right" },
    ],
  },

  apiCaller: {
    label: "API Caller",
    headerBg: "#1D4ED8",
    headerColor: "white",
    fields: [
      { key: "url", label: "API URL", type: "text", default: "" },
      {
        key: "method",
        label: "Method",
        type: "select",
        options: ["GET", "POST"],
        default: "GET",
      },
      { key: "body", label: "Body", type: "textarea", default: "" },
    ],
    inputs: [],
    outputs: [{ idSuffix: "response", pos: "Right" }],
  },
};
