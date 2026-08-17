"use client";

import { Copy, FilePenLine, FolderPlus, Star, Trash2 } from "lucide-react";
import { useEffect } from "react";

interface ContextMenuState {
  x: number;
  y: number;
  title: string;
}

interface ContextMenuProps {
  menu: ContextMenuState | null;
  onClose: () => void;
}

export function ContextMenu({ menu, onClose }: ContextMenuProps) {
  useEffect(() => {
    if (!menu) {
      return;
    }

    window.addEventListener("click", onClose);
    window.addEventListener("keydown", onClose);

    return () => {
      window.removeEventListener("click", onClose);
      window.removeEventListener("keydown", onClose);
    };
  }, [menu, onClose]);

  if (!menu) {
    return null;
  }

  const actions = [
    { label: "Rename", icon: FilePenLine },
    { label: "Duplicate", icon: Copy },
    { label: "New note in folder", icon: FolderPlus },
    { label: "Add to starred", icon: Star },
    { label: "Move to trash", icon: Trash2, danger: true },
  ];

  return (
    <div
      className="fixed z-50 w-52 rounded-md border border-obsidian-line bg-obsidian-panel p-1 shadow-2xl"
      style={{ left: menu.x, top: menu.y }}
      role="menu"
      aria-label={`Actions for ${menu.title}`}
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <button
            key={action.label}
            className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-obsidian-text hover:bg-obsidian-raised data-[danger=true]:text-red-400"
            data-danger={action.danger}
            type="button"
          >
            <Icon className="h-4 w-4" />
            {action.label}
          </button>
        );
      })}
    </div>
  );
}
