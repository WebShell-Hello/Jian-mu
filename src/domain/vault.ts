export type ThemeMode = "dark" | "light";

export type VaultNodeType = "folder" | "note";

export interface VaultNode {
  id: string;
  parentId: string | null;
  title: string;
  type: VaultNodeType;
  order: number;
  updatedAt: string;
}

export interface NoteDocument {
  id: string;
  title: string;
  folderId: string | null;
  content: string;
  tags: string[];
  aliases: string[];
  linkedNoteIds: string[];
  backlinkNoteIds: string[];
  wordCount: number;
  updatedAt: string;
}

export interface KnowledgeGraphNode {
  id: string;
  label: string;
  group: "core" | "project" | "reference" | "idea";
  x: number;
  y: number;
  size: number;
}

export interface KnowledgeGraphEdge {
  id: string;
  source: string;
  target: string;
}

export interface VaultSnapshot {
  nodes: VaultNode[];
  notes: NoteDocument[];
  graph: {
    nodes: KnowledgeGraphNode[];
    edges: KnowledgeGraphEdge[];
  };
}

export interface SearchResult {
  noteId: string;
  title: string;
  excerpt: string;
  tags: string[];
  updatedAt: string;
}
