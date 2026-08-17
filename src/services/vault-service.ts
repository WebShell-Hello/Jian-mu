import type { NoteDocument, SearchResult, VaultSnapshot } from "@/domain/vault";
import { MockVaultRepository, type VaultRepository } from "@/repositories/vault-repository";

export class VaultService {
  constructor(private readonly repository: VaultRepository) {}

  getInitialSnapshot(): Promise<VaultSnapshot> {
    return this.repository.getSnapshot();
  }

  getNote(noteId: string): Promise<NoteDocument | null> {
    return this.repository.getNote(noteId);
  }

  searchNotes(query: string): Promise<SearchResult[]> {
    return this.repository.searchNotes(query);
  }
}

export const vaultService = new VaultService(new MockVaultRepository());
