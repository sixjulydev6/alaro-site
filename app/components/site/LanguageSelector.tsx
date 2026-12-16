export type Language = 'en' | 'hi';

export function LanguageSelector({
  value,
  onChange,
}: {
  value: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div className="nav-language" role="group" aria-label="Language">
      <span className="nav-language-temp" aria-hidden="true">Temp</span>
      <button type="button" aria-pressed={value === 'en'} onClick={() => onChange('en')}>
        English
      </button>
      <button type="button" aria-pressed={value === 'hi'} onClick={() => onChange('hi')}>
        Hindi
      </button>
    </div>
  );
}
