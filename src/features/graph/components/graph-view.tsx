"use client";

import Graph from "graphology";
import Sigma from "sigma";
import { useEffect, useRef } from "react";
import { useWorkspaceStore } from "@/stores/workspace-store";

const groupColors = {
  core: "#b28aff",
  project: "#6bd6d4",
  reference: "#f0b45d",
  idea: "#7ddc8f",
};

export function GraphView() {
  const containerRef = useRef<HTMLDivElement>(null);
  const graphNodes = useWorkspaceStore((state) => state.graphNodes);
  const graphEdges = useWorkspaceStore((state) => state.graphEdges);
  const openNote = useWorkspaceStore((state) => state.openNote);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const graph = new Graph();
    graphNodes.forEach((node) => {
      graph.addNode(node.id, {
        label: node.label,
        x: node.x,
        y: node.y,
        size: node.size,
        color: groupColors[node.group],
      });
    });
    graphEdges.forEach((edge) => graph.addEdgeWithKey(edge.id, edge.source, edge.target, { size: 2, color: "#7d778f" }));

    const renderer = new Sigma(graph, containerRef.current, {
      allowInvalidContainer: true,
      defaultEdgeColor: "#7d778f",
      labelColor: { color: "#d9d6e7" },
      labelSize: 13,
      renderEdgeLabels: false,
    });

    renderer.on("clickNode", ({ node }) => openNote(node));

    return () => {
      renderer.kill();
      graph.clear();
    };
  }, [graphEdges, graphNodes, openNote]);

  return (
    <main className="relative min-w-0 flex-1 bg-obsidian-base">
      <div className="absolute left-4 top-4 z-10 rounded-md border border-obsidian-line bg-obsidian-panel/95 px-3 py-2 text-sm shadow-xl">
        <div className="font-semibold text-obsidian-text">Graph View</div>
        <div className="text-xs text-obsidian-faint">Click a node to open its note</div>
      </div>
      <div className="absolute bottom-4 left-4 z-10 flex gap-2 rounded-md border border-obsidian-line bg-obsidian-panel/95 px-3 py-2 text-xs text-obsidian-faint">
        {Object.entries(groupColors).map(([group, color]) => (
          <span key={group} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
            {group}
          </span>
        ))}
      </div>
      <div ref={containerRef} className="h-full w-full" />
    </main>
  );
}
