// Input Component
import { type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes, type ReactNode, forwardRef } from "react";

// Base Input
type InputSize = "sm" | "md" | "lg";

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  helper?: string;
  inputSize?: InputSize;
  leftIcon?: ReactNode;
  required?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, inputSize = "md", leftIcon, required, className = "", id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const sizeClass = inputSize !== "md" ? `form-input--${inputSize}` : "";
    const errorClass = error ? "form-input--error" : "";

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={inputId} className={`form-label ${required ? "form-label--required" : ""}`}>
            {label}
          </label>
        )}
        <div className={leftIcon ? "input-group" : ""}>
          {leftIcon && <span className="input-group__icon">{leftIcon}</span>}
          <input
            ref={ref}
            id={inputId}
            className={`form-input ${sizeClass} ${errorClass} ${className}`}
            {...props}
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        {helper && !error && <p className="form-helper">{helper}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

// Textarea
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
  required?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helper, required, className = "", id, ...props }, ref) => {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const errorClass = error ? "form-input--error" : "";

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={textareaId} className={`form-label ${required ? "form-label--required" : ""}`}>
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={`form-input form-textarea ${errorClass} ${className}`}
          {...props}
        />
        {error && <p className="form-error">{error}</p>}
        {helper && !error && <p className="form-helper">{helper}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

// Select
interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  error?: string;
  helper?: string;
  options: SelectOption[];
  placeholder?: string;
  inputSize?: InputSize;
  required?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, helper, options, placeholder, inputSize = "md", required, className = "", id, ...props }, ref) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
    const sizeClass = inputSize !== "md" ? `form-input--${inputSize}` : "";
    const errorClass = error ? "form-input--error" : "";

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={selectId} className={`form-label ${required ? "form-label--required" : ""}`}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`form-input form-select ${sizeClass} ${errorClass} ${className}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="form-error">{error}</p>}
        {helper && !error && <p className="form-helper">{helper}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";

// Checkbox
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = "", id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <label htmlFor={checkboxId} className={`form-check ${className}`}>
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className="form-check__input"
          {...props}
        />
        <span className="form-check__label">{label}</span>
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

// Radio
interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, className = "", id, ...props }, ref) => {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <label htmlFor={radioId} className={`form-check ${className}`}>
        <input
          ref={ref}
          type="radio"
          id={radioId}
          className="form-check__input"
          {...props}
        />
        <span className="form-check__label">{label}</span>
      </label>
    );
  }
);

Radio.displayName = "Radio";

export default Input;

