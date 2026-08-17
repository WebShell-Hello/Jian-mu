"use client";

import { useEffect, useState } from "react";
import { ActivityBar } from "@/features/workspace/components/activity-bar";
import { EditorPane } from "@/features/workspace/components/editor-pane";
import { FileExplorer } from "@/features/workspace/components/file-explorer";
import { RightSidebar } from "@/features/workspace/components/right-sidebar";
import { GraphView } from "@/features/graph/components/graph-view";
import { SearchPanel } from "@/features/search/components/search-panel";
import { SettingsModal } from "@/features/settings/components/settings-modal";
import { StatusBar } from "@/features/workspace/components/status-bar";
import { TopChrome } from "@/features/workspace/components/top-chrome";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

const MIN_LEFT_WIDTH = 220;
const MAX_LEFT_WIDTH = 420;

export function AppShell() {
  const [leftWidth, setLeftWidth] = useState(325);
  const [isResizingLeft, setIsResizingLeft] = useState(false);
  const loadVault = useWorkspaceStore((state) => state.loadVault);
  const isReady = useWorkspaceStore((state) => state.isReady);
  const theme = useWorkspaceStore((state) => state.theme);
  const activeView = useWorkspaceStore((state) => state.activeView);
  const leftSidebarOpen = useWorkspaceStore((state) => state.leftSidebarOpen);
  const rightSidebarOpen = useWorkspaceStore((state) => state.rightSidebarOpen);

  useEffect(() => {
    void loadVault();
  }, [loadVault]);

  useEffect(() => {
    if (!isResizingLeft) {
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      setLeftWidth(Math.min(MAX_LEFT_WIDTH, Math.max(MIN_LEFT_WIDTH, event.clientX - 48)));
    };

    const onPointerUp = () => setIsResizingLeft(false);

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [isResizingLeft]);

  const renderWorkspace = () => {
    if (activeView === "search") {
      return <SearchPanel />;
    }

    if (activeView === "graph") {
      return <GraphView />;
    }

    return <EditorPane />;
  };

  return (
    <div className={cn(theme === "dark" && "dark")}>
      <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-obsidian-base text-obsidian-text">
        <TopChrome sidebarWidth={leftSidebarOpen ? leftWidth : 0} />
        <div className="flex min-h-0 flex-1">
          <ActivityBar />
          {leftSidebarOpen && (
            <div className="relative shrink-0" style={{ width: leftWidth }}>
              <FileExplorer />
              <button
                aria-label="Resize left sidebar"
                className="absolute right-0 top-0 h-full w-1 cursor-col-resize bg-transparent hover:bg-obsidian-accent/40"
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setIsResizingLeft(true);
                }}
                type="button"
              />
            </div>
          )}
          {isReady ? renderWorkspace() : <main className="flex flex-1 items-center justify-center text-sm text-obsidian-faint">Loading vault...</main>}
          {rightSidebarOpen && activeView === "editor" && <RightSidebar />}
        </div>
        <StatusBar />
        <SettingsModal />
      </div>
    </div>
  );
}
