import React from 'react';
import { useRecoilValue } from 'recoil';
import { filteredTodoListState } from '../state/todoState';
import TodoItem from './TodoItem';

export default function TodoList() {
  const todos = useRecoilValue(filteredTodoListState);

  return (
    <div>
      {todos.length === 0 ? (
        <p style={{ color: '#777' }}>No tasks found.</p>
      ) : (
        todos.map(todo => <TodoItem key={todo.id} item={todo} />)
      )}
    </div>
  );
}
