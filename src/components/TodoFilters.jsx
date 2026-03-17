function TodoFilters({ filter, onFilterChange, activeCount }) {
  return (
    <div>
      <span>Осталось: {activeCount}</span>

      <button onClick={() => onFilterChange('all')}>Все</button>
      <button onClick={() => onFilterChange('active')}>Активные</button>
      <button onClick={() => onFilterChange('completed')}>Выполненные</button>
    </div>
  );
}

export default TodoFilters;