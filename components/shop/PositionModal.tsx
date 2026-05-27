"use client";

import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/ui/Button";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";

export type Decoration = "embroidery" | "print";

export type PositionConfig = {
  decoration: Decoration | null;
  fileName?: string;
  sendLater: boolean;
  width?: number;
  height?: number;
  notes?: string;
};

type PositionModalProps = {
  isOpen: boolean;
  positionLabel: string;
  initialConfig?: PositionConfig;
  onSave: (config: PositionConfig) => void;
  onRemove: () => void;
  onClose: () => void;
};

const emptyConfig: PositionConfig = {
  decoration: null,
  sendLater: false,
};

export function PositionModal({
  isOpen,
  positionLabel,
  initialConfig,
  onSave,
  onRemove,
  onClose,
}: PositionModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [config, setConfig] = useState<PositionConfig>(emptyConfig);
  const editing = Boolean(initialConfig);

  useEffect(() => {
    if (isOpen) {
      setConfig(initialConfig ?? emptyConfig);
      if (!dialogRef.current?.open) dialogRef.current?.showModal();
    } else {
      if (dialogRef.current?.open) dialogRef.current?.close();
    }
  }, [isOpen, initialConfig]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) onClose();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setConfig((c) => ({ ...c, fileName: file?.name, sendLater: false }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSave(config);
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="bg-paper text-ink rounded-lg p-0 max-w-lg w-[calc(100%-3rem)] [&::backdrop]:bg-ink/40"
    >
      <form onSubmit={handleSubmit} className="p-8 flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <SectionEyebrow tone="light">{positionLabel}</SectionEyebrow>
          <h2 className="type-h3 text-ink">Decoration</h2>
        </header>

        {/* Decoration type */}
        <fieldset className="flex flex-col gap-3">
          <legend className="type-body-sm text-charcoal">
            Decoration type
          </legend>
          <div role="radiogroup" className="grid grid-cols-2 gap-3">
            {(["embroidery", "print"] as const).map((value) => {
              const active = config.decoration === value;
              return (
                <label
                  key={value}
                  className={cn(
                    "h-12 px-4 rounded-md border type-body-sm flex items-center justify-center cursor-pointer transition-colors duration-200",
                    active
                      ? "bg-ink text-paper border-ink"
                      : "bg-paper text-ink border-concrete hover:border-charcoal"
                  )}
                >
                  <input
                    type="radio"
                    name="decoration"
                    value={value}
                    checked={active}
                    onChange={() =>
                      setConfig((c) => ({ ...c, decoration: value }))
                    }
                    className="sr-only"
                  />
                  {value === "embroidery" ? "Embroidery" : "Print"}
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Artwork */}
        <div className="flex flex-col gap-3">
          <span className="type-body-sm text-charcoal">Artwork</span>
          <input
            type="file"
            accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg"
            onChange={handleFileChange}
            disabled={config.sendLater}
            className={cn(
              "type-body-sm text-charcoal",
              "file:mr-4 file:rounded-md file:border file:border-concrete file:bg-paper file:px-4 file:py-2 file:type-body-sm file:text-ink file:cursor-pointer hover:file:border-charcoal",
              config.sendLater && "opacity-50 cursor-not-allowed"
            )}
          />
          {config.fileName && !config.sendLater && (
            <p className="type-body-sm text-slate">
              Selected: <span className="type-mono">{config.fileName}</span>
            </p>
          )}
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={config.sendLater}
              onChange={(e) =>
                setConfig((c) => ({
                  ...c,
                  sendLater: e.target.checked,
                  fileName: e.target.checked ? undefined : c.fileName,
                }))
              }
              className="h-4 w-4 rounded border-concrete accent-ink"
            />
            <span className="type-body-sm text-charcoal">
              I&rsquo;ll send the artwork later via email
            </span>
          </label>
        </div>

        {/* Dimensions */}
        <fieldset className="flex flex-col gap-3">
          <legend className="type-body-sm text-charcoal">
            Dimensions <span className="text-slate">(optional)</span>
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-2">
              <span className="type-body-sm text-slate">Width (cm)</span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={0.5}
                value={config.width ?? ""}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    width: e.target.value === "" ? undefined : Number(e.target.value),
                  }))
                }
                className="h-12 px-4 rounded-md border border-concrete bg-paper text-charcoal type-body focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
              />
            </label>
            <label className="flex flex-col gap-2">
              <span className="type-body-sm text-slate">Height (cm)</span>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step={0.5}
                value={config.height ?? ""}
                onChange={(e) =>
                  setConfig((c) => ({
                    ...c,
                    height: e.target.value === "" ? undefined : Number(e.target.value),
                  }))
                }
                className="h-12 px-4 rounded-md border border-concrete bg-paper text-charcoal type-body focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
              />
            </label>
          </div>
          <p className="type-body-sm text-slate">
            If you&rsquo;re not sure, leave these blank - we&rsquo;ll suggest a
            size based on the position.
          </p>
        </fieldset>

        {/* Notes */}
        <div className="flex flex-col gap-2">
          <label htmlFor="position-notes" className="type-body-sm text-charcoal">
            Additional notes <span className="text-slate">(optional)</span>
          </label>
          <textarea
            id="position-notes"
            rows={3}
            value={config.notes ?? ""}
            onChange={(e) =>
              setConfig((c) => ({
                ...c,
                notes: e.target.value === "" ? undefined : e.target.value,
              }))
            }
            className="w-full px-4 py-3 rounded-md border border-concrete bg-paper text-charcoal type-body resize-y min-h-24 focus:outline-none focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
          />
        </div>

        {/* Actions */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
          {editing ? (
            <button
              type="button"
              onClick={onRemove}
              className="type-body-sm text-slate underline-offset-[6px] decoration-1 hover:underline hover:text-charcoal"
            >
              Remove this position
            </button>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            <Button variant="secondary" tone="light" onClick={onClose}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Save
            </Button>
          </div>
        </div>
      </form>
    </dialog>
  );
}
