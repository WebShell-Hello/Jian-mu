"use client";

import { create } from "zustand";
import type { KnowledgeGraphEdge, KnowledgeGraphNode, NoteDocument, SearchResult, ThemeMode, VaultNode } from "@/domain/vault";
import { vaultService } from "@/services/vault-service";

export type WorkspaceView = "editor" | "search" | "graph";

export interface WorkspaceTab {
  id: string;
  noteId: string;
  title: string;
}

interface WorkspaceState {
  nodes: VaultNode[];
  notesById: Record<string, NoteDocument>;
  graphNodes: KnowledgeGraphNode[];
  graphEdges: KnowledgeGraphEdge[];
  tabs: WorkspaceTab[];
  activeNoteId: string | null;
  activeView: WorkspaceView;
  searchQuery: string;
  searchResults: SearchResult[];
  theme: ThemeMode;
  leftSidebarOpen: boolean;
  rightSidebarOpen: boolean;
  settingsOpen: boolean;
  isReady: boolean;
  loadVault: () => Promise<void>;
  openNote: (noteId: string) => void;
  closeTab: (noteId: string) => void;
  setActiveView: (view: WorkspaceView) => void;
  search: (query: string) => Promise<void>;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setLeftSidebarOpen: (open: boolean) => void;
  setRightSidebarOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  nodes: [],
  notesById: {},
  graphNodes: [],
  graphEdges: [],
  tabs: [],
  activeNoteId: null,
  activeView: "editor",
  searchQuery: "",
  searchResults: [],
  theme: "dark",
  leftSidebarOpen: true,
  rightSidebarOpen: false,
  settingsOpen: false,
  isReady: false,
  loadVault: async () => {
    const snapshot = await vaultService.getInitialSnapshot();
    const notesById = Object.fromEntries(snapshot.notes.map((note) => [note.id, note]));

    set({
      nodes: snapshot.nodes,
      notesById,
      graphNodes: snapshot.graph.nodes,
      graphEdges: snapshot.graph.edges,
      tabs: [{ id: "new-tab", noteId: "new-tab", title: "新标签页" }],
      activeNoteId: null,
      isReady: true,
    });
  },
  openNote: (noteId) => {
    const note = get().notesById[noteId];
    if (!note) {
      return;
    }

    set((state) => ({
      tabs: state.tabs.some((tab) => tab.noteId === noteId)
        ? state.tabs
        : [...state.tabs, { id: noteId, noteId, title: note.title }],
      activeNoteId: noteId,
      activeView: "editor",
    }));
  },
  closeTab: (noteId) => {
    set((state) => {
      const tabs = state.tabs.filter((tab) => tab.noteId !== noteId);
      const closedActiveTab = state.activeNoteId === noteId;
      const nextActiveNoteId = closedActiveTab ? tabs.at(-1)?.noteId ?? null : state.activeNoteId;

      return {
        tabs,
        activeNoteId: nextActiveNoteId,
      activeView: "editor",
      };
    });
  },
  setActiveView: (view) => set({ activeView: view }),
  search: async (query) => {
    const searchResults = await vaultService.searchNotes(query);
    set({ searchQuery: query, searchResults, activeView: "search" });
  },
  toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
  setTheme: (theme) => set({ theme }),
  setLeftSidebarOpen: (open) => set({ leftSidebarOpen: open }),
  setRightSidebarOpen: (open) => set({ rightSidebarOpen: open }),
  setSettingsOpen: (open) => set({ settingsOpen: open }),
}));
