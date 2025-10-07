import React, { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../state/todoState';

let id = 0;
const getId = () => id++;

export default function TodoInput() {
  const [text, setText] = useState('');
  const setTodoList = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (!text.trim()) return;
    setTodoList(oldList => [
      ...oldList,
      { id: getId(), text: text.trim(), completed: false },
    ]);
    setText('');
  };

  return (
    <div style={styles.inputBox}>
      <input
        style={styles.input}
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task..."
      />
      <button style={styles.btn} onClick={addTodo}>Add</button>
    </div>
  );
}

const styles = {
  inputBox: { display: 'flex', gap: 10, marginBottom: 20 },
  input: { flex: 1, padding: 8, fontSize: 16, borderRadius: 6, border: '1px solid #ccc' },
  btn: { padding: '8px 16px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: 6 }
};
