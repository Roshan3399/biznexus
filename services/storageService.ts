import type { User, SavedDraft, IdeaHistoryEntry, PitchHistoryEntry } from '../types';

class StorageService {
    private user: User | null = null;

    setUser(user: User | null) {
        this.user = user;
    }

    private getKey(key: string): string {
        if (!this.user) {
            // This case should ideally not happen for user-specific data
            console.warn("Storage service is being used without a logged-in user.");
            return `biznexus_anonymous_${key}`;
        }
        return `biznexus_${this.user.id}_${key}`;
    }

    // Generic item setter/getter for non-user-specific data like sidebar state
    setItem(key: string, value: string) {
        localStorage.setItem(key, value);
    }

    getItem(key: string): string | null {
        return localStorage.getItem(key);
    }

    // --- User-Specific Drafts ---
    getDrafts(): SavedDraft[] {
        const key = this.getKey('drafts');
        const draftsJson = localStorage.getItem(key);
        return draftsJson ? JSON.parse(draftsJson) : [];
    }

    addDraft(draft: SavedDraft) {
        const drafts = this.getDrafts();
        localStorage.setItem(this.getKey('drafts'), JSON.stringify([draft, ...drafts]));
    }
    
    // --- User-Specific Idea History ---
    getIdeaHistory(): IdeaHistoryEntry[] {
        const key = this.getKey('idea_history');
        const historyJson = localStorage.getItem(key);
        return historyJson ? JSON.parse(historyJson) : [];
    }

    addIdeaHistory(entry: IdeaHistoryEntry) {
        const history = this.getIdeaHistory();
        localStorage.setItem(this.getKey('idea_history'), JSON.stringify([entry, ...history]));
    }

    // --- User-Specific Pitch History ---
    getPitchHistory(): PitchHistoryEntry[] {
        const key = this.getKey('pitch_history');
        const historyJson = localStorage.getItem(key);
        return historyJson ? JSON.parse(historyJson) : [];
    }
    
    addPitchHistory(entry: PitchHistoryEntry) {
        const history = this.getPitchHistory();
        localStorage.setItem(this.getKey('pitch_history'), JSON.stringify([entry, ...history]));
    }
}

// Create a singleton instance
export const storageService = new StorageService();