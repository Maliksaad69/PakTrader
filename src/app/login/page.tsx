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
    <div className="flex min-h-screen flex-col justify-center bg-[#F5F7FA] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17365D] text-white">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold text-[#17365D]">Pakistan Export Copilot</span>
            <span className="block text-xs text-[#667085]">Exporter Intelligence Workspace</span>
          </div>
        </Link>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h1 className="text-xl font-bold text-[#17365D]">Sign in to your workspace</h1>
          <p className="mt-1 text-sm text-[#667085]">
            Access verified trade statistics, saved markets, and buyer research.
          </p>

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-[#B42318]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-[#1F2937]">
                Business email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
              />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-xs font-semibold text-[#1F2937]">
                  Password
                </label>
                <span className="text-xs text-[#2F75B5]">Demo account pre-filled</span>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#17365D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#102642]"
            >
              <span>Sign in to Faisalabad Terry Mills</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 rounded-xl border border-slate-200 bg-[#F5F7FA] p-3.5 text-xs text-[#667085]">
            <div className="flex items-center gap-1.5 font-semibold text-[#17365D]">
              <Lock className="h-3.5 w-3.5 text-[#198754]" />
              <span>Workspace isolation & data privacy</span>
            </div>
            <p className="mt-1">
              Uploaded price sheets, certificates, and buyer notes remain strictly private to your
              company workspace.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-[#667085]">
            New to Pakistan Export Copilot?{" "}
            <Link href="/signup" className="font-semibold text-[#2F75B5] hover:underline">
              Create an exporter account
            </Link>
          </p>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-[#667085]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#198754]" />
          <span>Prototype environment with illustrative trade & buyer data</span>
        </p>
      </div>
    </div>
  );
}
