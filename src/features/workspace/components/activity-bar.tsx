"use client";

import { Binary, Blocks, CalendarDays, Copy, FileSearch, GitFork, ListTree, Terminal, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspaceStore, type WorkspaceView } from "@/stores/workspace-store";
import { cn } from "@/lib/utils";

const primaryActions: Array<{ view?: WorkspaceView; label: string; icon: LucideIcon; showTooltip?: boolean }> = [
  { label: "新建数据库", icon: ListTree },
  { view: "search", label: "打开快速切换", icon: FileSearch },
  { view: "graph", label: "查看关系图谱", icon: GitFork },
  { label: "新建白板", icon: Blocks },
  { label: "打开/创建今天的日记", icon: CalendarDays },
  { label: "插入模板", icon: Copy },
  { label: "打开命令面板", icon: Terminal },
  { label: "未命名", icon: Binary, showTooltip: false },
];

export function ActivityBar() {
  const activeView = useWorkspaceStore((state) => state.activeView);
  const setActiveView = useWorkspaceStore((state) => state.setActiveView);

  return (
    <aside className="flex w-12 shrink-0 flex-col items-center border-r border-obsidian-line bg-obsidian-sidebar py-2">
      <div className="flex flex-col gap-2">
        {primaryActions.map((action) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.label}
              aria-label={action.label}
              className={cn(
                "group relative h-6 w-6 overflow-visible rounded-[4px] px-0 text-obsidian-dim hover:bg-transparent hover:text-obsidian-soft",
                action.view && activeView === action.view && "text-obsidian-soft",
              )}
              onClick={() => action.view && setActiveView(action.view)}
            >
              <Icon className="h-[17px] w-[17px]" strokeWidth={2.1} />
              {action.showTooltip !== false && (
                <span
                  className={cn(
                    "pointer-events-none absolute left-[calc(100%+14px)] top-1/2 z-50 -translate-y-1/2 whitespace-nowrap rounded-md bg-black px-3 py-1.5 text-[15px] font-bold text-white opacity-0 shadow-xl transition-opacity delay-150 group-hover:opacity-100",
                    "before:absolute before:-left-1 before:top-1/2 before:h-2 before:w-2 before:-translate-y-1/2 before:rotate-45 before:bg-black",
                  )}
                  role="tooltip"
                >
                  {action.label}
                </span>
              )}
            </Button>
          );
        })}
      </div>
    </aside>
  );
}
