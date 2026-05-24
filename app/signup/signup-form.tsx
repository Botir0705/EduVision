"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { signupAction, suggestProfessions } from "@/app/actions/auth";
import { cn } from "@/lib/utils";

type Labels = {
  signupTitle: string;
  signupSub: string;
  stepOfLabels: string[]; // length === TOTAL_STEPS
  step1Title: string;
  step1Sub: string;
  fullName: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  age: string;
  gradeClass: string;
  gradeClassPlaceholder: string;
  step2Title: string;
  step2Sub: string;
  addSkillPlaceholder: string;
  addSkill: string;
  step3Title: string;
  step3Sub: string;
  certNamePlaceholder: string;
  addCertificate: string;
  uploadFile: string;
  step4Title: string;
  step4Sub: string;
  addProfessionPlaceholder: string;
  addProfession: string;
  suggestions: string;
  back: string;
  next: string;
  skip: string;
  createAccount: string;
  creating: string;
  successTitle: string;
  successSub: string;
  goToDashboard: string;
  orContinue: string;
  continueGoogle: string;
  continueGithub: string;
  socialNote: string;
  hasAccount: string;
  loginPrompt: string;
  tagRemove: string;
  errors: {
    nameRequired: string;
    invalidEmail: string;
    passwordTooShort: string;
    ageInvalid: string;
    gradeRequired: string;
    emailExists: string;
  };
};

type FormState = {
  fullName: string;
  email: string;
  password: string;
  age: string;
  gradeClass: string;
  skills: string[];
  certificates: Array<{ name: string; fileName?: string | null }>;
  targetProfessions: string[];
};

const STORAGE_KEY = "ev_signup_progress";
const TOTAL_STEPS = 4;

export default function SignupForm({ labels }: { labels: Labels }) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    password: "",
    age: "",
    gradeClass: "",
    skills: [],
    certificates: [],
    targetProfessions: [],
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [topError, setTopError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [pending, startTransition] = useTransition();

  // Restore + persist progress (skip password — don't persist secrets)
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setForm((f) => ({ ...f, ...parsed, password: "" }));
      }
    } catch {}
  }, []);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const { password, ...rest } = form;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  }, [form]);

  function validateStep1(): boolean {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) errs.fullName = labels.errors.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = labels.errors.invalidEmail;
    if (form.password.length < 8) errs.password = labels.errors.passwordTooShort;
    const ageNum = parseInt(form.age, 10);
    if (!ageNum || ageNum < 13 || ageNum > 100) errs.age = labels.errors.ageInvalid;
    if (!form.gradeClass.trim()) errs.gradeClass = labels.errors.gradeRequired;
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function go(next: number) {
    setTopError(null);
    if (next > step) {
      if (step === 1 && !validateStep1()) return;
    }
    setStep(Math.max(1, Math.min(TOTAL_STEPS, next)));
  }

  async function submitAll() {
    setTopError(null);
    if (!validateStep1()) {
      setStep(1);
      return;
    }
    startTransition(async () => {
      const res = await signupAction({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        age: parseInt(form.age, 10),
        gradeClass: form.gradeClass,
        skills: form.skills,
        certificates: form.certificates,
        targetProfessions: form.targetProfessions,
      });
      if (!res.ok) {
        setTopError(res.error);
        if (res.fieldErrors) setFieldErrors(res.fieldErrors);
        if (res.fieldErrors?.email) setStep(1);
        return;
      }
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {}
      setDone(true);
      setTimeout(() => router.push("/dashboard"), 1800);
    });
  }

  if (done) return <SuccessScreen labels={labels} onContinue={() => router.push("/dashboard")} />;

  return (
    <div className="surface relative overflow-hidden p-6 md:p-10">
      <Header step={step} labels={labels} />

      <div className="mt-8">
        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <motion.div
              key="s1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              <Step1
                labels={labels}
                form={form}
                setForm={setForm}
                fieldErrors={fieldErrors}
                clearError={(k) => setFieldErrors((e) => ({ ...e, [k]: "" }))}
              />
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              <Step2 labels={labels} form={form} setForm={setForm} />
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              <Step3 labels={labels} form={form} setForm={setForm} />
            </motion.div>
          )}
          {step === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              <Step4 labels={labels} form={form} setForm={setForm} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {topError && (
        <div className="mt-4 rounded-xl border border-signal-risk/30 bg-signal-risk/10 px-4 py-3 text-sm text-signal-risk">
          {topError}
        </div>
      )}

      <Footer
        step={step}
        labels={labels}
        pending={pending}
        onBack={() => go(step - 1)}
        onSkip={() => go(step + 1)}
        onNext={() => go(step + 1)}
        onSubmit={submitAll}
      />

      <div className="mt-6 text-center text-xs text-ink-400">
        {labels.hasAccount}{" "}
        <Link href="/login" className="text-accent-soft hover:text-accent-glow">
          {labels.loginPrompt}
        </Link>
      </div>
    </div>
  );
}

