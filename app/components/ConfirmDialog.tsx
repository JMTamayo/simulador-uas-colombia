import { useEffect, useRef } from "react";

type Props = {
  title: string;
  text: string;
  cancel: string;
  confirm: string;
  onCancel: () => void;
  onConfirm: () => void;
};

/** Diálogo modal propio: el visor de artefactos bloquea window.confirm. */
export function ConfirmDialog(p: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null);
  useEffect(() => cancelRef.current?.focus(), []);

  return (
    <div
      className="dlg"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dlg-title"
    >
      <div>
        <h2 id="dlg-title">{p.title}</h2>
        <p className="mute">{p.text}</p>
        <div className="row">
          <button type="button" ref={cancelRef} onClick={p.onCancel}>
            {p.cancel}
          </button>
          <button type="button" className="pri" onClick={p.onConfirm}>
            {p.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}
