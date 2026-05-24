import Link from "next/link";
import { getDict, getLocale } from "@/lib/i18n";
import LocaleSwitcher from "./locale-switcher";
import { getCurrentUser } from "@/lib/session";
import AccountMenu from "./account-menu";

export default async function Nav() {
  const d = await getDict();
  const locale = await getLocale();
  const user = await getCurrentUser();
  const isAuthed = !!(user && user.passwordHash);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-ink-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-6 w-6">
            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-accent to-accent-glow shadow-glow" />
            <div className="absolute inset-[3px] rounded-[5px] bg-ink-950" />
            <div className="absolute inset-[7px] rounded-full bg-accent-glow" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-ink-50">{d.common.brand}</span>
          <span className="pill ml-2 hidden sm:inline-flex">{d.common.beta}</span>
        </Link>
        <div className="flex items-center gap-1">
          <Link className="btn-ghost hidden md:inline-flex" href="/dashboard">
            {d.nav.dashboard}
          </Link>
          <Link className="btn-ghost hidden md:inline-flex" href="/careers">
            {d.nav.explore}
          </Link>
          <Link className="btn-ghost hidden lg:inline-flex" href="/universities">
            {d.universities.navLabel}
          </Link>
          <Link className="btn-ghost hidden lg:inline-flex" href="/pathways">
            {d.pathways.navLabel}
          </Link>
          <Link className="btn-ghost hidden md:inline-flex" href="/roadmap">
            {d.nav.roadmap}
          </Link>

          {isAuthed ? (
            <AccountMenu
              user={{ id: user!.id, email: user!.email ?? "", fullName: user!.fullName ?? null }}
              labels={{
                account: d.auth.account,
                logout: d.auth.logout,
                dashboard: d.nav.dashboard,
              }}
            />
          ) : (
            <>
              <Link className="btn-ghost ml-2 hidden sm:inline-flex" href="/login">
                {d.auth.loginLink}
              </Link>
              <Link className="btn-primary ml-1 !py-2 !px-4 !text-xs" href="/signup">
                {d.auth.signupLink}
              </Link>
            </>
          )}

          <LocaleSwitcher current={locale} />
        </div>
      </div>
    </nav>
  );
}
