"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { Button } from "@fradelli/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@fradelli/ui/dialog";

type ConfirmDialogProps = Readonly<{
  title: string;
  description?: ReactNode;
  confirmLabel: string;
  /** The safe answer: it keeps everything as it is. */
  cancelLabel: string;
  /** `danger` loses something and starts with the focus on the safe answer. */
  tone?: "general" | "start" | "danger";
  restoreFocusRef?: RefObject<HTMLElement | null>;
  onConfirm: () => void;
  onClose: () => void;
}>;

/** A question before an action, always with the safe answer first and the action last. */
function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel,
  tone = "general",
  restoreFocusRef,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          onClose();
        }
      }}
    >
      <DialogContent
        showCloseButton={false}
        initialFocus={tone === "danger" ? cancelRef : undefined}
        finalFocus={restoreFocusRef}
        className="sm:max-w-md"
      >
        <DialogTitle>{title}</DialogTitle>
        {description ? (
          <DialogDescription>{description}</DialogDescription>
        ) : null}
        <DialogFooter>
          <Button
            ref={cancelRef}
            type="button"
            variant="outline"
            onClick={onClose}
          >
            {cancelLabel}
          </Button>
          <Button type="button" tone={tone} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export { ConfirmDialog };
export type { ConfirmDialogProps };
