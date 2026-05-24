import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getDict } from "@/lib/i18n";
import LoginForm from "./login-form";

export default async function LoginPage() {
  const d = await getDict();
  const current = await getCurrentUser();
  if (current && current.passwordHash) redirect("/dashboard");

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-md items-center justify-center px-4 pb-16 pt-4">
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-accent/25 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-72 w-72 rounded-full bg-accent-glow/15 blur-[120px]" />

      <div className="relative w-full">
        <LoginForm
          labels={{
            welcomeBack: d.auth.welcomeBack,
            welcomeBackSub: d.auth.welcomeBackSub,
            loginTitle: d.auth.loginTitle,
            emailLabel: d.auth.emailLabel,
            emailPlaceholder: d.auth.emailPlaceholder,
            passwordLabel: d.auth.passwordLabel,
            passwordPlaceholder: d.auth.passwordPlaceholder,
            rememberMe: d.auth.rememberMe,
            forgotPassword: d.auth.forgotPassword,
            loginCta: d.auth.loginCta,
            loggingIn: d.auth.loggingIn,
            noAccount: d.auth.noAccount,
            signupPrompt: d.auth.signupPrompt,
            orContinue: d.auth.orContinue,
            continueGoogle: d.auth.continueGoogle,
            continueGithub: d.auth.continueGithub,
            socialNote: d.auth.socialNote,
          }}
        />
      </div>
    </div>
  );
}
