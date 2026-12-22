import { create } from 'zustand';
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from '@xyflow/react';
import type { DeviceType } from '../parsers/types';

export type DeviceData = {
  hostname: string;
  deviceType: DeviceType;
  ip: string;
  model: string;
  config: string;
  lldpRaw: string;
  icon?: string;
};

type Snapshot = {
  nodes: Node<DeviceData>[];
  edges: Edge[];
};

type State = {
  nodes: Node<DeviceData>[];
  edges: Edge[];
  theme: 'dark' | 'light';
  wireStyle: string;
  snap: boolean;
  undoStack: Snapshot[];
  redoStack: Snapshot[];
  setNodes: (n: Node<DeviceData>[]) => void;
  setEdges: (e: Edge[]) => void;
  onNodesChange: (c: NodeChange<Node<DeviceData>>[]) => void;
  onEdgesChange: (c: EdgeChange[]) => void;
  addDevice: (type: DeviceType, pos: { x: number; y: number }, data?: Partial<DeviceData>) => string;
  addConnection: (c: Connection, label?: string) => void;
  updateDevice: (id: string, data: Partial<DeviceData>) => void;
  removeDevice: (id: string) => void;
  toggleTheme: () => void;
  undo: () => void;
  redo: () => void;
  load: (n: Node<DeviceData>[], e: Edge[]) => void;
  clear: () => void;
};

const snap = (s: State): Snapshot => ({
  nodes: structuredClone(s.nodes),
  edges: structuredClone(s.edges),
});

export const useTopology = create<State>((set, get) => ({
  nodes: [],
  edges: [],
  theme: 'dark',
  wireStyle: 'default',
  snap: true,
  undoStack: [],
  redoStack: [],
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  onNodesChange: (c) => set((s) => ({ nodes: applyNodeChanges(c, s.nodes) })),
  onEdgesChange: (c) => set((s) => ({ edges: applyEdgeChanges(c, s.edges) })),
  addDevice: (type, pos, data = {}) => {
    const id = crypto.randomUUID();
    set((s) => ({
      undoStack: [...s.undoStack, snap(s)].slice(-60),
      redoStack: [],
      nodes: [
        ...s.nodes,
        {
          id,
          type: 'device',
          position: pos,
          data: {
            hostname: data.hostname || `${type}-${s.nodes.length + 1}`,
            deviceType: type,
            ip: '',
            model: '',
            config: '',
            lldpRaw: '',
            ...data,
          },
        },
      ],
    }));
    return id;
  },
  addConnection: (c) => {
    if (!c.source || !c.target || c.source === c.target) return;
    const exists = get().edges.some(
      (e) =>
        e.source === c.source &&
        e.target === c.target &&
        e.sourceHandle === c.sourceHandle &&
        e.targetHandle === c.targetHandle,
    );
    if (exists) return;
    set((s) => ({
      undoStack: [...s.undoStack, snap(s)].slice(-60),
      redoStack: [],
      edges: addEdge(
        {
          ...c,
          id: crypto.randomUUID(),
          type: s.wireStyle,
          label: '',
          data: { sourcePort: '', targetPort: '' },
        },
        s.edges,
      ),
    }));
  },
  updateDevice: (id, data) =>
    set((s) => ({
      undoStack: [...s.undoStack, snap(s)].slice(-60),
      redoStack: [],
      nodes: s.nodes.map((n) => (n.id === id ? { ...n, data: { ...n.data, ...data } } : n)),
    })),
  removeDevice: (id) =>
    set((s) => ({
      undoStack: [...s.undoStack, snap(s)].slice(-60),
      redoStack: [],
      nodes: s.nodes.filter((n) => n.id !== id),
      edges: s.edges.filter((e) => e.source !== id && e.target !== id),
    })),
  toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
  undo: () =>
    set((s) => {
      if (!s.undoStack.length) return s;
      const prev = s.undoStack[s.undoStack.length - 1];
      return {
        nodes: prev.nodes,
        edges: prev.edges,
        undoStack: s.undoStack.slice(0, -1),
        redoStack: [...s.redoStack, snap(s)],
      };
    }),
  redo: () =>
    set((s) => {
      if (!s.redoStack.length) return s;
      const next = s.redoStack[s.redoStack.length - 1];
      return {
        nodes: next.nodes,
        edges: next.edges,
        redoStack: s.redoStack.slice(0, -1),
        undoStack: [...s.undoStack, snap(s)],
      };
    }),
  load: (nodes, edges) => set({ nodes, edges, undoStack: [], redoStack: [] }),
  clear: () => set({ nodes: [], edges: [], undoStack: [], redoStack: [] }),
}));
