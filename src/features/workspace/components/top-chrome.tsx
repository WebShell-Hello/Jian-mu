"use client";

import { Bookmark, ChevronDown, Folder, PanelLeft, PanelRight, Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

interface TopChromeProps {
  sidebarWidth: number;
}

interface TooltipIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  tooltip: string;
  tooltipAlign?: "center" | "left" | "right";
}

function TooltipIconButton({ children, className, tooltip, tooltipAlign = "center", ...props }: TooltipIconButtonProps) {
  return (
    <Button
      aria-label={tooltip}
      className={cn("group relative overflow-visible", className)}
      {...props}
    >
      {children}
      <span
        className={cn(
          "pointer-events-none absolute top-[calc(100%+9px)] z-50 whitespace-nowrap rounded-md bg-black px-3 py-1.5 text-[15px] font-bold text-white opacity-0 shadow-xl transition-opacity delay-150 group-hover:opacity-100",
          "before:absolute before:-top-1 before:h-2 before:w-2 before:rotate-45 before:bg-black",
          tooltipAlign === "center" && "left-1/2 -translate-x-1/2 before:left-1/2 before:-translate-x-1/2",
          tooltipAlign === "left" && "left-0 before:left-5",
          tooltipAlign === "right" && "right-0 before:right-5",
        )}
        role="tooltip"
      >
        {tooltip}
      </span>
    </Button>
  );
}

export function TopChrome({ sidebarWidth }: TopChromeProps) {
  const tabs = useWorkspaceStore((state) => state.tabs);
  const activeNoteId = useWorkspaceStore((state) => state.activeNoteId);
  const closeTab = useWorkspaceStore((state) => state.closeTab);
  const setActiveView = useWorkspaceStore((state) => state.setActiveView);
  const leftSidebarOpen = useWorkspaceStore((state) => state.leftSidebarOpen);
  const setLeftSidebarOpen = useWorkspaceStore((state) => state.setLeftSidebarOpen);
  const activeTab = activeNoteId ? tabs.find((tab) => tab.noteId === activeNoteId) : tabs[0];

  return (
    <header className="flex h-[42px] shrink-0 border-b border-obsidian-line bg-obsidian-topbar text-obsidian-faint">
      <div className="flex h-full w-12 shrink-0 items-center justify-center">
        <TooltipIconButton tooltip="文件列表" tooltipAlign="left" className="h-7 w-9 rounded-lg bg-obsidian-raised px-0 text-obsidian-soft">
          <Folder className="h-[18px] w-[18px]" />
        </TooltipIconButton>
      </div>
      <div className="flex h-full shrink-0 items-center gap-4 px-2" style={{ width: sidebarWidth }}>
        <TooltipIconButton tooltip="搜索" className="h-7 w-7 px-0 text-obsidian-dim" onClick={() => setActiveView("search")}>
          <Search className="h-[18px] w-[18px]" />
        </TooltipIconButton>
        <TooltipIconButton tooltip="书签" className="h-7 w-7 px-0 text-obsidian-dim">
          <Bookmark className="h-[18px] w-[18px]" />
        </TooltipIconButton>
        <div className="ml-auto">
          <TooltipIconButton
            tooltip="收起"
            className="h-7 w-7 px-0 text-obsidian-dim"
            onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
          >
            <PanelLeft className="h-[18px] w-[18px]" />
          </TooltipIconButton>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 items-stretch">
        <div className="flex h-full w-[218px] items-center gap-2 rounded-br-md rounded-tr-md bg-obsidian-muted pl-3 pr-2 text-[15px] font-semibold text-obsidian-soft">
          <span className="min-w-0 flex-1 truncate">{activeTab?.title ?? "新标签页"}</span>
          <TooltipIconButton tooltip="关闭" className="h-7 w-7 px-0 text-obsidian-dim" onClick={() => activeTab && closeTab(activeTab.noteId)}>
            <X className="h-[17px] w-[17px]" />
          </TooltipIconButton>
        </div>
        <TooltipIconButton tooltip="新标签页" className="ml-2 h-full w-9 rounded-none px-0 text-obsidian-dim">
          <Plus className="h-[18px] w-[18px]" />
        </TooltipIconButton>
        <div className="ml-auto flex items-center gap-3 px-4">
          <TooltipIconButton tooltip="标签列表" className="h-7 w-7 px-0 text-obsidian-dim">
            <ChevronDown className="h-[17px] w-[17px]" />
          </TooltipIconButton>
          <TooltipIconButton tooltip="右侧边栏" tooltipAlign="right" className="h-7 w-7 px-0 text-obsidian-dim">
            <PanelRight className="h-[18px] w-[18px]" />
          </TooltipIconButton>
        </div>
      </div>
    </header>
  );
}
