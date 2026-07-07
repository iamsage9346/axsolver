"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";

type SubmitState = "idle" | "loading" | "success" | "error";

export function InquiryForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      company: formData.get("company"),
      contact: formData.get("contact"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "문의 접수 중 문제가 발생했습니다.");
      }

      setState("success");
      form.reset();
    } catch (error) {
      setState("error");
      setErrorMessage(error instanceof Error ? error.message : "문의 접수 중 문제가 발생했습니다.");
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-glass-border bg-glass px-4 py-3 text-sm text-fg placeholder:text-fg-subtle outline-none backdrop-blur-2xl focus:border-glass-border-strong";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="이름" className={inputClass} />
        <input name="company" required placeholder="회사명" className={inputClass} />
      </div>
      <input
        name="contact"
        required
        placeholder="연락처 (전화번호 또는 이메일)"
        className={inputClass}
      />
      <textarea
        name="message"
        required
        rows={4}
        placeholder="어떤 업무에 AI 도입을 고민하고 계신가요?"
        className={inputClass}
      />

      <Button type="submit" variant="primary" disabled={state === "loading"} className="self-start">
        {state === "loading" ? "전송 중..." : "문의 보내기"}
      </Button>

      {state === "success" ? (
        <p className="text-sm text-accent">문의가 접수되었습니다. 빠르게 연락드리겠습니다.</p>
      ) : null}
      {state === "error" ? (
        <p className="text-sm text-red-400">{errorMessage}</p>
      ) : null}
    </form>
  );
}
