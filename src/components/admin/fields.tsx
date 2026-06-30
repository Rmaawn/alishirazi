"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { FieldDef } from "@/lib/admin/config";
import { readImageFile } from "@/lib/admin/store";

export const inputClass =
  "w-full rounded-xl border border-warm/25 bg-warm/5 px-4 py-2.5 text-sm text-stone placeholder:text-warm/50 focus:border-gold focus:outline-none transition-colors";

/** A labelled image upload with live preview (stored as a data URL). */
export function ImageField({
  label,
  help,
  value,
  onChange,
}: {
  label: string;
  help?: string;
  value?: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  const [busy, setBusy] = useState(false);

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      onChange(await readImageFile(file));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-stone">
        {label}
      </label>
      {help && <p className="text-xs text-warm">{help}</p>}
      <div className="flex items-center gap-4">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-warm/20 bg-charcoal">
          {value ? (
            <Image
              src={value}
              alt={label}
              fill
              sizes="112px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[0.65rem] text-warm/60">
              بدون تصویر
            </span>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input
            id={id}
            type="file"
            accept="image/*"
            onChange={onFile}
            className="block w-full text-xs text-warm file:mr-3 file:rounded-full file:border-0 file:bg-warm/15 file:px-4 file:py-2 file:text-xs file:text-stone hover:file:bg-warm/25"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="self-start text-xs text-warm hover:text-gold"
            >
              حذف تصویر
            </button>
          )}
          {busy && <span className="text-xs text-warm">در حال بارگذاری…</span>}
        </div>
      </div>
    </div>
  );
}

/** Renders one field according to its type. */
export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();

  if (field.type === "image") {
    return (
      <ImageField
        label={field.label}
        help={field.help}
        value={value}
        onChange={onChange}
      />
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-stone">
        {field.label}
      </label>
      {field.help && <p className="text-xs text-warm">{field.help}</p>}
      {field.type === "textarea" ? (
        <textarea
          id={id}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-y`}
        />
      ) : field.type === "select" ? (
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        >
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={field.type === "date" ? "date" : "text"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
    </div>
  );
}
