"use client";

import { useTranslations } from "next-intl";
import { useState, useCallback } from "react";
import { useAuth } from "@/providers/AuthProvider";
import { useRouter, useParams } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const t = useTranslations("login");
  const { login } = useAuth();
  const router = useRouter();
  const locale = useParams().locale as string;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!email.trim() || !password) return;

      setIsSubmitting(true);
      setError("");

      try {
        await login(email.trim(), password);
        try {
          const res = await fetch("/api/servers");
          const data = await res.json();
          const firstServer = data?.servers?.[0]?.uuid || "f4791cf7";
          router.push(`/${locale}/servers/${firstServer}/console`);
        } catch {
          router.push(`/${locale}/servers/f4791cf7/console`);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : t("error.invalidCredentials"));
      } finally {
        setIsSubmitting(false);
      }
    },
    [email, password, login, router, locale, t]
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md mx-4"
      >
        <div className="bg-surface border border-border rounded-xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <img src="/logo-nyx.jpg" alt="NYX Hosting" className="w-16 h-16 rounded-xl object-cover mx-auto mb-3" />
            <h1 className="text-2xl font-bold text-text-primary">NYX Hosting</h1>
            <p className="mt-1 text-sm text-text-muted">{t("subtitle")}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
                {t("emailLabel")}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("emailPlaceholder")}
                className="w-full px-4 py-2.5 bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-text-muted text-sm"
                autoFocus
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-text-primary mb-1.5">
                {t("passwordLabel")}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("passwordPlaceholder")}
                className="w-full px-4 py-2.5 bg-surface-alt text-text-primary rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-text-muted text-sm"
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-danger"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !email.trim() || !password}
              className="w-full py-2.5 bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors text-sm"
            >
              {isSubmitting ? t("submitting") : t("submit")}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-text-muted">
            NYX Hosting Panel v0.1.0
          </p>
        </div>
      </motion.div>
    </div>
  );
}
