import TodoItem from './TodoItem';
import { GROUPS } from '../utils/todo';

export default function TodoList({ groups, onToggle, onDelete, onEdit }) {
  return (
    <div className="grid gap-4">
      {GROUPS.map((group) => {
        const items = groups[group.key] ?? [];

        return (
          <section key={group.key} className="task-section">
            <header className="flex min-h-12 items-center justify-between gap-3 border-b border-border bg-surface/80 px-4">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold text-ink">{group.title}</h2>
                <p className="hidden text-xs text-subtle sm:block">{group.hint}</p>
              </div>
              <span className="rounded-full bg-raised px-2.5 py-1 font-mono text-xs text-subtle">{items.length}</span>
            </header>

            {items.length > 0 ? (
              items.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onEdit={onEdit}
                />
              ))
            ) : (
              <div className="px-4 py-6 text-sm text-subtle">这一组暂时没有任务。</div>
            )}
          </section>
        );
      })}
    </div>
  );
}
