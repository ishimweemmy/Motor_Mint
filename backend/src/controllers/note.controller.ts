import { FastifyReply, FastifyRequest } from 'fastify';
import { NoteService } from '../services/note.service';
import { sendResponse } from '../utils/response';
import {
  createNoteSchema,
  deleteNoteSchema,
  getNoteSchema,
  updateNoteSchema,
} from '../validations/note.validation';

export class NoteController {
  private noteService = new NoteService();

  async getNotes(_request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
    const notes = await this.noteService.getNotes();
    return sendResponse(reply, 200, notes, 'Notes retrieved successfully');
  }

  async getNoteById(request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
    const { params } = getNoteSchema.parse({ params: request.params });
    const note = await this.noteService.getNoteById(params.id);
    return sendResponse(reply, 200, note, 'Note retrieved successfully');
  }

  async createNote(request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
    const { body } = createNoteSchema.parse({ body: request.body });
    const note = await this.noteService.createNote(body);
    return sendResponse(reply, 201, note, 'Note created successfully');
  }

  async updateNote(request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
    const { params, body } = updateNoteSchema.parse({
      params: request.params,
      body: request.body,
    });
    const note = await this.noteService.updateNote(params.id, body);
    return sendResponse(reply, 200, note, 'Note updated successfully');
  }

  async deleteNote(request: FastifyRequest, reply: FastifyReply): Promise<FastifyReply> {
    const { params } = deleteNoteSchema.parse({ params: request.params });
    await this.noteService.deleteNote(params.id);
    return sendResponse(reply, 200, null, 'Note deleted successfully');
  }
}
