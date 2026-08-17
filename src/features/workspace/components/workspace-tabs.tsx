"use client";

import { FileText, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

export function WorkspaceTabs() {
  const tabs = useWorkspaceStore((state) => state.tabs);
  const activeNoteId = useWorkspaceStore((state) => state.activeNoteId);
  const openNote = useWorkspaceStore((state) => state.openNote);
  const closeTab = useWorkspaceStore((state) => state.closeTab);

  return (
    <div className="flex h-10 items-end overflow-x-auto border-b border-obsidian-line bg-obsidian-muted px-1">
      {tabs.map((tab) => (
        <div
          key={tab.noteId}
          className={cn(
            "flex h-9 min-w-36 max-w-56 items-center gap-2 border-r border-obsidian-line px-2 text-sm text-obsidian-faint",
            activeNoteId === tab.noteId && "bg-obsidian-base text-obsidian-text shadow-panel",
          )}
        >
          <button className="flex min-w-0 flex-1 items-center gap-2 text-left" onClick={() => openNote(tab.noteId)} type="button">
            <FileText className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{tab.title}</span>
          </button>
          <Button
            aria-label={`Close ${tab.title}`}
            title={`Close ${tab.title}`}
            className="h-6 w-6 shrink-0 px-0"
            onClick={() => closeTab(tab.noteId)}
          >
            <X className="h-3.5 w-3.5" />
          </Button>
        </div>
      ))}
    </div>
  );
}
