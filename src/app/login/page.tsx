"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("ceo@nilex.ai");
  const [password, setPassword] = useState("demo1234");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);
    if (result.ok) {
      router.push("/dashboard");
    } else {
      setError(result.error ?? "Something went wrong.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-nile-teal px-6">
      <div className="w-full max-w-sm">
        <Link href="/" className="font-display text-2xl font-semibold text-papyrus">
          NILEX<span className="text-citrus">.AI</span>
        </Link>
        <p className="mt-2 font-data text-xs tracking-wide text-papyrus/60">
          PARTNER MANIFEST ACCESS
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-2xl bg-papyrus p-7">
          <div>
            <label htmlFor="email" className="block text-xs font-medium text-ink-soft">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-sand-line bg-papyrus-soft px-3 py-2.5 text-sm text-ink outline-none focus:border-citrus"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-xs font-medium text-ink-soft">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-sand-line bg-papyrus-soft px-3 py-2.5 text-sm text-ink outline-none focus:border-citrus"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-citrus/10 px-3 py-2 text-sm text-citrus-deep" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-nile-teal py-2.5 text-sm font-semibold text-papyrus transition hover:bg-nile-teal-deep disabled:opacity-60"
          >
            {isSubmitting ? "Signing in…" : "Sign in"}
          </button>

          <p className="pt-1 text-center text-xs text-ink-soft">
            Demo credentials are pre-filled &mdash; this build authenticates against a mock
            repository, not a live server.
          </p>
        </form>
      </div>
    </main>
  );
}
