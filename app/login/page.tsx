"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { usePreferences } from "@/context/PreferencesContext";
import { portalCopy } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button, Input } from "@/components/ui/Primitives";
import { Skeleton } from "@/components/ui/Skeleton";

export default function LoginPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { locale } = usePreferences();
  const copy = portalCopy[locale];
  const t = copy.login;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<"email" | "password" | "both" | null>(null);
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace("/dashboard");
    }
  }, [authLoading, user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setErrorField(null);
    setInfo("");

    if (!email.trim()) {
      setError(t.errors.emptyEmail);
      setErrorField("email");
      return;
    }
    if (!password.trim()) {
      setError(t.errors.emptyPassword);
      setErrorField("password");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.push("/dashboard");
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === "auth/invalid-email") {
        setError(t.errors.invalidEmail);
        setErrorField("email");
      } else if (code === "auth/too-many-requests") {
        setError(t.errors.tooManyRequests);
        setErrorField("both");
      } else if (code === "auth/user-not-found") {
        setError(t.errors.userNotFound);
        setErrorField("email");
      } else if (code === "auth/wrong-password") {
        setError(t.errors.wrongPassword);
        setErrorField("password");
      } else {
        setError(t.errors.genericInvalid);
        setErrorField("both");
      }
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setErrorField(null);
    setInfo("");

    if (!email.trim()) {
      setError(t.errors.enterEmailFirst);
      setErrorField("email");
      return;
    }

    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setInfo(t.resetSent);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      setError(
        code === "auth/invalid-email"
          ? t.errors.invalidEmail
          : code === "auth/too-many-requests"
            ? t.errors.tooManyRequests
            : t.errors.resetFailed
      );
      setErrorField("email");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] p-6">
        <div className="w-full max-w-sm space-y-4">
          <Skeleton className="mx-auto h-8 w-40" />
          <Skeleton className="h-64 w-full" />
          <p className="text-center text-xs text-[var(--text-secondary)]">
            {t.checkingSession}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] lg:grid-cols-12">
      {/* Left Auth Column */}
      <div className="flex flex-col justify-between px-5 py-6 sm:px-10 lg:col-span-7 lg:px-14">
        <header className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label={t.backHome}
            className="inline-flex items-center gap-2.5 py-1 pr-2"
          >
            <Image
              src="/HV_logo_TM_nobg.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
              priority
            />
            <span>
              <span className="block text-sm font-bold leading-tight">
                AIM <span className="text-[var(--text-secondary)]">×</span> SAAYA
              </span>
              <span className="block text-xs text-[var(--text-secondary)]">
                {t.portalSubtitle}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <LanguageSwitcher label={copy.common.language} compact />
          </div>
        </header>

        <main className="mx-auto my-10 w-full max-w-[420px]">
          <form onSubmit={handleLogin} noValidate className="panel p-6 sm:p-8">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {t.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {t.subtitle}
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-[var(--text-primary)]"
                >
                  {t.emailLabel}
                </label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  aria-invalid={errorField === "email" || errorField === "both"}
                  aria-describedby={error ? "login-error" : undefined}
                  placeholder={t.emailPlaceholder}
                />
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {t.passwordLabel}
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={loading}
                    className="min-h-10 px-1 text-xs font-semibold text-[var(--brand-secondary)] hover:underline"
                  >
                    {t.forgotPassword}
                  </button>
                </div>

                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    aria-invalid={errorField === "password" || errorField === "both"}
                    aria-describedby={error ? "login-error" : undefined}
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? t.hidePassword : t.showPassword}
                    className="absolute right-1 top-0 flex h-11 w-11 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <p
                id="login-error"
                role="alert"
                className="mt-4 rounded-md border border-[var(--offline-text)]/25 bg-[var(--offline-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--offline-text)]"
              >
                {error}
              </p>
            )}

            {info && (
              <p
                role="status"
                className="mt-4 rounded-md border border-[var(--online-text)]/25 bg-[var(--online-bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--online-text)]"
              >
                {info}
              </p>
            )}

            <Button type="submit" variant="primary" disabled={loading} className="mt-6 w-full">
              {loading ? t.signingIn : t.signIn}
            </Button>

            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <div className="text-xs font-semibold text-[var(--text-primary)]">
                {t.needAccountTitle}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t.needAccountBody}
              </p>
              <a
                href="https://www.harit-vikas.com/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-secondary)] hover:underline"
              >
                <span>{t.contactTeam}</span>
                <ArrowRight size={13} aria-hidden="true" />
              </a>
            </div>
          </form>
        </main>

        <footer className="text-xs text-[var(--text-secondary)]">
          © {new Date().getFullYear()} Harit Vikas Technology Pvt Ltd
        </footer>
      </div>

      {/* Right Hardware Studio Column */}
      <aside className="hidden border-l border-[#24362B] bg-[#14241B] p-12 text-[#F1F0EA] lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.16em] text-[#A8C2AF] uppercase">
            {t.showcaseEyebrow}
          </div>
          <h2 className="mt-3 max-w-md text-3xl font-bold leading-tight tracking-tight text-white">
            {t.showcaseTitle}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C2D1C6]">
            {t.showcaseBody}
          </p>
        </div>

        <div className="my-8 flex items-center justify-center">
          <div className="relative h-80 w-60">
            <Image
              src="/aim-probe-cutout.png"
              alt=""
              fill
              sizes="240px"
              className="object-contain drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>

        <div className="border-t border-[#283C30] pt-4 text-xs font-medium text-[#A8C2AF]">
          AIM Field Hardware · SAAYA Telemetry Platform
        </div>
      </aside>
    </div>
  );
}
