"use client";

import { useEffect, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  BriefcaseBusiness,
  CalendarDays,
  CircleUserRound,
  Command,
  FileSearch,
  Files,
  FolderCog,
  GitFork,
  History,
  KeyRound,
  Monitor,
  Palette,
  PanelsTopLeft,
  PenLine,
  RefreshCw,
  ScanSearch,
  Search,
  Share2,
  Terminal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SettingsPage, type SettingsPageId } from "@/features/settings/components/settings-pages";
import { cn } from "@/lib/utils";
import { useWorkspaceStore } from "@/stores/workspace-store";

interface SettingsNavigationItem {
  id: SettingsPageId;
  label: string;
  icon: LucideIcon;
}

const optionItems: SettingsNavigationItem[] = [
  { id: "about", label: "关于", icon: CircleUserRound },
  { id: "appearance", label: "外观", icon: Palette },
  { id: "interface", label: "界面", icon: Monitor },
  { id: "editor", label: "编辑器", icon: PenLine },
  { id: "files-links", label: "文件与链接", icon: FolderCog },
  { id: "hotkeys", label: "快捷键", icon: Command },
  { id: "keychain", label: "钥匙串", icon: KeyRound },
  { id: "core-plugins", label: "核心插件", icon: BriefcaseBusiness },
  { id: "community-plugins", label: "第三方插件", icon: Blocks },
];

const corePluginItems: SettingsNavigationItem[] = [
  { id: "canvas", label: "白板", icon: PanelsTopLeft },
  { id: "note-composer", label: "笔记重组", icon: GitFork },
  { id: "backlinks", label: "反向链接", icon: Share2 },
  { id: "quick-switcher", label: "快速切换", icon: FileSearch },
  { id: "command-palette", label: "命令面板", icon: Terminal },
  { id: "templates", label: "模板", icon: Files },
  { id: "daily-notes", label: "日记", icon: CalendarDays },
  { id: "sync", label: "同步", icon: RefreshCw },
  { id: "file-recovery", label: "文件恢复", icon: History },
  { id: "page-preview", label: "页面预览", icon: ScanSearch },
];

function NavigationSection({
  activePage,
  items,
  label,
  onSelect,
}: {
  activePage: SettingsPageId;
  items: SettingsNavigationItem[];
  label: string;
  onSelect: (item: SettingsNavigationItem) => void;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="mb-5">
      <div className="mb-1.5 px-2 text-xs font-semibold text-obsidian-dim">{label}</div>
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            aria-current={activePage === item.id ? "page" : undefined}
            className={cn(
              "mb-0.5 flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm text-obsidian-soft transition-colors hover:bg-obsidian-raised hover:text-obsidian-text",
              activePage === item.id && "bg-obsidian-raised font-medium text-obsidian-text",
            )}
            key={item.id}
            onClick={() => onSelect(item)}
            type="button"
          >
            <Icon className="h-4 w-4 shrink-0" strokeWidth={1.8} />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function SettingsModal() {
  const open = useWorkspaceStore((state) => state.settingsOpen);
  const setSettingsOpen = useWorkspaceStore((state) => state.setSettingsOpen);
  const [activePage, setActivePage] = useState<SettingsPageId>("about");
  const [activeLabel, setActiveLabel] = useState("关于");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      return;
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSettingsOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, setSettingsOpen]);

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredOptions = useMemo(
    () => optionItems.filter((item) => item.label.toLocaleLowerCase().includes(normalizedQuery)),
    [normalizedQuery],
  );
  const filteredCorePlugins = useMemo(
    () => corePluginItems.filter((item) => item.label.toLocaleLowerCase().includes(normalizedQuery)),
    [normalizedQuery],
  );

  if (!open) {
    return null;
  }

  const selectPage = (item: SettingsNavigationItem) => {
    setActivePage(item.id);
    setActiveLabel(item.label);
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-5">
      <section
        aria-label="设置"
        aria-modal="true"
        className="relative flex h-[min(760px,calc(100vh-40px))] w-[min(1120px,calc(100vw-40px))] overflow-hidden rounded-lg border border-obsidian-line bg-obsidian-base shadow-2xl"
        role="dialog"
      >
        <aside className="flex w-60 shrink-0 flex-col border-r border-obsidian-line bg-obsidian-panel">
          <div className="p-3 pb-2">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian-faint" />
              <input
                aria-label="搜索设置"
                className="h-9 w-full rounded-full border border-obsidian-line bg-obsidian-base pl-8 pr-3 text-sm text-obsidian-text outline-none placeholder:text-obsidian-dim focus:border-obsidian-accent"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索设置..."
                value={query}
              />
            </label>
          </div>

          <nav aria-label="设置页面" className="min-h-0 flex-1 overflow-y-auto px-3 pb-4 pt-2">
            <NavigationSection activePage={activePage} items={filteredOptions} label="选项" onSelect={selectPage} />
            <NavigationSection activePage={activePage} items={filteredCorePlugins} label="核心插件" onSelect={selectPage} />
            {filteredOptions.length === 0 && filteredCorePlugins.length === 0 ? (
              <p className="px-2 py-4 text-sm text-obsidian-faint">没有匹配的设置</p>
            ) : null}
          </nav>
        </aside>

        <main className="relative min-w-0 flex-1 overflow-y-auto">
          <Button
            aria-label="关闭设置"
            className="sticky right-3 top-3 z-10 float-right mr-3 mt-3 h-8 w-8 bg-obsidian-base/80 px-0 backdrop-blur"
            onClick={() => setSettingsOpen(false)}
            title="关闭设置"
          >
            <X className="h-4 w-4" />
          </Button>
          <div className="mx-auto w-full max-w-[820px] px-7 pb-12 pt-8">
            <SettingsPage pageId={activePage} pageLabel={activeLabel} />
          </div>
        </main>
      </section>
    </div>
  );
}
