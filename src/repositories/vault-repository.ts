import { mockVaultSnapshot } from "@/data/mock-vault";
import type { NoteDocument, SearchResult, VaultSnapshot } from "@/domain/vault";

export interface VaultRepository {
  getSnapshot(): Promise<VaultSnapshot>;
  getNote(noteId: string): Promise<NoteDocument | null>;
  searchNotes(query: string): Promise<SearchResult[]>;
}

export class MockVaultRepository implements VaultRepository {
  async getSnapshot(): Promise<VaultSnapshot> {
    return structuredClone(mockVaultSnapshot);
  }

  async getNote(noteId: string): Promise<NoteDocument | null> {
    return structuredClone(mockVaultSnapshot.notes.find((note) => note.id === noteId) ?? null);
  }

  async searchNotes(query: string): Promise<SearchResult[]> {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return mockVaultSnapshot.notes
      .filter((note) => {
        const searchableText = `${note.title} ${note.tags.join(" ")} ${note.content}`.toLowerCase();
        return searchableText.includes(normalizedQuery);
      })
      .map((note) => ({
        noteId: note.id,
        title: note.title,
        excerpt: note.content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 180),
        tags: note.tags,
        updatedAt: note.updatedAt,
      }));
  }
}
