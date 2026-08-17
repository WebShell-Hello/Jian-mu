"use client";

import { CalendarClock, Hash, Link2, PanelRightClose } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorkspaceStore } from "@/stores/workspace-store";

export function RightSidebar() {
  const note = useWorkspaceStore((state) => (state.activeNoteId ? state.notesById[state.activeNoteId] : null));
  const notesById = useWorkspaceStore((state) => state.notesById);
  const openNote = useWorkspaceStore((state) => state.openNote);
  const setRightSidebarOpen = useWorkspaceStore((state) => state.setRightSidebarOpen);

  return (
    <aside className="flex h-full w-80 shrink-0 flex-col border-l border-obsidian-line bg-obsidian-panel">
      <div className="flex h-10 items-center justify-between border-b border-obsidian-line px-3">
        <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-obsidian-faint">Info</h2>
        <Button aria-label="Collapse right sidebar" title="Collapse right sidebar" className="h-7 w-7 px-0" onClick={() => setRightSidebarOpen(false)}>
          <PanelRightClose className="h-4 w-4" />
        </Button>
      </div>
      {note ? (
        <div className="min-h-0 flex-1 overflow-auto p-4">
          <section className="border-b border-obsidian-line pb-4">
            <h3 className="mb-3 text-sm font-semibold text-obsidian-text">Properties</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-obsidian-faint">
                <CalendarClock className="h-4 w-4" />
                <span>{new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(new Date(note.updatedAt))}</span>
              </div>
              <div className="flex items-center gap-2 text-obsidian-faint">
                <Hash className="h-4 w-4" />
                <span>{note.wordCount} words</span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {note.tags.map((tag) => (
                <span key={tag} className="rounded bg-obsidian-raised px-2 py-1 text-xs text-obsidian-faint">
                  #{tag}
                </span>
              ))}
            </div>
          </section>
          <section className="border-b border-obsidian-line py-4">
            <h3 className="mb-3 text-sm font-semibold text-obsidian-text">Outgoing Links</h3>
            <div className="space-y-1">
              {note.linkedNoteIds.map((noteId) => (
                <button
                  key={noteId}
                  className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-obsidian-faint hover:bg-obsidian-raised hover:text-obsidian-text"
                  onClick={() => openNote(noteId)}
                  type="button"
                >
                  <Link2 className="h-4 w-4" />
                  {notesById[noteId]?.title}
                </button>
              ))}
            </div>
          </section>
          <section className="py-4">
            <h3 className="mb-3 text-sm font-semibold text-obsidian-text">Backlinks</h3>
            <div className="space-y-1">
              {note.backlinkNoteIds.map((noteId) => (
                <button
                  key={noteId}
                  className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm text-obsidian-faint hover:bg-obsidian-raised hover:text-obsidian-text"
                  onClick={() => openNote(noteId)}
                  type="button"
                >
                  <Link2 className="h-4 w-4" />
                  {notesById[noteId]?.title}
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="p-4 text-sm text-obsidian-faint">No active note.</div>
      )}
    </aside>
  );
}
