import { useState } from 'react';

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [due, setDue] = useState('today');

  function handleSubmit(event) {
    event.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) return;
    onAdd(nextTitle, { priority, due });
    setTitle('');
    setPriority('medium');
    setDue('today');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-todo border border-border bg-surface/78 p-3 shadow-[0_1px_0_rgba(23,23,23,0.025)] sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
    >
      <label className="min-w-0">
        <span className="sr-only">新增任务</span>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="添加任务，按 Enter 保存"
          className="control-field h-11 w-full bg-surface/70"
        />
      </label>

      <label className="flex items-center gap-2 text-sm text-muted">
        <span className="shrink-0">优先级</span>
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="control-field"
        >
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
      </label>

      <label className="flex items-center gap-2 text-sm text-muted">
        <span className="shrink-0">时间</span>
        <select
          value={due}
          onChange={(event) => setDue(event.target.value)}
          className="control-field"
        >
          <option value="today">今天</option>
          <option value="upcoming">稍后</option>
        </select>
      </label>

      <button
        type="submit"
        className="primary-button"
      >
        新增
      </button>
    </form>
  );
}
