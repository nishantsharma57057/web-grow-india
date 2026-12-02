"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      setError("Enter the admin password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setError(data?.message || "Sign-in failed. Please try again.");
        setLoading(false);
        return;
      }

      setPassword("");
      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label htmlFor="admin-password" className="label">
        Admin password
      </label>
      <input
        id="admin-password"
        name="password"
        type="password"
        autoComplete="current-password"
        className="field"
        value={password}
        onChange={(event) => {
          setPassword(event.target.value);
          setError("");
        }}
        placeholder="••••••••••"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "login-error" : undefined}
        autoFocus
      />
      {error ? (
        <p id="login-error" role="alert" className="error-text">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? (
          <>
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink/25 border-t-ink" />
            Signing in…
          </>
        ) : (
          "Sign in to dashboard"
        )}
      </button>
    </form>
  );
}
