import { useEffect, useEffectEvent, useRef, useState } from 'react';

interface SearchBoxProps {
  id: string;
  value: string;
  onSearch: (value: string) => void;
  ariaLabel?: string;
  placeholder?: string;
  delay?: number;
}

export function SearchBox({
  id,
  value,
  onSearch,
  ariaLabel,
  placeholder = 'Назва товару',
  delay = 400,
}: SearchBoxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    if (value !== draft.trim()) setDraft(value);
  }

  const emitSearch = useEffectEvent((next: string) => onSearch(next));

  useEffect(() => {
    const next = draft.trim();
    if (next === value) return;
    const timer = window.setTimeout(() => emitSearch(next), delay);
    return () => window.clearTimeout(timer);
  }, [draft, value, delay]);

  function handleClear() {
    setDraft('');
    if (value !== '') onSearch('');
    inputRef.current?.focus();
  }

  return (
    <div className="input-group">
      <input
        ref={inputRef}
        id={id}
        type="text"
        role="searchbox"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        className="form-control"
        placeholder={placeholder}
        aria-label={ariaLabel}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== 'Enter') return;
          e.preventDefault();
          const next = draft.trim();
          if (next !== value) onSearch(next);
        }}
      />
      {draft !== '' && (
        <button type="button" className="btn btn-outline-secondary" aria-label="Очистити пошук" onClick={handleClear}>
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}
