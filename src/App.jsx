import { useMemo, useState } from 'react';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { createTodo, filterTodos, getSeedTodos, getStats, groupTodos, sortTodos } from './utils/todo';

const STORAGE_KEY = 'focus-todo.tasks.v1';

export default function App() {
  const [todos, setTodos] = useLocalStorage(STORAGE_KEY, getSeedTodos());
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('created-desc');
  const [search, setSearch] = useState('');

  const stats = useMemo(() => getStats(todos), [todos]);
  const visibleTodos = useMemo(() => sortTodos(filterTodos(todos, filter, search), sort), [todos, filter, search, sort]);
  const groups = useMemo(() => groupTodos(visibleTodos), [visibleTodos]);

  function addTodo(title, options) {
    setTodos((current) => [createTodo(title, options), ...current]);
  }

  function toggleTodo(id) {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed, updatedAt: new Date().toISOString() } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  }

  function editTodo(id, title) {
    setTodos((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, title, updatedAt: new Date().toISOString() } : todo)),
    );
  }

  return (
    <div className="app-backdrop min-h-screen text-ink">
      <div className="shell-frame">
        <aside className="sidebar-panel">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold">
              <span className="brand-mark">T</span>
              Focus Todo
            </div>
            <span className="font-mono text-xs text-subtle">{stats.active}</span>
          </div>

          <nav className="grid gap-1 text-sm">
            {[
              ['all', '全部任务', stats.total],
              ['active', '未完成', stats.active],
              ['today', '今日', todos.filter((todo) => !todo.completed && todo.due === 'today').length],
              ['completed', '已完成', stats.completed],
              ['priority', '高优先', stats.high],
            ].map(([value, label, count]) => (
              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`nav-button ${filter === value ? 'nav-button-active' : 'nav-button-idle'}`}
              >
                <span>{label}</span>
                <span className="font-mono text-xs">{count}</span>
              </button>
            ))}
          </nav>
        </aside>

        <main className="main-stage">
          <header className="mb-5 grid gap-4 rounded-todo border border-border bg-surface/80 p-4 sm:grid-cols-[1fr_auto] sm:items-end lg:p-5">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-subtle">Responsive local todo</p>
              <h1 className="text-[28px] font-semibold leading-tight text-ink sm:text-[36px]">今日任务台</h1>
              <p className="mt-2 max-w-2xl text-sm text-muted">
                新增、双击编辑、确认删除、完成切换、筛选排序都会保存在 localStorage。
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs text-subtle">
              <span className="stat-pill">全部 {stats.total}</span>
              <span className="stat-pill">未完 {stats.active}</span>
              <span className="stat-pill">完成 {stats.completed}</span>
            </div>
          </header>

          <div className="grid gap-4">
            <AddTodo onAdd={addTodo} />
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              sort={sort}
              onSortChange={setSort}
              search={search}
              onSearchChange={setSearch}
              stats={stats}
            />
            <TodoList groups={groups} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
          </div>
        </main>
      </div>
    </div>
  );
}
