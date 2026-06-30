"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { inputClass } from "./fields";

export function LoginForm({ locale }: { locale: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(false);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.push(`/${locale}/admin`);
        router.refresh();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container-art flex min-h-[70svh] items-center justify-center pt-28">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm rounded-2xl border border-warm/15 bg-charcoal/60 p-8"
      >
        <p className="eyebrow">پنل مدیریت</p>
        <h1 className="font-display mt-3 text-2xl text-stone">ورود</h1>
        <p className="mt-2 text-sm text-warm">
          برای مدیریت محتوا، رمز عبور را وارد کنید.
        </p>

        <input
          type="password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="رمز عبور"
          className={`${inputClass} mt-6`}
        />

        {error && (
          <p className="mt-3 text-sm text-red-400">رمز عبور نادرست است.</p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="mt-6 w-full rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone disabled:opacity-60"
        >
          {busy ? "در حال ورود…" : "ورود"}
        </button>
      </form>
    </div>
  );
}
