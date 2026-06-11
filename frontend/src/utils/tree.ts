import type { Edge, Node } from "reactflow";
import type { MindNodeData } from "../types/mindmap";

export function subtreeIds(rootId: string, edges: Edge[]): string[] {
  const ids = new Set([rootId]);
  let changed = true;
  while (changed) {
    changed = false;
    edges.forEach((edge) => {
      if (ids.has(edge.source) && !ids.has(edge.target)) { ids.add(edge.target); changed = true; }
    });
  }
  return Array.from(ids);
}

export function directChildrenIds(nodeId: string, edges: Edge[]): string[] {
  return edges.filter((e) => e.source === nodeId).map((e) => e.target);
}

export function hasChildren(nodeId: string, edges: Edge[]): boolean {
  return edges.some((e) => e.source === nodeId);
}

export function getCollapsedHiddenIds(nodes: Node<MindNodeData>[], edges: Edge[]): Set<string> {
  const hidden = new Set<string>();
  nodes.forEach((node) => {
    if (node.data.collapsed) {
      const children = directChildrenIds(node.id, edges);
      children.forEach((cid) => {
        subtreeIds(cid, edges).forEach((id) => hidden.add(id));
      });
    }
  });
  return hidden;
}

export function toMarkdown(nodes: Node[], edges: Edge[]) {
  const root = nodes.find((node) => !edges.some((edge) => edge.target === node.id)) ?? nodes[0];
  const lines: string[] = [];
  function walk(id: string, depth: number) {
    const node = nodes.find((item) => item.id === id);
    if (!node) return;
    lines.push(`${"  ".repeat(depth)}- ${node.data.label}`);
    edges.filter((edge) => edge.source === id).forEach((edge) => walk(edge.target, depth + 1));
  }
  if (root) walk(root.id, 0);
  return lines.join("\n");
}
