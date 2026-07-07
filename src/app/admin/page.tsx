import { listInquiries, isUsingSupabase } from "@/lib/inquiries";
import { GlowBackground } from "@/components/ui/glow-background";
import { GlassCard } from "@/components/ui/glass-card";
import { InquiryStatusToggle } from "@/components/admin/inquiry-status-toggle";
import { LogoutButton } from "@/components/admin/logout-button";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const inquiries = await listInquiries();

  return (
    <>
      <GlowBackground />
      <main className="min-h-screen px-6 py-16">
        <div className="mx-auto flex max-w-5xl flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-fg">문의 관리</h1>
              <p className="mt-1 text-sm text-fg-muted">
                저장소:{" "}
                {isUsingSupabase()
                  ? "Supabase"
                  : "로컬 파일 (.data/inquiries.json) — Supabase 미설정 상태"}
              </p>
            </div>
            <LogoutButton />
          </div>

          {inquiries.length === 0 ? (
            <GlassCard className="p-8 text-center text-sm text-fg-muted">
              아직 접수된 문의가 없습니다.
            </GlassCard>
          ) : (
            <div className="flex flex-col gap-4">
              {inquiries.map((inquiry) => (
                <GlassCard key={inquiry.id} className="flex flex-col gap-3 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-fg">{inquiry.name}</span>
                      <span className="text-xs text-fg-subtle">{inquiry.company}</span>
                    </div>
                    <span className="text-xs text-fg-subtle">
                      {new Date(inquiry.created_at).toLocaleString("ko-KR", {
                        timeZone: "Asia/Seoul",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-fg-muted">{inquiry.contact}</p>
                  <p className="text-sm leading-relaxed text-fg">{inquiry.message}</p>
                  <InquiryStatusToggle id={inquiry.id} status={inquiry.status} />
                </GlassCard>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
