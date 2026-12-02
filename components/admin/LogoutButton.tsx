"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  return (
    <button
      type="button"
      disabled={loading}
      onClick={async () => {
        setLoading(true);
        try {
          await fetch("/api/admin/logout", { method: "POST" });
          router.replace("/admin");
          router.refresh();
        } finally {
          setLoading(false);
        }
      }}
      className="rounded-full border border-ink/15 px-3.5 py-1.5 text-[11.5px] font-semibold text-ink transition-colors hover:border-ink/40 disabled:opacity-60"
    >
      {loading ? "Signing out…" : "Sign out"}
    </button>
  );
}
