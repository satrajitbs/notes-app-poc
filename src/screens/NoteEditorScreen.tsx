import React, { useState, useLayoutEffect } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { Note } from '../types/Note';
import { StorageService } from '../utils/storage';

export default function NoteEditorScreen({ navigation, route }: any) {
  const existingNote: Note | null = route.params?.note || null;
  const [title, setTitle] = useState(existingNote?.title || '');
  const [content, setContent] = useState(existingNote?.content || '');

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, title, content]);

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Empty Note', 'Please add a title or content to save the note.');
      return;
    }

    const now = Date.now();

    if (existingNote) {
      // Update existing note
      const updatedNote: Note = {
        ...existingNote,
        title: title.trim(),
        content: content.trim(),
        updatedAt: now,
      };
      await StorageService.updateNote(updatedNote);
    } else {
      // Create new note
      const newNote: Note = {
        id: `note_${now}_${Math.random().toString(36).substr(2, 9)}`,
        title: title.trim(),
        content: content.trim(),
        createdAt: now,
        updatedAt: now,
      };
      await StorageService.addNote(newNote);
    }

    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}
    >
      <ScrollView style={styles.scrollView}>
        <TextInput
          style={styles.titleInput}
          placeholder="Note Title"
          placeholderTextColor="#999"
          value={title}
          onChangeText={setTitle}
          autoFocus={!existingNote}
        />
        <TextInput
          style={styles.contentInput}
          placeholder="Start writing your note..."
          placeholderTextColor="#999"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />
      </ScrollView>
      
      {/* Floating Save Button */}
      <TouchableOpacity
        style={styles.floatingSaveButton}
        onPress={handleSave}
        activeOpacity={0.8}
      >
        <Text style={styles.floatingSaveButtonText}>💾 Save Note</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  saveButton: {
    marginRight: 16,
  },
  saveButtonText: {
    color: '#4a90e2',
    fontSize: 16,
    fontWeight: '600',
  },
  titleInput: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    padding: 16,
    paddingTop: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  contentInput: {
    fontSize: 16,
    color: '#333',
    padding: 16,
    minHeight: 400,
    lineHeight: 24,
  },
  floatingSaveButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#4a90e2',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  floatingSaveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
