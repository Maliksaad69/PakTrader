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
    <div className="flex min-h-screen flex-col justify-center bg-[#F5F7FA] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#17365D] text-white">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-bold text-[#17365D]">Pakistan Export Copilot</span>
            <span className="block text-xs text-[#667085]">Create Exporter Workspace</span>
          </div>
        </Link>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
          <h1 className="text-xl font-bold text-[#17365D]">Create your export workspace</h1>
          <p className="mt-1 text-sm text-[#667085]">
            Set up a private workspace for your company’s products, HS codes, and market research.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-[#1F2937]">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="companyName" className="block text-xs font-semibold text-[#1F2937]">
                  Company name
                </label>
                <input
                  id="companyName"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-xs font-semibold text-[#1F2937]">
                  City in Pakistan
                </label>
                <select
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#2F75B5] focus:outline-none"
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
              <label htmlFor="signupEmail" className="block text-xs font-semibold text-[#1F2937]">
                Work email
              </label>
              <input
                id="signupEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
              />
            </div>

            <div>
              <label htmlFor="signupPassword" className="block text-xs font-semibold text-[#1F2937]">
                Password
              </label>
              <input
                id="signupPassword"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#2F75B5] focus:outline-none focus:ring-2 focus:ring-[#D9EAF7]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#17365D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#102642]"
            >
              <span>Continue to Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#F5F7FA] p-3 text-xs text-[#667085]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#198754]" />
            <span>
              Your business profile is never displayed publicly or shared with competing exporters.
            </span>
          </div>

          <p className="mt-5 text-center text-xs text-[#667085]">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-[#2F75B5] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
