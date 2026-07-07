"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import type { InquiryStatus } from "@/lib/inquiries";

export function InquiryStatusToggle({ id, status }: { id: string; status: InquiryStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isNew = status === "신규";

  async function toggle() {
    setLoading(true);
    await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: isNew ? "확인완료" : "신규" }),
    });
    setLoading(false);
    router.refresh();
  }

  return (
    <button onClick={toggle} disabled={loading} className="self-start">
      <Badge>
        <span className={`h-1.5 w-1.5 rounded-full ${isNew ? "bg-accent" : "bg-fg-subtle"}`} />
        {loading ? "변경 중..." : status}
      </Badge>
    </button>
  );
}
