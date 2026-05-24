import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/session";
import { getDict } from "@/lib/i18n";
import SignupForm from "./signup-form";

export default async function SignupPage() {
  const d = await getDict();
  const current = await getCurrentUser();
  // If already signed in (has password set), bounce to dashboard.
  if (current && current.passwordHash) redirect("/dashboard");

  return (
    <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-3xl items-start justify-center px-4 pb-16 pt-4 md:px-6">
      <BackgroundBlobs />
      <div className="relative w-full">
        <SignupForm
          labels={{
            signupTitle: d.auth.signupTitle,
            signupSub: d.auth.signupSub,
            stepOfLabels: [
              d.auth.stepOf(1, 4),
              d.auth.stepOf(2, 4),
              d.auth.stepOf(3, 4),
              d.auth.stepOf(4, 4),
            ],
            step1Title: d.auth.step1Title,
            step1Sub: d.auth.step1Sub,
            fullName: d.auth.fullName,
            fullNamePlaceholder: d.auth.fullNamePlaceholder,
            emailLabel: d.auth.emailLabel,
            emailPlaceholder: d.auth.emailPlaceholder,
            passwordLabel: d.auth.passwordLabel,
            passwordPlaceholder: d.auth.passwordPlaceholder,
            age: d.auth.age,
            gradeClass: d.auth.gradeClass,
            gradeClassPlaceholder: d.auth.gradeClassPlaceholder,
            step2Title: d.auth.step2Title,
            step2Sub: d.auth.step2Sub,
            addSkillPlaceholder: d.auth.addSkillPlaceholder,
            addSkill: d.auth.addSkill,
            step3Title: d.auth.step3Title,
            step3Sub: d.auth.step3Sub,
            certNamePlaceholder: d.auth.certNamePlaceholder,
            addCertificate: d.auth.addCertificate,
            uploadFile: d.auth.uploadFile,
            step4Title: d.auth.step4Title,
            step4Sub: d.auth.step4Sub,
            addProfessionPlaceholder: d.auth.addProfessionPlaceholder,
            addProfession: d.auth.addProfession,
            suggestions: d.auth.suggestions,
            back: d.auth.back,
            next: d.auth.next,
            skip: d.auth.skip,
            createAccount: d.auth.createAccount,
            creating: d.auth.creating,
            successTitle: d.auth.successTitle,
            successSub: d.auth.successSub,
            goToDashboard: d.auth.goToDashboard,
            orContinue: d.auth.orContinue,
            continueGoogle: d.auth.continueGoogle,
            continueGithub: d.auth.continueGithub,
            socialNote: d.auth.socialNote,
            hasAccount: d.auth.hasAccount,
            loginPrompt: d.auth.loginPrompt,
            tagRemove: d.auth.tagRemove,
            errors: {
              nameRequired: d.auth.nameRequired,
              invalidEmail: d.auth.invalidEmail,
              passwordTooShort: d.auth.passwordTooShort,
              ageInvalid: d.auth.ageInvalid,
              gradeRequired: d.auth.gradeRequired,
              emailExists: d.auth.emailExists,
            },
          }}
        />
      </div>
    </div>
  );
}

function BackgroundBlobs() {
  return (
    <>
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-accent/25 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-72 w-72 rounded-full bg-signal-good/15 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-80 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-glow/15 blur-[140px]" />
    </>
  );
}