function Header({ step, labels }: { step: number; labels: Labels }) {
  const pct = (step / TOTAL_STEPS) * 100;
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">{labels.signupTitle}</h1>
          <p className="mt-1 text-sm text-ink-300">{labels.signupSub}</p>
        </div>
        <span className="num text-xs text-ink-400">{labels.stepOfLabels[step - 1]}</span>
      </div>
      <div className="mt-5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-accent-glow"
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <StepDot key={i} idx={i} current={step} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StepDot({ idx, current }: { idx: number; current: number }) {
  const state = idx < current ? "done" : idx === current ? "active" : "pending";
  return (
    <div className="flex items-center gap-2">
      <span
        className={cn(
          "h-2 w-2 rounded-full transition-colors",
          state === "active" && "bg-accent-glow",
          state === "done" && "bg-signal-good",
          state === "pending" && "bg-white/15"
        )}
      />
      <span
        className={cn(
          "text-[10px] font-semibold uppercase tracking-widest",
          state === "active" && "text-accent-glow",
          state === "done" && "text-signal-good",
          state === "pending" && "text-ink-500"
        )}
      >
        0{idx}
      </span>
    </div>
  );
}

function Footer({
  step,
  labels,
  pending,
  onBack,
  onSkip,
  onNext,
  onSubmit,
}: {
  step: number;
  labels: Labels;
  pending: boolean;
  onBack: () => void;
  onSkip: () => void;
  onNext: () => void;
  onSubmit: () => void;
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        disabled={step === 1 || pending}
        className="btn-secondary !py-2 disabled:invisible"
      >
        ← {labels.back}
      </button>
      <div className="flex items-center gap-3">
        {step > 1 && step < TOTAL_STEPS && (
          <button type="button" onClick={onSkip} disabled={pending} className="btn-ghost">
            {labels.skip} →
          </button>
        )}
        {step < TOTAL_STEPS ? (
          <button type="button" onClick={onNext} disabled={pending} className="btn-primary">
            {labels.next} →
          </button>
        ) : (
          <button type="button" onClick={onSubmit} disabled={pending} className="btn-primary">
            {pending ? labels.creating : labels.createAccount}
          </button>
        )}
      </div>
    </div>
  );
}

// ---------- Step 1: Personal info ----------
function Step1({
  labels,
  form,
  setForm,
  fieldErrors,
  clearError,
}: {
  labels: Labels;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
  fieldErrors: Record<string, string>;
  clearError: (key: string) => void;
}) {
  return (
    <div>
      <h2 className="text-base font-semibold text-ink-50">{labels.step1Title}</h2>
      <p className="mt-1 text-sm text-ink-400">{labels.step1Sub}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field
          label={labels.fullName}
          error={fieldErrors.fullName}
          className="md:col-span-2"
        >
          <input
            type="text"
            value={form.fullName}
            onChange={(e) => {
              setForm((f) => ({ ...f, fullName: e.target.value }));
              clearError("fullName");
            }}
            placeholder={labels.fullNamePlaceholder}
            className={inputClass(!!fieldErrors.fullName)}
            autoComplete="name"
          />
        </Field>
        <Field label={labels.emailLabel} error={fieldErrors.email} className="md:col-span-2">
          <input
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm((f) => ({ ...f, email: e.target.value }));
              clearError("email");
            }}
            placeholder={labels.emailPlaceholder}
            className={inputClass(!!fieldErrors.email)}
            autoComplete="email"
          />
        </Field>
        <Field label={labels.passwordLabel} error={fieldErrors.password} className="md:col-span-2">
          <input
            type="password"
            value={form.password}
            onChange={(e) => {
              setForm((f) => ({ ...f, password: e.target.value }));
              clearError("password");
            }}
            placeholder={labels.passwordPlaceholder}
            className={inputClass(!!fieldErrors.password)}
            autoComplete="new-password"
          />
        </Field>
        <Field label={labels.age} error={fieldErrors.age}>
          <input
            type="number"
            min={13}
            max={100}
            value={form.age}
            onChange={(e) => {
              setForm((f) => ({ ...f, age: e.target.value }));
              clearError("age");
            }}
            placeholder="17"
            className={inputClass(!!fieldErrors.age)}
          />
        </Field>
        <Field label={labels.gradeClass} error={fieldErrors.gradeClass}>
          <input
            type="text"
            value={form.gradeClass}
            onChange={(e) => {
              setForm((f) => ({ ...f, gradeClass: e.target.value }));
              clearError("gradeClass");
            }}
            placeholder={labels.gradeClassPlaceholder}
            className={inputClass(!!fieldErrors.gradeClass)}
          />
        </Field>
      </div>
    </div>
  );
}

