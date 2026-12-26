import './Input.css';

// Reusable Input component supporting text inputs, select dropdowns, and textareas
export default function Input({
  label,
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  required = false,
  error = '',
  options = [],
  className = '',
  ...rest
}) {
  const inputId = id || name;
  const controlClass = `input-control ${error ? 'has-error' : ''} ${
    type === 'textarea' ? 'input-textarea' : ''
  }`;

  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
        </label>
      )}

      {type === 'select' ? (
        <select
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={controlClass}
          {...rest}
        >
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={controlClass}
          {...rest}
        />
      ) : (
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className={controlClass}
          {...rest}
        />
      )}

      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
}
