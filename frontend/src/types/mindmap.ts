import type { Edge, Node } from "reactflow";

export interface MindNodeData {
  label: string;
  icon: string;
  collapsed?: boolean;
  bg?: string;
  color?: string;
}

export interface MindMapFile {
  id: string;
  name: string;
  updatedAt: string;
  nodes: Node<MindNodeData>[];
  edges: Edge[];
  theme: string;
}
