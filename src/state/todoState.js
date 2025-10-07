import { atom, selector } from 'recoil';

// 1️⃣ Atom: holds list of todos
export const todoListState = atom({
  key: 'todoListState',
  default: [], // [{id, text, completed}]
});

// 2️⃣ Atom: for filtering (All / Completed / Incomplete)
export const filterState = atom({
  key: 'filterState',
  default: 'All',
});

// 3️⃣ Selector: filtered list based on filterState
export const filteredTodoListState = selector({
  key: 'filteredTodoListState',
  get: ({ get }) => {
    const filter = get(filterState);
    const list = get(todoListState);

    switch (filter) {
      case 'Completed':
        return list.filter(item => item.completed);
      case 'Incomplete':
        return list.filter(item => !item.completed);
      default:
        return list;
    }
  },
});

// 4️⃣ Selector: derived stats
export const todoStatsState = selector({
  key: 'todoStatsState',
  get: ({ get }) => {
    const list = get(todoListState);
    const total = list.length;
    const completed = list.filter(item => item.completed).length;
    const pending = total - completed;
    const percent = total === 0 ? 0 : (completed / total) * 100;

    return { total, completed, pending, percent };
  },
});
