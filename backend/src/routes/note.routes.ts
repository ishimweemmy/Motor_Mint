import { FastifyInstance } from 'fastify';
import { NoteController } from '../controllers/note.controller';

export async function noteRoutes(fastify: FastifyInstance) {
  const controller = new NoteController();

  fastify.post('/', controller.createNote.bind(controller));
  fastify.get('/', controller.getNotes.bind(controller));
  fastify.get('/:id', controller.getNoteById.bind(controller));
  fastify.put('/:id', controller.updateNote.bind(controller));
  fastify.delete('/:id', controller.deleteNote.bind(controller));
}
