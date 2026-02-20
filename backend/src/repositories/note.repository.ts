import { NotFoundError } from '../utils/errors';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

const notes: Map<string, Note> = new Map();

export class NoteRepository {
  async findMany(): Promise<Note[]> {
    return Array.from(notes.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async findById(id: string): Promise<Note | null> {
    return notes.get(id) || null;
  }

  async create(data: { title: string; content: string }): Promise<Note> {
    const note: Note = {
      id: `note_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      title: data.title,
      content: data.content,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    notes.set(note.id, note);
    return note;
  }

  async update(id: string, data: Partial<{ title: string; content: string }>): Promise<Note> {
    const existing = notes.get(id);
    if (!existing) {
      throw new NotFoundError('Note not found');
    }

    const updated: Note = {
      ...existing,
      ...data,
      updatedAt: new Date(),
    };

    notes.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    if (!notes.has(id)) {
      throw new NotFoundError('Note not found');
    }

    notes.delete(id);
  }
}
