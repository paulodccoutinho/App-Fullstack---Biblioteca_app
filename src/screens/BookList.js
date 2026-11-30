import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert, FlatList, Platform, Pressable, RefreshControl, StyleSheet, Text, View, ActivityIndicator,
} from 'react-native';
import { deleteBook, listBooks } from '../api';
import { COLORS, STATUS } from '../config';

const FILTERS = [{ key: 'todos', label: 'Todos' }, ...Object.entries(STATUS).map(([key, v]) => ({ key, label: v.label }))];

const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

export default function BookList({ onNew, onEdit }) {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState('todos');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      setBooks(await listBooks());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const confirmDelete = (book) => {
    const remove = async () => {
      try {
        await deleteBook(book._id);
        setBooks((prev) => prev.filter((b) => b._id !== book._id));
      } catch (e) {
        Alert.alert('Erro', e.message);
      }
    };
    if (Platform.OS === 'web') {
      if (window.confirm(`Excluir "${book.title}"?`)) remove();
      return;
    }
    Alert.alert('Excluir livro', `Excluir "${book.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: remove },
    ]);
  };

  const visible = filter === 'todos' ? books : books.filter((b) => b.status === filter);

  const renderItem = ({ item }) => {
    const st = STATUS[item.status];
    return (
      <Pressable style={styles.card} onPress={() => onEdit(item)}>
        <View style={[styles.spine, { backgroundColor: st.color }]} />
        <View style={styles.cardBody}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.author}>{item.author} · {item.pages} págs.</Text>
          <View style={styles.row}>
            <View style={[styles.badge, { backgroundColor: st.bg }]}>
              <Text style={[styles.badgeText, { color: st.color }]}>{st.label}</Text>
            </View>
            <Text style={styles.stars}>{stars(item.rating)}</Text>
          </View>
        </View>
        <Pressable onPress={() => confirmDelete(item)} hitSlop={10} style={styles.delete}>
          <Text style={styles.deleteText}>Excluir</Text>
        </Pressable>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Minha biblioteca</Text>
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.key}
            onPress={() => setFilter(f.key)}
            style={[styles.chip, filter === f.key && styles.chipActive]}
          >
            <Text style={[styles.chipText, filter === f.key && styles.chipTextActive]}>{f.label}</Text>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={COLORS.primary} />
      ) : error ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>{error}</Text>
          <Pressable onPress={load}><Text style={styles.link}>Tentar de novo</Text></Pressable>
        </View>
      ) : (
        <FlatList
          data={visible}
          keyExtractor={(b) => b._id}
          renderItem={renderItem}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} />}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyText}>Nenhum livro aqui. Toque em "Novo livro" para cadastrar o primeiro.</Text>
            </View>
          }
        />
      )}

      <Pressable style={styles.fab} onPress={onNew}>
        <Text style={styles.fabText}>+ Novo livro</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  header: { fontSize: 28, fontWeight: '700', color: COLORS.ink, paddingHorizontal: 16, paddingTop: 16 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingTop: 12 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.card },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { color: COLORS.ink, fontSize: 14 },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  card: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 8, marginBottom: 12, overflow: 'hidden', borderWidth: 1, borderColor: COLORS.line },
  spine: { width: 8 },
  cardBody: { flex: 1, padding: 12 },
  title: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  author: { fontSize: 14, color: COLORS.muted, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 },
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  stars: { color: COLORS.star, fontSize: 15 },
  delete: { justifyContent: 'center', paddingHorizontal: 12 },
  deleteText: { color: COLORS.danger, fontWeight: '600', fontSize: 13 },
  empty: { alignItems: 'center', padding: 32 },
  emptyText: { color: COLORS.muted, textAlign: 'center', fontSize: 15 },
  link: { color: COLORS.primary, fontWeight: '600', marginTop: 12 },
  fab: { position: 'absolute', right: 16, bottom: 24, backgroundColor: COLORS.primary, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 28, elevation: 4 },
  fabText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
