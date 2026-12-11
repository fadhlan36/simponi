"use client";

import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  pending?: boolean;
  error?: string | null;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  pending = false,
  error = null,
  onCancel,
  onConfirm,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onCancel}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
      className="m-auto w-[min(92vw,26rem)]"
    >
      <div className="animate-pop rounded-[1.75rem] border border-grape/10 bg-white p-5 shadow-float sm:p-6">
        <h2 className="font-display text-lg font-extrabold text-grape-ink">{title}</h2>
        <p className="mt-1.5 text-sm leading-relaxed font-semibold text-ink-soft">
          {description}
        </p>

        {error ? (
          <p
            role="alert"
            className="animate-pop mt-3 rounded-xl bg-blush/80 px-3 py-2 text-[11.5px] font-extrabold text-rose-ink"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="flex-1 rounded-pill bg-lavender/70 py-2.5 text-sm font-extrabold text-grape-ink transition hover:bg-lavender"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-pill bg-rose-ink py-2.5 text-sm font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(212,67,143,0.9)] transition hover:brightness-110 disabled:cursor-progress disabled:opacity-80"
          >
            {pending ? (
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : null}
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
