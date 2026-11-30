import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import BookList from './src/screens/BookList';
import BookForm from './src/screens/BookForm';
import { COLORS } from './src/config';

export default function App() {
  // screen: 'list' | 'form'; selected: livro em edição (null = novo)
  const [screen, setScreen] = useState('list');
  const [selected, setSelected] = useState(null);
  const [listKey, setListKey] = useState(0); // força recarregar a lista

  const openForm = (book = null) => { setSelected(book); setScreen('form'); };
  const backToList = (reload) => {
    if (reload) setListKey((k) => k + 1);
    setScreen('list');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {screen === 'list' ? (
        <BookList key={listKey} onNew={() => openForm()} onEdit={openForm} />
      ) : (
        <BookForm book={selected} onDone={() => backToList(true)} onCancel={() => backToList(false)} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg, paddingTop: StatusBar.currentHeight || 0 },
});
