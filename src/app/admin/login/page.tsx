"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { GlowBackground } from "@/components/ui/glow-background";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/admin");
      router.refresh();
      return;
    }

    const data = await res.json().catch(() => null);
    setError(data?.error ?? "로그인에 실패했습니다.");
  }

  return (
    <>
      <GlowBackground />
      <main className="flex min-h-screen items-center justify-center px-6">
        <GlassCard strong className="w-full max-w-sm p-8">
          <h1 className="text-xl font-semibold text-fg">관리자 로그인</h1>
          <p className="mt-1 text-sm text-fg-muted">문의 목록을 확인하려면 비밀번호를 입력하세요.</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="비밀번호"
              className="w-full rounded-2xl border border-glass-border bg-glass px-4 py-3 text-sm text-fg outline-none backdrop-blur-2xl focus:border-glass-border-strong"
            />
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "확인 중..." : "로그인"}
            </Button>
            {error ? <p className="text-sm text-red-400">{error}</p> : null}
          </form>
        </GlassCard>
      </main>
    </>
  );
}
