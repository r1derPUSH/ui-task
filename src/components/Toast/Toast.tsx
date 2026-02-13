export type ToastType = "success" | "error" | "info";

export interface ToastProps {
  isOpen: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  onClose: () => void;
  showCloseButton?: boolean;
}

import { useEffect } from "react";
import "./Toast.css";

export const Toast = ({
  isOpen,
  message,
  type = "info",
  duration = 3000,
  onClose,
  showCloseButton = false,
}: ToastProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  return (
    <div className={`toast toast--${type}`}>
      <span>{message}</span>
      {showCloseButton && (
        <button className="toast__close" type="button" onClick={onClose}>
          ✕
        </button>
      )}
    </div>
  );
};
