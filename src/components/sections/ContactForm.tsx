"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { isFormReady, site } from "@/config/site";

type Errors = Partial<Record<"name" | "email" | "message" | "consent" | "url", string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const services = [
  "ランディングページ制作",
  "企業・店舗Webサイト制作",
  "Webサイトリニューアル",
  "予約・問い合わせ導線の改善",
  "まだ決まっていない",
];
const plans: Record<string, string> = { light: "LIGHT", standard: "STANDARD", premium: "PREMIUM" };
const budgets = [
  "5万円前後（LIGHT）",
  "10万円前後（STANDARD）",
  "15万円前後（PREMIUM）",
  "15万円以上",
  "まだ決まっていない",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData): Errors {
  const e: Errors = {};
  if (!String(data.get("name") ?? "").trim()) e.name = "お名前を入力してください。";
  const email = String(data.get("email") ?? "").trim();
  if (!email) e.email = "メールアドレスを入力してください。";
  else if (!EMAIL_RE.test(email))
    e.email = "メールアドレスの形式を確認してください（例：name@example.com）。";
  const url = String(data.get("url") ?? "").trim();
  if (url && !/^https?:\/\/\S+\.\S+/.test(url)) e.url = "URLは https:// から入力してください。";
  if (String(data.get("message") ?? "").trim().length < 10)
    e.message = "ご相談内容を10文字以上で入力してください。";
  if (!data.get("consent")) e.consent = "プライバシーポリシーへの同意が必要です。";
  return e;
}

const field =
  "mt-2 block w-full rounded-[var(--radius-control)] border border-ink/20 bg-white px-4 py-3 text-base outline-none transition-colors placeholder:text-slate/70 hover:border-ink/40 focus:border-signal focus:ring-2 focus:ring-signal/20 aria-[invalid=true]:border-red-600";

function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-2 text-[15px] font-bold">
      {children}
      <span className={`text-xs font-medium ${required ? "text-signal" : "text-slate"}`}>
        {required ? "必須" : "任意"}
      </span>
    </label>
  );
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-red-700">
      {msg}
    </p>
  );
}

export function ContactForm() {
  const ready = isFormReady();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Prefill plan/service from ?plan= (links from the pricing section).
  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    const form = formRef.current;
    if (plan && plans[plan] && form) {
      (form.elements.namedItem("plan") as HTMLSelectElement).value = plans[plan];
    }
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (!ready || data.get("_gotcha")) return;

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  // Re-validate a field as it changes so its error clears while typing (no layout shift on blur).
  const onChange = (ev: React.FormEvent<HTMLFormElement>) => {
    const name = (ev.target as unknown as HTMLInputElement).name as keyof Errors;
    if (!errors[name]) return;
    const next = validate(new FormData(ev.currentTarget));
    setErrors((prev) => ({ ...prev, [name]: next[name] }));
  };

  if (status === "sent") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="rounded-[var(--radius-panel)] border border-rule bg-white p-8 outline-none md:p-12"
      >
        <p className="text-2xl font-bold">
          お問い合わせを送信しました
          <span className="period" />
        </p>
        <p className="mt-4 max-w-[34em] leading-[2] text-ink/80">
          内容を確認のうえ、ご入力いただいたメールアドレスへご連絡します。数日経っても返信がない場合は、迷惑メールフォルダもご確認ください。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-11 items-center border-b-2 border-ink font-bold hover:border-signal hover:text-signal"
        >
          トップページへ戻る
        </Link>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      onChange={onChange}
      aria-describedby={ready ? undefined : "form-unavailable"}
      className="space-y-8"
    >
      {!ready && (
        <div
          id="form-unavailable"
          role="note"
          className="rounded-[var(--radius-panel)] border border-signal/30 bg-signal/5 p-5 text-[15px] leading-[1.9]"
        >
          <p className="font-bold">現在、お問い合わせフォームは受付準備中です。</p>
          <p className="mt-1 text-ink/75">
            {site.email ? (
              <>
                お急ぎの方は{" "}
                <a className="font-bold underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                までご連絡ください。
              </>
            ) : (
              "受付開始までしばらくお待ちください。入力内容は送信されません。"
            )}
          </p>
        </div>
      )}

      {status === "failed" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[var(--radius-panel)] border border-red-300 bg-red-50 p-5 text-[15px] text-red-800 outline-none"
        >
          送信できませんでした。通信環境をご確認のうえ、もう一度お試しください。
        </div>
      )}

      {/* Honeypot for bots. */}
      <div aria-hidden className="hidden">
        <label>
          この欄は空のままにしてください
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <Label htmlFor="name" required>
            お名前
          </Label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={field}
          />
          <ErrorText id="name-error" msg={errors.name} />
        </div>
        <div>
          <Label htmlFor="company">企業名・店舗名</Label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={field}
          />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <Label htmlFor="email" required>
            メールアドレス
          </Label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="name@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={field}
          />
          <ErrorText id="email-error" msg={errors.email} />
        </div>
        <div>
          <Label htmlFor="url">現在のWebサイトURL</Label>
          <input
            id="url"
            name="url"
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="https://"
            aria-invalid={!!errors.url}
            aria-describedby={errors.url ? "url-error" : undefined}
            className={field}
          />
          <ErrorText id="url-error" msg={errors.url} />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <Label htmlFor="service">希望するサービス</Label>
          <select id="service" name="service" className={field} defaultValue="">
            <option value="">選択してください</option>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="plan">検討中のプラン</Label>
          <select id="plan" name="plan" className={field} defaultValue="">
            <option value="">選択してください</option>
            {Object.values(plans).map((p) => (
              <option key={p}>{p}</option>
            ))}
            <option>相談して決めたい</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <Label htmlFor="budget">希望予算</Label>
          <select id="budget" name="budget" className={field} defaultValue="">
            <option value="">選択してください</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="deadline">希望納期</Label>
          <input
            id="deadline"
            name="deadline"
            type="text"
            placeholder="例：3月中旬までに公開したい"
            className={field}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="message" required>
          ご相談内容
        </Label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          placeholder="現在の課題や、作りたいサイトのイメージなど、分かる範囲でご記入ください。"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y leading-[1.8]`}
        />
        <ErrorText id="message-error" msg={errors.message} />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            value="同意する"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 size-5 shrink-0 accent-signal"
          />
          <label htmlFor="consent" className="text-[15px] leading-[1.8]">
            <Link
              href="/privacy/"
              target="_blank"
              className="font-bold underline underline-offset-4 hover:text-signal"
            >
              プライバシーポリシー
            </Link>
            に同意します <span className="ml-1 text-xs text-signal">必須</span>
          </label>
        </div>
        <ErrorText id="consent-error" msg={errors.consent} />
      </div>

      <div className="border-t border-rule pt-8">
        <button
          type="submit"
          disabled={!ready || status === "sending"}
          className="inline-flex min-h-14 w-full items-center justify-center rounded-[var(--radius-control)] bg-signal px-10 text-base font-bold text-white transition-colors hover:bg-signal-dark disabled:cursor-not-allowed disabled:bg-slate/40 sm:w-auto"
        >
          {status === "sending" ? "送信しています…" : ready ? "この内容で相談する" : "受付準備中"}
        </button>
        <p className="mt-4 text-[13px] text-slate">
          ご相談は無料です。営業目的のご連絡はご遠慮ください。
        </p>
      </div>
    </form>
  );
}
