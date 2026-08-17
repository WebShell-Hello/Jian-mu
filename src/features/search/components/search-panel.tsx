"use client";

import { FileSearch, Search } from "lucide-react";
import { useWorkspaceStore } from "@/stores/workspace-store";

export function SearchPanel() {
  const searchQuery = useWorkspaceStore((state) => state.searchQuery);
  const searchResults = useWorkspaceStore((state) => state.searchResults);
  const searchNotes = useWorkspaceStore((state) => state.search);
  const openNote = useWorkspaceStore((state) => state.openNote);

  return (
    <main className="flex min-w-0 flex-1 flex-col bg-obsidian-base">
      <div className="flex h-10 items-center border-b border-obsidian-line bg-obsidian-muted px-3">
        <div className="relative w-full max-w-xl">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-obsidian-faint" />
          <input
            autoFocus
            className="h-7 w-full rounded-md border border-obsidian-line bg-obsidian-panel pl-8 pr-3 text-sm text-obsidian-text outline-none focus:border-obsidian-accent"
            onChange={(event) => void searchNotes(event.target.value)}
            placeholder="Search notes"
            value={searchQuery}
          />
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 flex items-center gap-2 text-sm text-obsidian-faint">
            <FileSearch className="h-4 w-4" />
            <span>{searchQuery ? `${searchResults.length} results` : "Type to search across the vault"}</span>
          </div>
          <div className="space-y-2">
            {searchResults.map((result) => (
              <button
                key={result.noteId}
                className="block w-full rounded-md border border-obsidian-line bg-obsidian-panel p-4 text-left hover:bg-obsidian-raised"
                onClick={() => openNote(result.noteId)}
                type="button"
              >
                <div className="mb-2 flex items-center justify-between gap-4">
                  <h2 className="truncate text-sm font-semibold text-obsidian-text">{result.title}</h2>
                  <span className="shrink-0 text-xs text-obsidian-faint">{new Date(result.updatedAt).toLocaleDateString()}</span>
                </div>
                <p className="line-clamp-2 text-sm leading-6 text-obsidian-faint">{result.excerpt}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.tags.map((tag) => (
                    <span key={tag} className="rounded bg-obsidian-muted px-2 py-1 text-xs text-obsidian-faint">
                      #{tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
