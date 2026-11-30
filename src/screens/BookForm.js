import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { createBook, updateBook } from '../api';
import { COLORS, STATUS } from '../config';

export default function BookForm({ book, onDone, onCancel }) {
  const editing = !!book;
  const [title, setTitle] = useState(book?.title || '');
  const [author, setAuthor] = useState(book?.author || '');
  const [pages, setPages] = useState(book ? String(book.pages) : '');
  const [status, setStatus] = useState(book?.status || 'quero_ler');
  const [rating, setRating] = useState(book?.rating || 0);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!title.trim() || !author.trim()) return Alert.alert('Campos obrigatórios', 'Informe título e autor.');
    const n = parseInt(pages, 10);
    if (!n || n < 1) return Alert.alert('Páginas inválidas', 'Informe um número de páginas maior que 0.');

    const payload = { title: title.trim(), author: author.trim(), pages: n, status, rating };
    try {
      setSaving(true);
      if (editing) await updateBook(book._id, payload);
      else await createBook(payload);
      onDone();
    } catch (e) {
      Alert.alert('Erro ao salvar', e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled">
        <Text style={styles.header}>{editing ? 'Editar livro' : 'Novo livro'}</Text>

        <Text style={styles.label}>Título</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Ex.: Dom Casmurro" />

        <Text style={styles.label}>Autor</Text>
        <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="Ex.: Machado de Assis" />

        <Text style={styles.label}>Páginas</Text>
        <TextInput style={styles.input} value={pages} onChangeText={setPages} keyboardType="numeric" placeholder="Ex.: 256" />

        <Text style={styles.label}>Status</Text>
        <View style={styles.rowWrap}>
          {Object.entries(STATUS).map(([key, s]) => (
            <Pressable key={key} onPress={() => setStatus(key)} style={[styles.chip, status === key && { backgroundColor: s.color, borderColor: s.color }]}>
              <Text style={[styles.chipText, status === key && { color: '#fff', fontWeight: '600' }]}>{s.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Avaliação</Text>
        <View style={styles.rowWrap}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable key={n} onPress={() => setRating(n === rating ? 0 : n)}>
              <Text style={[styles.star, { color: n <= rating ? COLORS.star : COLORS.line }]}>★</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={[styles.save, saving && { opacity: 0.6 }]} onPress={save} disabled={saving}>
          <Text style={styles.saveText}>{saving ? 'Salvando...' : editing ? 'Salvar alterações' : 'Cadastrar livro'}</Text>
        </Pressable>
        <Pressable style={styles.cancel} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancelar</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { fontSize: 28, fontWeight: '700', color: COLORS.ink, marginBottom: 8 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.ink, marginTop: 16, marginBottom: 6 },
  input: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 8, padding: 12, fontSize: 16 },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.card },
  chipText: { color: COLORS.ink, fontSize: 14 },
  star: { fontSize: 36 },
  save: { backgroundColor: COLORS.primary, borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 28 },
  saveText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  cancel: { padding: 14, alignItems: 'center' },
  cancelText: { color: COLORS.muted, fontSize: 15 },
});
