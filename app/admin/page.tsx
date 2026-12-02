import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import LoginForm from "@/components/admin/LoginForm";
import { adminConfigured, isAdminAuthenticated } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) redirect("/admin/dashboard");
  const configured = adminConfigured();

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-4 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-electric/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-0 h-72 w-72 rounded-full bg-lime/10 blur-3xl" />

      <div className="relative w-full max-w-[400px]">
        <div className="flex items-center justify-between">
          <Logo tone="dark" href="/" />
          <Link
            href="/"
            className="text-[11px] font-medium text-white/45 transition-colors hover:text-white"
          >
            ← Back to website
          </Link>
        </div>

        <div className="mt-8 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-7">
          <span className="rounded-full border border-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/55">
            Staff only
          </span>
          <h1 className="mt-4 font-display text-[24px] font-extrabold leading-tight">
            Inquiry dashboard
          </h1>
          <p className="mt-1.5 text-[12px] leading-relaxed text-white/50">
            Sign in to view and manage website inquiries. Sessions expire after
            eight hours.
          </p>

          {configured ? (
            <LoginForm />
          ) : (
            <div className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-[11.5px] leading-relaxed text-amber-100">
              <p className="font-bold">Admin access is not configured.</p>
              <p className="mt-1">
                Set <code className="font-mono">ADMIN_PASSWORD</code> (minimum 8
                characters) and <code className="font-mono">ADMIN_SESSION_SECRET</code>{" "}
                in your environment, then restart the server.
              </p>
            </div>
          )}
        </div>

        <p className="mt-5 text-center text-[10.5px] leading-relaxed text-white/30">
          Inquiries are stored on this server. Only the site owners have the
          password.
        </p>
      </div>
    </div>
  );
}