// ---------- Step 2: Skills ----------
function Step2({
  labels,
  form,
  setForm,
}: {
  labels: Labels;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const [val, setVal] = useState("");

  function add() {
    const v = val.trim();
    if (!v) return;
    if (form.skills.some((s) => s.toLowerCase() === v.toLowerCase())) {
      setVal("");
      return;
    }
    setForm((f) => ({ ...f, skills: [...f.skills, v] }));
    setVal("");
  }

  return (
    <div>
      <h2 className="text-base font-semibold text-ink-50">{labels.step2Title}</h2>
      <p className="mt-1 text-sm text-ink-400">{labels.step2Sub}</p>
      <div className="mt-6 flex items-stretch gap-2">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={labels.addSkillPlaceholder}
          className={inputClass(false)}
        />
        <button type="button" onClick={add} className="btn-primary !whitespace-nowrap">
          + {labels.addSkill}
        </button>
      </div>
      <TagList
        items={form.skills}
        onRemove={(i) => setForm((f) => ({ ...f, skills: f.skills.filter((_, idx) => idx !== i) }))}
        removeAria={labels.tagRemove}
      />
    </div>
  );
}

// ---------- Step 3: Certificates ----------
function Step3({
  labels,
  form,
  setForm,
}: {
  labels: Labels;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const [name, setName] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function add() {
    const v = name.trim();
    if (!v) return;
    setForm((f) => ({ ...f, certificates: [...f.certificates, { name: v, fileName }] }));
    setName("");
    setFileName(null);
    if (fileRef.current) fileRef.current.value = "";
  }

  return (
    <div>
      <h2 className="text-base font-semibold text-ink-50">{labels.step3Title}</h2>
      <p className="mt-1 text-sm text-ink-400">{labels.step3Sub}</p>
      <div className="mt-6 space-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={labels.certNamePlaceholder}
          className={inputClass(false)}
        />
        <div className="flex items-center gap-3">
          <label className="btn-secondary !py-2 cursor-pointer">
            <input
              ref={fileRef}
              type="file"
              className="hidden"
              accept="image/*,application/pdf"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            />
            📎 {labels.uploadFile}
          </label>
          {fileName && <span className="truncate text-xs text-ink-300">{fileName}</span>}
          <div className="flex-1" />
          <button type="button" onClick={add} className="btn-primary">
            + {labels.addCertificate}
          </button>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {form.certificates.map((c, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm text-ink-100">{c.name}</p>
              {c.fileName && <p className="truncate text-[10px] text-ink-400">📎 {c.fileName}</p>}
            </div>
            <button
              type="button"
              onClick={() =>
                setForm((f) => ({ ...f, certificates: f.certificates.filter((_, idx) => idx !== i) }))
              }
              className="ml-3 rounded-full p-1 text-ink-400 hover:bg-white/10 hover:text-ink-50"
              aria-label={labels.tagRemove}
            >
              ✕
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ---------- Step 4: Target professions ----------
function Step4({
  labels,
  form,
  setForm,
}: {
  labels: Labels;
  form: FormState;
  setForm: React.Dispatch<React.SetStateAction<FormState>>;
}) {
  const [val, setVal] = useState("");
  const [suggestions, setSuggestions] = useState<Array<{ slug: string; title: string }>>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const out = await suggestProfessions(val);
      setSuggestions(out);
    }, 150);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [val]);

  function add(title: string) {
    const v = title.trim();
    if (!v) return;
    if (form.targetProfessions.some((p) => p.toLowerCase() === v.toLowerCase())) {
      setVal("");
      return;
    }
    setForm((f) => ({ ...f, targetProfessions: [...f.targetProfessions, v] }));
    setVal("");
  }

  return (
    <div>
      <h2 className="text-base font-semibold text-ink-50">{labels.step4Title}</h2>
      <p className="mt-1 text-sm text-ink-400">{labels.step4Sub}</p>
      <div className="mt-6 flex items-stretch gap-2">
        <input
          type="text"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(val);
            }
          }}
          placeholder={labels.addProfessionPlaceholder}
          className={inputClass(false)}
        />
        <button type="button" onClick={() => add(val)} className="btn-primary !whitespace-nowrap">
          + {labels.addProfession}
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="mt-3">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-ink-500">{labels.suggestions}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.slice(0, 6).map((s) => {
              const already = form.targetProfessions.some((p) => p.toLowerCase() === s.title.toLowerCase());
              return (
                <button
                  type="button"
                  key={s.slug}
                  onClick={() => add(s.title)}
                  disabled={already}
                  className={cn(
                    "pill !text-xs transition-colors",
                    already
                      ? "border-signal-good/30 bg-signal-good/10 text-signal-good"
                      : "hover:border-accent/30 hover:bg-accent/10 hover:text-ink-50"
                  )}
                >
                  {already ? "✓ " : "+ "}{s.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <TagList
        items={form.targetProfessions}
        onRemove={(i) =>
          setForm((f) => ({
            ...f,
            targetProfessions: f.targetProfessions.filter((_, idx) => idx !== i),
          }))
        }
        removeAria={labels.tagRemove}
      />
    </div>
  );
}

// ---------- Shared bits ----------
function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">{label}</span>
      {children}
      {error && <span className="text-xs text-signal-risk">{error}</span>}
    </label>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all",
    hasError
      ? "border-signal-risk/50 focus:border-signal-risk"
      : "border-white/10 hover:border-white/15 focus:border-accent/50"
  );
}

function TagList({
  items,
  onRemove,
  removeAria,
}: {
  items: string[];
  onRemove: (idx: number) => void;
  removeAria: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      <AnimatePresence initial={false}>
        {items.map((s, i) => (
          <motion.span
            key={s + i}
            layout
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs text-ink-100"
          >
            {s}
            <button
              type="button"
              onClick={() => onRemove(i)}
              aria-label={removeAria}
              className="text-ink-400 transition-colors hover:text-ink-50"
            >
              ✕
            </button>
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

function SuccessScreen({ labels, onContinue }: { labels: Labels; onContinue: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="surface mx-auto max-w-md p-10 text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 12 }}
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-glow shadow-glow"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
          <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
      <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink-50">{labels.successTitle}</h2>
      <p className="mt-2 text-sm text-ink-300">{labels.successSub}</p>
      <button onClick={onContinue} className="btn-primary mt-6">
        {labels.goToDashboard}
      </button>
    </motion.div>
  );
}
