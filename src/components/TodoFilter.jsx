import React from 'react';
import { useRecoilState } from 'recoil';
import { filterState } from '../state/todoState';

export default function TodoFilter() {
  const [filter, setFilter] = useRecoilState(filterState);
  const filters = ['All', 'Completed', 'Incomplete'];

  return (
    <div style={styles.container}>
      {filters.map(f => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          style={{
            ...styles.btn,
            backgroundColor: f === filter ? '#007bff' : '#eee',
            color: f === filter ? '#fff' : '#000',
          }}>
          {f}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: { display: 'flex', gap: 10, margin: '10px 0' },
  btn: { padding: '6px 14px', borderRadius: 6, border: 'none', cursor: 'pointer' },
};
