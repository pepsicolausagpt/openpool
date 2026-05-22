export default function RadioOptionsStep({ question, options, selectedValue, onChange, error }) {
  return (
    <section className="step">
      <div className="step__header">
        <p className="eyebrow">Вопрос</p>
        <h2>{question}</h2>
      </div>
      <div className="choice-list">
        {options.map((option) => (
          <button
            key={option.value}
            className={`choice choice--large ${selectedValue === option.value ? "is-selected" : ""}`}
            type="button"
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      {error ? <p className="field-error" style={{ marginTop: "12px" }}>{error}</p> : null}
    </section>
  );
}
