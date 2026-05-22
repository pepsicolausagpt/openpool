import React from "react";

function ChoiceLabel({ label }) {
  const match = label.match(/^(.*?)(\s*\([^)]*\))$/);

  if (!match) {
    return <span className="choice__label">{label}</span>;
  }

  return (
    <span className="choice__label">
      <span className="choice__main">{match[1]}</span>
      <span className="choice__hint">{match[2].trim()}</span>
    </span>
  );
}

export default function CheckboxOptionsStep({ question, options, selectedValues = [], onChange, error }) {
  const toggle = (optionValue) => {
    const next = selectedValues.includes(optionValue)
      ? selectedValues.filter((item) => item !== optionValue)
      : [...selectedValues, optionValue];
    onChange(next);
  };

  return (
    <section className="step">
      <div className="step__header">
        <p className="eyebrow">Вопрос</p>
        <h2>{question}</h2>
        <p style={{ color: "rgba(14, 26, 47, 0.6)", fontSize: "0.9rem" }}>Можно выбрать один или несколько вариантов</p>
      </div>
      <div className="choice-list">
        {options.map((option) => {
          const selected = selectedValues.includes(option.value);

          return (
            <button
              key={option.value}
              className={`choice choice--large ${selected ? "is-selected" : ""}`}
              type="button"
              onClick={() => toggle(option.value)}
            >
              <ChoiceLabel label={option.label} />
            </button>
          );
        })}
      </div>
      {error ? <p className="field-error" style={{ marginTop: "12px" }}>{error}</p> : null}
    </section>
  );
}
