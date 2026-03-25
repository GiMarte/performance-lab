import { useEffect, useId, useRef } from "react";
import { Trash2 } from "lucide-react";

interface ConfirmDeleteModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message?: string;
  cancelLabel: string;
  confirmLabel: string;
}

const ConfirmDeleteModal = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  cancelLabel,
  confirmLabel,
}: ConfirmDeleteModalProps) => {
  const titleId = useId();
  const messageId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    previousActiveElementRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    cancelButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusableSelectors = [
        "button:not([disabled])",
        "[href]",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
        "[tabindex]:not([tabindex='-1'])",
      ].join(", ");

      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(focusableSelectors),
      ).filter((element) => !element.hasAttribute("aria-hidden"));

      if (focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousActiveElementRef.current?.focus();
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="confirm-delete-modal modal d-block"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={message ? messageId : undefined}
    >
      <div
        className="confirm-delete-modal__backdrop"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="confirm-delete-modal__dialog modal-dialog modal-dialog-centered modal-sm">
        <div ref={dialogRef} className="confirm-delete-modal__content glass-card modal-content">
          <div className="confirm-delete-modal__body modal-body">
            <div className="confirm-delete-modal__header">
              <div className="confirm-delete-modal__icon-wrap">
                <Trash2 className="confirm-delete-modal__icon" aria-hidden="true" />
              </div>
              <div>
                <h2 id={titleId} className="confirm-delete-modal__title">
                  {title}
                </h2>
                {message && (
                  <p id={messageId} className="confirm-delete-modal__message">
                    {message}
                  </p>
                )}
              </div>
            </div>

            <div className="confirm-delete-modal__actions">
              <button
                ref={cancelButtonRef}
                type="button"
                onClick={onClose}
                className="btn btn-outline confirm-delete-modal__button"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={onConfirm}
                className="btn confirm-delete-modal__button confirm-delete-modal__button--danger"
              >
                <Trash2 className="confirm-delete-modal__button-icon" aria-hidden="true" />
                <span>{confirmLabel}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeleteModal;
