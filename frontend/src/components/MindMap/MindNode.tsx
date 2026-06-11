import { memo } from "react";
import { Handle, Position, type NodeProps } from "reactflow";
import { useMindMapStore } from "../../stores/mindMapStore";
import { hasChildren } from "../../utils/tree";

function MindNodeComponent({ id, data, selected }: NodeProps) {
  const store = useMindMapStore();
  const active = store.active();
  const nodeHasChildren = active ? hasChildren(id, active.edges) : false;
  const isCollapsed = !!data.collapsed;

  function handleToggle(e: React.MouseEvent) {
    e.stopPropagation();
    store.toggleCollapse(id);
  }

  return (
    <div className={`relative rounded-lg border px-4 py-2 shadow-sm ${selected ? "ring-2 ring-blue-500" : ""}`} style={{ background: data.bg, color: data.color }}>
      <Handle type="target" position={Position.Left} className="!w-2 !h-2 !bg-gray-400" />
      <div className="flex items-center gap-1">
        {nodeHasChildren && (
          <button
            onClick={handleToggle}
            className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-bold transition-colors hover:bg-black/10"
            title={isCollapsed ? "展开" : "折叠"}
          >
            {isCollapsed ? "▶" : "▼"}
          </button>
        )}
        <span className="mr-1">{data.icon}</span>
        <span>{data.label}</span>
      </div>
      <Handle type="source" position={Position.Right} className="!w-2 !h-2 !bg-gray-400" />
    </div>
  );
}

export const MindNode = memo(MindNodeComponent);
