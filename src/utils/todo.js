export const FILTERS = [
  { value: 'all', label: '全部' },
  { value: 'active', label: '未完成' },
  { value: 'completed', label: '已完成' },
  { value: 'today', label: '今日' },
  { value: 'priority', label: '高优先' },
];

export const SORTS = [
  { value: 'created-desc', label: '最新创建' },
  { value: 'created-asc', label: '最早创建' },
  { value: 'priority-desc', label: '优先级' },
  { value: 'title-asc', label: '标题 A-Z' },
];

export const GROUPS = [
  { key: 'today', title: '今日任务', hint: '当前最需要推进的事项' },
  { key: 'upcoming', title: '稍后处理', hint: '计划中或等待合适时间' },
  { key: 'completed', title: '已完成', hint: '保留近期完成记录' },
];

const priorityWeight = {
  high: 3,
  medium: 2,
  low: 1,
};

export function createTodo(title, options = {}) {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    completed: false,
    priority: options.priority ?? 'medium',
    due: options.due ?? 'today',
    createdAt: now,
    updatedAt: now,
  };
}

export function getSeedTodos() {
  return [
    createTodo('梳理首页任务列表的移动端换行', { priority: 'high', due: 'today' }),
    createTodo('补齐删除确认和双击编辑交互', { priority: 'high', due: 'today' }),
    createTodo('检查 localStorage 刷新后是否保留数据', { priority: 'medium', due: 'today' }),
    createTodo('整理下一阶段筛选排序体验', { priority: 'low', due: 'upcoming' }),
  ];
}

export function filterTodos(todos, filter, search) {
  const keyword = search.trim().toLowerCase();

  return todos.filter((todo) => {
    const matchesKeyword = !keyword || todo.title.toLowerCase().includes(keyword);
    if (!matchesKeyword) return false;

    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    if (filter === 'today') return !todo.completed && todo.due === 'today';
    if (filter === 'priority') return !todo.completed && todo.priority === 'high';
    return true;
  });
}

export function sortTodos(todos, sort) {
  return [...todos].sort((a, b) => {
    if (sort === 'created-asc') return a.createdAt.localeCompare(b.createdAt);
    if (sort === 'priority-desc') return priorityWeight[b.priority] - priorityWeight[a.priority];
    if (sort === 'title-asc') return a.title.localeCompare(b.title, 'zh-CN');
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function groupTodos(todos) {
  return {
    today: todos.filter((todo) => !todo.completed && todo.due === 'today'),
    upcoming: todos.filter((todo) => !todo.completed && todo.due !== 'today'),
    completed: todos.filter((todo) => todo.completed),
  };
}

export function getStats(todos) {
  return {
    total: todos.length,
    active: todos.filter((todo) => !todo.completed).length,
    completed: todos.filter((todo) => todo.completed).length,
    high: todos.filter((todo) => !todo.completed && todo.priority === 'high').length,
  };
}

export function formatPriority(priority) {
  if (priority === 'high') return '高';
  if (priority === 'low') return '低';
  return '中';
}

export function formatDue(due) {
  return due === 'today' ? '今天' : '稍后';
}
