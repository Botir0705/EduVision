"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { loginAction } from "@/app/actions/auth";

type Labels = {
  welcomeBack: string;
  welcomeBackSub: string;
  loginTitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  rememberMe: string;
  forgotPassword: string;
  loginCta: string;
  loggingIn: string;
  noAccount: string;
  signupPrompt: string;
  orContinue: string;
  continueGoogle: string;
  continueGithub: string;
  socialNote: string;
};

export default function LoginForm({ labels }: { labels: Labels }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    startTransition(async () => {
      const res = await loginAction({ email, password, remember });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push("/dashboard");
    });
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="surface p-6 md:p-8"
    >
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-soft">{labels.welcomeBack}</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-ink-50 md:text-3xl">
          {labels.loginTitle}
        </h1>
        <p className="mt-1 text-sm text-ink-400">{labels.welcomeBackSub}</p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-ink-400">
            {labels.emailLabel}
          </span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={labels.emailPlaceholder}
            autoComplete="email"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-500 transition-all hover:border-white/15 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-widest text-ink-400">
            <span>{labels.passwordLabel}</span>
            <a className="text-accent-soft normal-case opacity-80 hover:text-accent-glow" href="#" onClick={(e) => e.preventDefault()}>
              {labels.forgotPassword}
            </a>
          </span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={labels.passwordPlaceholder}
            autoComplete="current-password"
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-ink-50 placeholder:text-ink-500 transition-all hover:border-white/15 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/30"
          />
        </label>

        <label className="flex items-center gap-2 text-xs text-ink-300">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-3.5 w-3.5 rounded border-white/20 bg-white/[0.04] text-accent accent-accent"
          />
          {labels.rememberMe}
        </label>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-signal-risk/30 bg-signal-risk/10 px-4 py-3 text-sm text-signal-risk"
          >
            {error}
          </motion.div>
        )}

        <button type="submit" disabled={pending} className="btn-primary w-full">
          {pending ? labels.loggingIn : labels.loginCta}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3 text-[10px] uppercase tracking-widest text-ink-500">
        <span className="h-px flex-1 bg-white/10" />
        <span>{labels.orContinue}</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <div className="space-y-2">
        <SocialButton label={labels.continueGoogle} icon="G" />
        <SocialButton label={labels.continueGithub} icon="GH" />
        <p className="text-center text-[10px] text-ink-500">{labels.socialNote}</p>
      </div>

      <p className="mt-6 text-center text-xs text-ink-400">
        {labels.noAccount}{" "}
        <Link href="/signup" className="text-accent-soft hover:text-accent-glow">
          {labels.signupPrompt}
        </Link>
      </p>
    </motion.div>
  );
}

function SocialButton({ label, icon }: { label: string; icon: string }) {
  return (
    <button
      type="button"
      disabled
      className="flex w-full items-center justify-center gap-3 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-ink-300 opacity-60 transition-colors hover:bg-white/[0.05]"
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px] font-semibold">
        {icon}
      </span>
      {label}
    </button>
  );
}
