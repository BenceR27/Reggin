import { useState } from "react";
import { Link } from "react-router";
import { Page } from "./layout";
import { API_URL } from "../lib/api";

const inputCls =
  "w-full border border-[var(--border-input)] rounded-xl px-4 py-3 text-sm text-[var(--text-dark)] bg-[var(--surface)] outline-none focus:border-[var(--primary)]";

function Field({ label, children }) {
  return (
    <div className="flex-1">
      <label className="block text-xs font-bold text-[var(--text-label-soft)] mb-1.5">{label}</label>
      {children}
    </div>
  );
}

/** Shared layout of the import and storage pages (old sprint4import / sprint4tarolas). */
export function ServicePage({ kind, eyebrow, title, intro, cardTitle, checks, benefitsTitle, benefits, steps, subjectLabel, subjectPlaceholder, optionLabel, options }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", subject: "", option: options[0], note: "" });
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("busy");
    try {
      const res = await fetch(`${API_URL}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...form }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Page>
      <section className="bg-[var(--secondary)] text-white py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div>
            <Link to="/" className="text-sm font-semibold text-white/60 hover:text-white">← Vissza a főoldalra</Link>
            <p className="text-[var(--primary)] text-xs font-black uppercase tracking-[0.24em] mt-8 mb-4">{eyebrow}</p>
            <h1 className="text-4xl lg:text-5xl font-black leading-tight mb-6">{title}</h1>
            <p className="text-lg text-white/65 mb-8 max-w-xl">{intro}</p>
            <a href="#ajanlat" className="inline-block bg-[var(--primary)] text-white font-black px-6 py-3 rounded-xl">
              Díjmentes ajánlatot kérek →
            </a>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-3xl p-9">
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">REGGIN szolgáltatás</p>
            <h2 className="text-2xl font-black mt-2 mb-6">{cardTitle}</h2>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              {checks.map((c) => (
                <li key={c}>✓ {c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-6 py-20">
        <p className="text-[var(--primary)] text-xs font-black uppercase tracking-[0.24em] mb-2">Miért a REGGIN?</p>
        <h2 className="text-3xl font-black text-[var(--text-dark)] mb-10">{benefitsTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map(([h, p], i) => (
            <article key={h} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-6">
              <span className="text-[var(--primary)] font-black">0{i + 1}</span>
              <h3 className="font-black text-[var(--text-dark)] mt-2 mb-1">{h}</h3>
              <p className="text-sm text-[var(--text-soft)]">{p}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[var(--bg-light)] py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-3xl font-black text-[var(--text-dark)] text-center mb-10">Négy egyszerű lépés</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {steps.map(([h, p], i) => (
              <div key={h}>
                <div className="text-3xl font-black text-[var(--primary)]">0{i + 1}</div>
                <h3 className="font-black text-[var(--text-dark)] mt-2 mb-1">{h}</h3>
                <p className="text-sm text-[var(--text-soft)]">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ajanlat" className="max-w-[720px] mx-auto px-6 py-20">
        <h2 className="text-3xl font-black text-[var(--text-dark)] mb-2">Kérj személyre szabott ajánlatot</h2>
        <p className="text-[var(--text-soft)] mb-8">Munkatársunk egy munkanapon belül felveszi veled a kapcsolatot.</p>
        {status === "done" ? (
          <p className="font-bold text-[var(--primary)]">Köszönjük! Hamarosan jelentkezünk.</p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <Field label="Teljes név *">
                <input required className={inputCls} value={form.name} onChange={set("name")} placeholder="Kovács Péter" />
              </Field>
              <Field label="Telefonszám *">
                <input required type="tel" className={inputCls} value={form.phone} onChange={set("phone")} placeholder="+36 30 123 4567" />
              </Field>
            </div>
            <Field label="E-mail cím *">
              <input required type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="pelda@email.hu" />
            </Field>
            <div className="flex flex-col sm:flex-row gap-4">
              <Field label={subjectLabel}>
                <input className={inputCls} value={form.subject} onChange={set("subject")} placeholder={subjectPlaceholder} />
              </Field>
              <Field label={optionLabel}>
                <select className={inputCls} value={form.option} onChange={set("option")}>
                  {options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Megjegyzés">
              <textarea rows={4} className={inputCls} value={form.note} onChange={set("note")} placeholder="Írd meg a fontos részleteket..." />
            </Field>
            {status === "error" && <p className="text-sm text-red-500">Hiba történt, próbáld újra.</p>}
            <button
              disabled={status === "busy"}
              className="py-3.5 rounded-xl bg-[var(--secondary)] text-white font-black text-sm hover:bg-[var(--primary)] transition-colors cursor-pointer disabled:opacity-60"
            >
              Ajánlatkérés elküldése
            </button>
          </form>
        )}
      </section>
    </Page>
  );
}
