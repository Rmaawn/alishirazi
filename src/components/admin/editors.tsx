"use client";

import { useEffect, useState } from "react";
import type { FieldDef } from "@/lib/admin/config";
import {
  clearSection,
  downloadFile,
  loadSection,
  saveSection,
} from "@/lib/admin/store";
import { FieldInput } from "./fields";

type Values = Record<string, string>;
type Item = Values & { _id: string };

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

function ExportBar({
  onExport,
  onReset,
}: {
  onExport: () => void;
  onReset: () => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onExport}
        className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone"
      >
        خروجی گرفتن (دانلود فایل)
      </button>
      <button
        type="button"
        onClick={onReset}
        className="rounded-full border border-warm/30 px-5 py-2.5 text-sm text-warm transition-colors hover:border-gold hover:text-gold"
      >
        بازگردانی به حالت اولیه
      </button>
    </div>
  );
}

/* ----------------------------- Text section ------------------------------ */

export function TextSectionEditor({
  sectionId,
  fields,
  initialValues,
}: {
  sectionId: string;
  fields: FieldDef[];
  initialValues: Values;
}) {
  const [values, setValues] = useState<Values>(initialValues);

  useEffect(() => {
    const saved = loadSection<Values | null>(sectionId, null);
    if (saved) setValues({ ...initialValues, ...saved });
  }, [sectionId, initialValues]);

  function set(key: string, v: string) {
    setValues((prev) => {
      const next = { ...prev, [key]: v };
      saveSection(sectionId, next);
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-6">
        {fields.map((f) => (
          <FieldInput
            key={f.key}
            field={f}
            value={values[f.key] ?? ""}
            onChange={(v) => set(f.key, v)}
          />
        ))}
      </div>
      <ExportBar
        onExport={() =>
          downloadFile(`${sectionId}.json`, JSON.stringify(values, null, 2))
        }
        onReset={() => {
          clearSection(sectionId);
          setValues(initialValues);
        }}
      />
    </div>
  );
}

/* -------------------------- Collection section --------------------------- */

export function CollectionEditor({
  sectionId,
  fields,
  initialItems,
}: {
  sectionId: string;
  fields: FieldDef[];
  initialItems: Values[];
}) {
  const seed = (): Item[] =>
    initialItems.map((it, i) => ({ _id: it.slug || String(i), ...it }));
  const [items, setItems] = useState<Item[]>(seed);

  useEffect(() => {
    const saved = loadSection<Item[] | null>(sectionId, null);
    if (saved && Array.isArray(saved)) setItems(saved);
  }, [sectionId]);

  function commit(next: Item[]) {
    setItems(next);
    saveSection(sectionId, next);
  }

  function setField(id: string, key: string, v: string) {
    commit(items.map((it) => (it._id === id ? { ...it, [key]: v } : it)));
  }
  function add() {
    const blank: Item = { _id: uid() };
    fields.forEach((f) => {
      blank[f.key] = f.type === "select" ? (f.options?.[0]?.value ?? "") : "";
    });
    commit([blank, ...items]);
  }
  function remove(id: string) {
    commit(items.filter((it) => it._id !== id));
  }
  function move(id: string, dir: -1 | 1) {
    const idx = items.findIndex((it) => it._id === id);
    const to = idx + dir;
    if (idx < 0 || to < 0 || to >= items.length) return;
    const next = [...items];
    [next[idx], next[to]] = [next[to], next[idx]];
    commit(next);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={add}
          className="rounded-full bg-stone px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-gold"
        >
          + افزودن مورد جدید
        </button>
        <span className="text-xs text-warm">{items.length} مورد</span>
      </div>

      <div className="flex flex-col gap-5">
        {items.map((it, i) => (
          <div
            key={it._id}
            className="rounded-2xl border border-warm/15 bg-charcoal/60 p-5"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-xs text-warm">
                {it.title || it.slug || `مورد ${i + 1}`}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => move(it._id, -1)}
                  disabled={i === 0}
                  aria-label="انتقال به بالا"
                  className="rounded-md border border-warm/25 px-2 py-1 text-xs text-warm disabled:opacity-30 hover:enabled:border-gold hover:enabled:text-gold"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(it._id, 1)}
                  disabled={i === items.length - 1}
                  aria-label="انتقال به پایین"
                  className="rounded-md border border-warm/25 px-2 py-1 text-xs text-warm disabled:opacity-30 hover:enabled:border-gold hover:enabled:text-gold"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => remove(it._id)}
                  className="rounded-md border border-red-500/40 px-2 py-1 text-xs text-red-400/90 hover:border-red-400 hover:text-red-300"
                >
                  حذف
                </button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((f) => (
                <div key={f.key} className={f.type === "textarea" || f.type === "image" ? "md:col-span-2" : ""}>
                  <FieldInput
                    field={f}
                    value={it[f.key] ?? ""}
                    onChange={(v) => setField(it._id, f.key, v)}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ExportBar
        onExport={() =>
          downloadFile(`${sectionId}.json`, JSON.stringify(items, null, 2))
        }
        onReset={() => {
          clearSection(sectionId);
          setItems(seed());
        }}
      />
    </div>
  );
}
