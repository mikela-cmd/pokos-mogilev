"use client";

import { useMemo, useState } from "react";

export default function RequestForm() {
  const [status, setStatus] = useState({ kind: "idle", text: "" });
  const [submitting, setSubmitting] = useState(false);

  const heightOptions = useMemo(
    () => [
      { value: "", label: "Не знаю (необязательно)" },
      { value: "до 20 см", label: "До 20 см" },
      { value: "20–50 см", label: "20–50 см" },
      { value: "50–100 см", label: "50–100 см" },
      { value: "100+ см", label: "100+ см" }
    ],
    []
  );

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    setSubmitting(true);
    setStatus({ kind: "info", text: "Отправляю…" });

    try {
      const res = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data?.error === "invalid_phone")
          setStatus({ kind: "bad", text: "Проверьте номер телефона (например: +375XXXXXXXXX или 80XXXXXXXXX)." });
        else if (data?.error === "missing_name") setStatus({ kind: "bad", text: "Укажите имя." });
        else if (data?.error === "rate_limited") setStatus({ kind: "bad", text: "Слишком часто. Попробуйте через минуту." });
        else if (data?.error === "tg_not_configured")
          setStatus({ kind: "bad", text: "Приём заявок временно недоступен. Позвоните по телефону ниже." });
        else if (data?.error === "tg_no_recipients")
          setStatus({ kind: "bad", text: "Напишите боту /start, чтобы он знал, куда присылать заявки, и попробуйте ещё раз." });
        else if (data?.error === "tg_failed") setStatus({ kind: "bad", text: "Не удалось отправить заявку. Попробуйте ещё раз." });
        else setStatus({ kind: "bad", text: "Не удалось отправить. Попробуйте ещё раз." });
        return;
      }
      form.reset();
      setStatus({ kind: "ok", text: "Заявка отправлена. Скоро свяжусь с вами." });
    } catch {
      setStatus({ kind: "bad", text: "Не удалось отправить. Проверьте интернет и попробуйте ещё раз." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form__row">
        <label className="field">
          <span className="field__label">Имя *</span>
          <input className="field__input" name="name" autoComplete="name" placeholder="Например: Андрей" required />
        </label>
        <label className="field">
          <span className="field__label">Телефон *</span>
          <input
            className="field__input"
            name="phone"
            autoComplete="tel"
            placeholder="+375XXXXXXXXX или 80XXXXXXXXX"
            required
            inputMode="tel"
          />
        </label>
      </div>

      <div className="form__row">
        <label className="field">
          <span className="field__label">Город/район (необязательно)</span>
          <input className="field__input" name="area" placeholder="Могилёв / район" />
        </label>
        <label className="field">
          <span className="field__label">Высота травы (необязательно)</span>
          <select className="field__input" name="height" defaultValue="">
            {heightOptions.map((o) => (
              <option key={o.value || "empty"} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <button className="btn btn--primary btn--full" type="submit" disabled={submitting}>
        {submitting ? "Отправляю…" : "Оставить заявку"}
      </button>

      <div
        className="form__hint"
        role="status"
        aria-live="polite"
        style={{
          color:
            status.kind === "ok"
              ? "rgba(34, 197, 94, 0.95)"
              : status.kind === "bad"
                ? "rgba(255, 255, 255, 0.86)"
                : "rgba(255, 255, 255, 0.72)"
        }}
      >
        {status.text}
      </div>
    </form>
  );
}
