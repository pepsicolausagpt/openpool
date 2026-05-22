export default function TextInputStep({ question, label, value, onChange, error, placeholder = "Напишите ответ..." }) {
  return (
    <section className="step">
      <div className="step__header">
        <p className="eyebrow">Вопрос</p>
        <h2>{question}</h2>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>{label} <span style={{ color: "red" }}>*</span></span>
          <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
          />
          {error ? <span className="field-error">{error}</span> : null}
        </label>
      </div>
    </section>
  );
}
