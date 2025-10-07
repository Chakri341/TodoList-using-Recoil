import React from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilter from './components/TodoFilter';
import TodoStats from './components/TodoStats';

export default function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📝 Recoil Todo List</h1>
      <TodoInput />
      <TodoFilter />
      <TodoStats />
      <TodoList />
    </div>
  );
}

const styles = {
  container: { maxWidth: 500, margin: '50px auto', padding: 20, borderRadius: 10, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' },
  title: { textAlign: 'center', marginBottom: 20 },
};
