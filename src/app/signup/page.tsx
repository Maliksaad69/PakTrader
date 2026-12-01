"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SignupPage() {
  const router = useRouter();
  const { updateCompanyProfile, loginDemo } = useApp();

  const [fullName, setFullName] = useState("Ahmed Raza");
  const [companyName, setCompanyName] = useState("Faisalabad Terry Mills Pvt. Ltd.");
  const [city, setCity] = useState("Faisalabad");
  const [email, setEmail] = useState("ahmed.raza@faisalabadterry.example.pk");
  const [password, setPassword] = useState("ExporterDemo2026!");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyProfile({
      contactName: fullName.trim() || "Ahmed Raza",
      companyName: companyName.trim() || "Faisalabad Terry Mills Pvt. Ltd.",
      city: city.trim() || "Faisalabad",
      email: email.trim(),
    });
    loginDemo(email.trim());
    router.push("/onboarding");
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
            <span className="block text-xs text-muted">Create Exporter Workspace</span>
          </div>
        </Link>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h1 className="text-xl font-bold text-navy">Create a demo workspace</h1>
          <p className="mt-1 text-sm text-muted">
            Try company setup with example products, HS codes, and market research.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-text">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="companyName" className="block text-xs font-semibold text-text">
                  Company name
                </label>
                <input
                  id="companyName"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-xs font-semibold text-text">
                  City in Pakistan
                </label>
                <select
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue focus:outline-none"
                >
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Sialkot">Sialkot</option>
                  <option value="Multan">Multan</option>
                  <option value="Islamabad">Islamabad</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="signupEmail" className="block text-xs font-semibold text-text">
                Work email
              </label>
              <input
                id="signupEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
              />
            </div>

            <div>
              <label htmlFor="signupPassword" className="block text-xs font-semibold text-text">
                Password
              </label>
              <input
                id="signupPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue focus:outline-none focus:ring-2 focus:ring-light-blue"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-dark"
            >
              <span>Continue to Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2 rounded-lg bg-bg p-3 text-xs text-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-green" />
            <span>
              Use example details. This demo stores profile changes in this browser.
            </span>
          </div>

          <p className="mt-5 text-center text-xs text-muted">
            Returning to the demo?{" "}
            <Link href="/login" className="font-semibold text-blue hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
