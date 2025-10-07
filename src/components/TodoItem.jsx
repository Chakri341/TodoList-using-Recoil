import React from 'react';
import { useRecoilState } from 'recoil';
import { todoListState } from '../state/todoState';

export default function TodoItem({ item }) {
  const [todoList, setTodoList] = useRecoilState(todoListState);

  const toggleComplete = () => {
    const updatedList = todoList.map(todo =>
      todo.id === item.id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodoList(updatedList);
  };

  const deleteTodo = () => {
    const updatedList = todoList.filter(todo => todo.id !== item.id);
    setTodoList(updatedList);
  };

  return (
    <div style={styles.row}>
      <input type="checkbox" checked={item.completed} onChange={toggleComplete} />
      <span
        style={{
          ...styles.text,
          textDecoration: item.completed ? 'line-through' : 'none',
          color: item.completed ? '#777' : '#000',
        }}>
        {item.text}
      </span>
      <button style={styles.deleteBtn} onClick={deleteTodo}>❌</button>
    </div>
  );
}

const styles = {
  row: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 },
  text: { flex: 1, fontSize: 16 },
  deleteBtn: { border: 'none', background: 'transparent', cursor: 'pointer' },
};
