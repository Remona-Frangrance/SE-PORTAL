"use client";
import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";
import { signIn } from "@/actions/auth";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button className="btn w-full" disabled={pending}>
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export default function Login() {
  const [state, action] = useFormState(signIn, null);
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <form action={action} className="w-full max-w-sm space-y-4 overflow-hidden rounded-2xl border border-line bg-surface p-8 shadow-lg border-t-4 border-t-indigo-600">
        <div>
          <span className="inline-block rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">GMIU · BET1CE12303</span>
          <h1 className="mt-2 text-xl font-bold bg-gradient-to-r from-indigo-600 to-emerald-600 dark:from-indigo-300 dark:to-emerald-300 bg-clip-text text-transparent">Software Engineering Portal</h1>
          <p className="text-sm text-muted">Sign in with your registered email and password.</p>
        </div>
        <label className="block text-sm">Email<input name="email" type="email" required autoComplete="email" className="input mt-1" /></label>
        <label className="block text-sm">Password<input name="password" type="password" required autoComplete="current-password" className="input mt-1" /></label>
        {state?.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
        <Submit />
        <div className="border-t border-line pt-3 text-center text-xs text-muted">
          New student?{" "}
          <Link href="/register" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            Register &amp; set your password →
          </Link>
        </div>
      </form>
    </main>
  );
}
