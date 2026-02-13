import { useState, type ChangeEvent } from "react";
import "./Input.css";

export type InputType = "text" | "password" | "number";

export interface InputProps {
  type?: InputType;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  clearable?: boolean;
  disabled?: boolean;
}

export const Input = ({
  type = "text",
  value,
  onChange,
  placeholder,
  clearable = false,
  disabled = false,
}: InputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const resolvedType =
    type === "password" ? (isPasswordVisible ? "text" : "password") : type;

  return (
    <div className={`input-wrapper ${disabled ? "disabled" : ""}`}>
      <input
        className="input-field"
        type={resolvedType}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
      />

      <div className="input-actions">
        {type === "password" && (
          <button
            type="button"
            className="input-button"
            onClick={() => setIsPasswordVisible((prev) => !prev)}
          >
            {isPasswordVisible ? "🙈" : "👁"}
          </button>
        )}

        {clearable && value && (
          <button
            type="button"
            className="input-button clear"
            onClick={() => onChange("")}
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};
