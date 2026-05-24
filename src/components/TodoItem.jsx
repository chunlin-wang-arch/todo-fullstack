import { useEffect, useRef, useState } from 'react';
import { formatDue, formatPriority } from '../utils/todo';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  function saveEdit() {
    const nextTitle = draft.trim();
    if (!nextTitle) {
      setDraft(todo.title);
      setIsEditing(false);
      return;
    }
    onEdit(todo.id, nextTitle);
    setIsEditing(false);
  }

  function confirmDelete() {
    if (window.confirm(`确认删除“${todo.title}”？`)) {
      onDelete(todo.id);
    }
  }

  const priorityClass =
    todo.priority === 'high'
      ? 'bg-red-50 text-danger'
      : todo.priority === 'low'
        ? 'bg-slate-100 text-muted'
        : 'bg-amber-50 text-warning';

  return (
    <article
      className={`task-row ${todo.completed ? 'task-row-done' : 'bg-surface'}`}
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        title={todo.completed ? '标记为未完成' : '标记完成'}
        className={`check-button h-5 w-5 ${
          todo.completed
            ? 'border-success bg-success text-white'
            : 'border-[var(--todo-border-strong)] bg-surface text-transparent hover:border-accent'
        }`}
      >
        ✓
      </button>

      <div className="min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={saveEdit}
            onKeyDown={(event) => {
              if (event.key === 'Enter') saveEdit();
              if (event.key === 'Escape') {
                setDraft(todo.title);
                setIsEditing(false);
              }
            }}
            className="control-field h-9 w-full px-2"
          />
        ) : (
          <button
            type="button"
            onDoubleClick={() => setIsEditing(true)}
            className={`block w-full text-left font-medium sm:truncate ${
              todo.completed ? 'text-muted line-through opacity-60' : 'text-ink'
            }`}
            title="双击编辑"
          >
            {todo.title}
          </button>
        )}

        <div className="mt-1 flex flex-wrap gap-2 text-xs text-subtle">
          <span>创建 {new Date(todo.createdAt).toLocaleDateString('zh-CN')}</span>
          <span>{formatDue(todo.due)}</span>
          <span className={`rounded-full px-2 py-0.5 font-mono ${priorityClass}`}>
            {formatPriority(todo.priority)}优先
          </span>
        </div>
      </div>

      <span
        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
          todo.completed ? 'bg-green-50 text-success' : todo.due === 'today' ? 'bg-accentSoft text-accent' : 'bg-raised text-muted'
        }`}
      >
        {todo.completed ? '完成' : todo.due === 'today' ? '今日' : '稍后'}
      </span>

      <button
        type="button"
        onClick={confirmDelete}
        className="delete-button"
      >
        删除
      </button>
    </article>
  );
}
