import { FILTERS, SORTS } from '../utils/todo';

export default function FilterBar({ filter, onFilterChange, sort, onSortChange, search, onSearchChange, stats }) {
  return (
    <section className="flex flex-col gap-3 rounded-todo border border-border bg-surface/70 p-3">
      <div className="grid gap-3 lg:grid-cols-[1fr_auto] lg:items-center">
        <label className="min-w-0">
          <span className="sr-only">搜索任务</span>
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="搜索任务"
            className="control-field w-full text-sm"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-muted">
          <span className="shrink-0">排序</span>
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="control-field min-w-36"
          >
            {SORTS.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => onFilterChange(item.value)}
              className={`chip-button ${filter === item.value ? 'chip-button-active' : 'chip-button-idle'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 text-xs text-subtle">
          <span className="rounded-full bg-raised px-2.5 py-1 font-mono">全部 {stats.total}</span>
          <span className="rounded-full bg-raised px-2.5 py-1 font-mono">未完成 {stats.active}</span>
          <span className="rounded-full bg-raised px-2.5 py-1 font-mono">高优先 {stats.high}</span>
        </div>
      </div>
    </section>
  );
}
