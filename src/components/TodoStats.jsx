import React from 'react';
import { useRecoilValue } from 'recoil';
import { todoStatsState } from '../state/todoState';

export default function TodoStats() {
  const { total, completed, pending, percent } = useRecoilValue(todoStatsState);

  return (
    <div style={styles.box}>
      <p>Total: {total}</p>
      <p>Completed: {completed}</p>
      <p>Pending: {pending}</p>
      <p>Progress: {percent.toFixed(1)}%</p>
    </div>
  );
}

const styles = {
  box: {
    border: '1px solid #ccc',
    borderRadius: 8,
    padding: 10,
    background: '#f9f9f9',
    marginBottom: 20,
  },
};
