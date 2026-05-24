"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { logoutAction } from "@/app/actions/auth";

type Labels = { account: string; logout: string; dashboard: string };

export default function AccountMenu({
  user,
  labels,
}: {
  user: { id: string; email: string; fullName: string | null };
  labels: Labels;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const initials = (user.fullName || user.email || "?")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative ml-1" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-glow text-xs font-semibold text-white shadow-glow"
      >
        {initials}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 origin-top-right overflow-hidden rounded-xl border border-white/10 bg-ink-900/95 p-2 shadow-xl backdrop-blur-xl"
          >
            <div className="px-3 pb-2 pt-1.5">
              <p className="truncate text-sm font-medium text-ink-50">
                {user.fullName || labels.account}
              </p>
              <p className="truncate text-xs text-ink-400">{user.email}</p>
            </div>
            <div className="my-1 h-px bg-white/10" />
            <Link
              href="/dashboard"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-ink-200 transition-colors hover:bg-white/5 hover:text-ink-50"
            >
              {labels.dashboard}
            </Link>
            <button
              type="button"
              disabled={pending}
              onClick={() => startTransition(() => logoutAction())}
              className="block w-full rounded-lg px-3 py-2 text-left text-sm text-signal-risk transition-colors hover:bg-signal-risk/10"
            >
              {labels.logout}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
