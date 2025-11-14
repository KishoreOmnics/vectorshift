// store.js
import { create } from "zustand";
import { applyEdgeChanges, applyNodeChanges } from "reactflow";

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],

  getNodeID: (type) => {
    const count = get().nodes.filter((n) => n.type === type).length + 1;
    return `${type}-${count}`;
  },

  addNode: (node) =>
    set((state) => ({
      nodes: [...state.nodes, node],
    })),

  updateNodeData: (id, newData) =>
    set((state) => ({
      nodes: state.nodes.map((n) =>
        n.id === id ? { ...n, data: { ...n.data, ...newData } } : n
      ),
    })),

  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    }),

  onEdgesChange: (changes) =>
    set({
      edges: applyEdgeChanges(changes, get().edges),
    }),

  onConnect: (connection) =>
    set((state) => ({
      edges: [...state.edges, connection],
    })),
}));
