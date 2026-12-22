"use client";

import { useRef, type ReactNode } from "react";
import { Workflow, X } from "lucide-react";
import "./workflow-dialog.css";

export function WorkflowDialog({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button className="workflow-trigger" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <Workflow size={16} aria-hidden="true" /> Workflow
      </button>
      <dialog ref={dialog} className="workflow-dialog" aria-label="Engineering workflow"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="workflow-content">
          <button type="button" aria-label="Close workflow" className="icon-button"
            onClick={() => dialog.current?.close()}>
            <X size={20} aria-hidden="true" />
          </button>
          {children}
        </div>
      </dialog>
    </>
  );
}
