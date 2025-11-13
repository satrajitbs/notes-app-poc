import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/Note';

const NOTES_STORAGE_KEY = '@notes_app:notes';

export const StorageService = {
  async getNotes(): Promise<Note[]> {
    try {
      const notesJson = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
      return notesJson ? JSON.parse(notesJson) : [];
    } catch (error) {
      console.error('Error loading notes:', error);
      return [];
    }
  },

  async saveNotes(notes: Note[]): Promise<void> {
    try {
      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch (error) {
      console.error('Error saving notes:', error);
      throw error;
    }
  },

  async addNote(note: Note): Promise<void> {
    const notes = await this.getNotes();
    notes.unshift(note); // Add new note at the beginning
    await this.saveNotes(notes);
  },

  async updateNote(updatedNote: Note): Promise<void> {
    const notes = await this.getNotes();
    const index = notes.findIndex(note => note.id === updatedNote.id);
    if (index !== -1) {
      notes[index] = updatedNote;
      await this.saveNotes(notes);
    }
  },

  async deleteNote(noteId: string): Promise<void> {
    const notes = await this.getNotes();
    const filteredNotes = notes.filter(note => note.id !== noteId);
    await this.saveNotes(filteredNotes);
  },
};
