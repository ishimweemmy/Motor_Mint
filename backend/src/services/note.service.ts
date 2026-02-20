import { NotFoundError } from '../utils/errors';
import { Note, NoteRepository } from '../repositories/note.repository';

export interface CreateNoteInput {
  title: string;
  content: string;
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
}

export class NoteService {
  private noteRepository = new NoteRepository();

  async getNotes(): Promise<Note[]> {
    return this.noteRepository.findMany();
  }

  async getNoteById(id: string): Promise<Note> {
    const note = await this.noteRepository.findById(id);
    if (!note) {
      throw new NotFoundError('Note not found');
    }

    return note;
  }

  async createNote(input: CreateNoteInput): Promise<Note> {
    return this.noteRepository.create(input);
  }

  async updateNote(id: string, input: UpdateNoteInput): Promise<Note> {
    return this.noteRepository.update(id, input);
  }

  async deleteNote(id: string): Promise<void> {
    await this.noteRepository.delete(id);
  }
}
