"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const router = useRouter();
  const { loginDemo } = useApp();
  const [email, setEmail] = useState("ahmed.raza@faisalabadterry.example.pk");
  const [password, setPassword] = useState("••••••••••••");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Enter both your work email and password to open your workspace.");
      return;
    }
    loginDemo(email.trim());
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-bg px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy text-white">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold text-navy">PakTrader</span>
            <span className="block text-xs text-muted">Exporter Intelligence Workspace</span>
          </div>
        </Link>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h1 className="text-xl font-bold text-navy">Sign in to the demo workspace</h1>
          <p className="mt-1 text-sm text-muted">
            Explore sample trade statistics, saved markets, and buyer research.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-text">
                Business email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-text focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-semibold text-text">
                  Password
                </label>
                <span className="text-xs text-blue">Demo account pre-filled</span>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-text focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-dark"
            >
              <span>Sign in to Faisalabad Terry Mills</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-slate-200 bg-bg p-3.5 text-xs text-muted">
            <div className="flex items-center gap-1.5 font-semibold text-navy">
              <Lock className="h-3.5 w-3.5 text-green" />
              <span>Demo access</span>
            </div>
            <p className="mt-1">
              Use the prefilled details. This demo stores workspace changes in this browser. Avoid entering real credentials or business data.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            New to PakTrader?{" "}
            <Link href="/signup" className="font-semibold text-blue hover:underline">
              Create an exporter account
            </Link>
          </p>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
          <ShieldCheck className="h-3.5 w-3.5 text-green" />
          <span>Prototype environment with illustrative trade & buyer data</span>
        </p>
      </div>
    </div>
  );
}
