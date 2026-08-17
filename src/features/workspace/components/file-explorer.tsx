"use client";

import { ArrowDownUp, ChevronDown, ChevronsUpDown, FilePenLine, FolderPlus, HelpCircle, PanelTop, Settings } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import type { VaultNode } from "@/domain/vault";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";
import { ContextMenu } from "./context-menu";

interface TreeNode extends VaultNode {
  children: TreeNode[];
}

function buildTree(nodes: VaultNode[]): TreeNode[] {
  const byId = new Map(nodes.map((node) => [node.id, { ...node, children: [] as TreeNode[] }]));
  const roots: TreeNode[] = [];

  for (const node of byId.values()) {
    if (node.parentId && byId.has(node.parentId)) {
      byId.get(node.parentId)?.children.push(node);
    } else {
      roots.push(node);
    }
  }

  const sortNodes = (items: TreeNode[]) => {
    items.sort((first, second) => first.order - second.order);
    items.forEach((item) => sortNodes(item.children));
  };

  sortNodes(roots);
  return roots;
}

export function FileExplorer() {
  const nodes = useWorkspaceStore((state) => state.nodes);
  const activeNoteId = useWorkspaceStore((state) => state.activeNoteId);
  const openNote = useWorkspaceStore((state) => state.openNote);
  const setSettingsOpen = useWorkspaceStore((state) => state.setSettingsOpen);
  const tree = useMemo(() => buildTree(nodes), [nodes]);
  const [collapsedFolderIds, setCollapsedFolderIds] = useState<Set<string>>(new Set(["folder-apple", "folder-knowledge", "folder-food"]));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; title: string } | null>(null);

  const toggleFolder = (folderId: string) => {
    setCollapsedFolderIds((current) => {
      const next = new Set(current);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const renderNode = (node: TreeNode, depth = 0) => {
    const isFolder = node.type === "folder";
    const isCollapsed = collapsedFolderIds.has(node.id);
    const isActive = activeNoteId === node.id;

    return (
      <div key={node.id}>
        <button
          className={cn(
            "group flex h-[29px] w-full items-center gap-1.5 rounded px-1.5 text-left text-[15px] font-semibold text-obsidian-faint hover:bg-obsidian-raised hover:text-obsidian-soft",
            isActive && "bg-obsidian-raised text-obsidian-text",
          )}
          style={{ paddingLeft: `${8 + depth * 14}px` }}
          onClick={() => (isFolder ? toggleFolder(node.id) : openNote(node.id))}
          onContextMenu={(event) => {
            event.preventDefault();
            setContextMenu({ x: event.clientX, y: event.clientY, title: node.title });
          }}
          type="button"
        >
          {isFolder ? (
            <>
              <ChevronDown className={cn("h-4 w-4 text-obsidian-dim transition", isCollapsed && "-rotate-90")} />
            </>
          ) : (
            <>
              <span className="w-4" />
            </>
          )}
          <span className="min-w-0 flex-1 truncate">{node.title}</span>
          {node.id === "note-untitled" && <span className="mr-2 text-[10px] font-bold tracking-[0.12em] text-obsidian-dim">BASE</span>}
        </button>
        {isFolder && !isCollapsed && node.children.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <section className="flex h-full flex-col border-r border-obsidian-line bg-obsidian-sidebar">
      <div className="flex h-10 items-center justify-end gap-4 px-3">
        <Button aria-label="New note" title="New note" className="h-6 w-6 rounded-[4px] px-0 text-obsidian-dim">
          <FilePenLine className="h-[17px] w-[17px]" />
        </Button>
        <Button aria-label="New folder" title="New folder" className="h-6 w-6 rounded-[4px] px-0 text-obsidian-dim">
          <FolderPlus className="h-[17px] w-[17px]" />
        </Button>
        <Button aria-label="Sort" title="Sort" className="h-6 w-6 rounded-[4px] px-0 text-obsidian-dim">
          <ArrowDownUp className="h-[17px] w-[17px]" />
        </Button>
        <Button aria-label="Collapse all" title="Collapse all" className="h-6 w-6 rounded-[4px] px-0 text-obsidian-dim">
          <PanelTop className="h-[17px] w-[17px]" />
        </Button>
        <Button aria-label="Close panel" title="Close panel" className="h-6 w-6 rounded-[4px] px-0 text-obsidian-dim">
          <ChevronsUpDown className="h-[17px] w-[17px]" />
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-4 py-2">{tree.map((node) => renderNode(node))}</div>
      <div className="flex h-12 items-center justify-between border-t border-obsidian-line px-4">
        <button className="flex min-w-0 items-center gap-2 text-sm font-bold text-obsidian-soft" type="button">
          <ChevronsUpDown className="h-4 w-4 text-obsidian-dim" />
          <span className="truncate">Documents</span>
        </button>
        <div className="flex items-center gap-3">
          <Button aria-label="Help" title="Help" className="h-6 w-6 px-0 text-obsidian-dim">
            <HelpCircle className="h-[17px] w-[17px]" />
          </Button>
          <Button aria-label="Settings" title="Settings" className="h-6 w-6 px-0 text-obsidian-dim" onClick={() => setSettingsOpen(true)}>
            <Settings className="h-[17px] w-[17px]" />
          </Button>
        </div>
      </div>
      <ContextMenu menu={contextMenu} onClose={() => setContextMenu(null)} />
    </section>
  );
}
