import { useState } from 'react';
import styles from './StockEditor.module.css';

interface Props {
  label: string;
  value: number;
  onSave: (value: number) => void;
  showLabel?: boolean;
  className?: string;
}

export function StockEditor({ label, value, onSave, showLabel = true, className }: Props) {
  const [local, setLocal] = useState(String(value));
  const [lastValue, setLastValue] = useState(value);

  if (value !== lastValue) {
    setLastValue(value);
    setLocal(String(value));
  }

  const commit = () => {
    const parsed = Math.max(0, Math.trunc(Number(local)));
    const next = Number.isFinite(parsed) ? parsed : 0;
    if (next !== value) onSave(next);
    setLocal(String(next));
  };

  return (
    <label className={[styles.wrap, className].filter(Boolean).join(' ')}>
      {showLabel && <span className={styles.label}>{label}</span>}
      <input
        type="number"
        min={0}
        step={1}
        inputMode="numeric"
        className={styles.input}
        value={local}
        aria-label={label}
        onChange={(e) => setLocal(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            (e.target as HTMLInputElement).blur();
          }
        }}
        onClick={(e) => e.stopPropagation()}
      />
    </label>
  );
}
