import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import LogoutButton from "@/components/admin/LogoutButton";
import InquiryManager from "@/components/admin/InquiryManager";
import { isAdminAuthenticated } from "@/lib/auth";
import { countInquiries, listInquiries } from "@/lib/db";

export const metadata: Metadata = {
  title: "Inquiries",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin");

  const inquiries = listInquiries();
  const counts = countInquiries();

  return (
    <div className="min-h-screen bg-paper">
      <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
        <div className="container-x flex h-[64px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="hidden h-6 w-px bg-line sm:block" />
            <div className="hidden sm:block">
              <p className="text-[12.5px] font-bold text-ink">Inquiry dashboard</p>
              <p className="text-[10px] text-slate">
                {counts.new} new · {counts.total} total
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden rounded-full border border-ink/15 px-3.5 py-1.5 text-[11.5px] font-semibold text-ink transition-colors hover:border-ink/40 sm:block"
            >
              View website
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="container-x py-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-display text-[24px] font-extrabold text-ink">
              Website inquiries
            </h1>
            <p className="mt-1 text-[12px] text-slate">
              Every inquiry submitted through the website, newest first. Status
              changes are saved immediately.
            </p>
          </div>
          <p className="rounded-full bg-cream px-3 py-1.5 text-[10.5px] font-medium text-slate ring-1 ring-line">
            Replies go out from your own phone or email
          </p>
        </div>

        <div className="mt-6">
          <InquiryManager
            initialInquiries={inquiries}
            notificationConfigured={Boolean(
              process.env.ADMIN_NOTIFY_WEBHOOK?.trim(),
            )}
          />
        </div>

        <p className="mt-8 text-[10.5px] leading-relaxed text-slate/70">
          Data is stored in SQLite at{" "}
          <code className="font-mono">
            {process.env.DB_PATH?.trim() || "data/webgrow.db"}
          </code>
          . Back this file up regularly. Inquiries contain personal contact
          details — do not share the dashboard link or password.
        </p>
      </main>
    </div>
  );
}
