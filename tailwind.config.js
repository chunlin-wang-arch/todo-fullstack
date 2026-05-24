/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--todo-canvas)',
        surface: 'var(--todo-surface)',
        raised: 'var(--todo-surface-raised)',
        selected: 'var(--todo-surface-selected)',
        ink: 'var(--todo-ink)',
        muted: 'var(--todo-ink-muted)',
        subtle: 'var(--todo-ink-subtle)',
        border: 'var(--todo-border)',
        borderStrong: 'var(--todo-border-strong)',
        accent: 'var(--todo-accent)',
        accentSoft: 'var(--todo-accent-soft)',
        success: 'var(--todo-success)',
        warning: 'var(--todo-warning)',
        danger: 'var(--todo-danger)',
      },
      borderRadius: {
        todo: '8px',
      },
      boxShadow: {
        popover: 'var(--todo-shadow-popover)',
      },
      fontFamily: {
        sans: ['var(--todo-font-sans)'],
        mono: ['var(--todo-font-mono)'],
      },
    },
  },
  plugins: [],
};
