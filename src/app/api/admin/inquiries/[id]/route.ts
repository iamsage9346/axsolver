import { NextResponse } from "next/server";
import { updateInquiryStatus } from "@/lib/inquiries";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json().catch(() => null);

  if (body?.status !== "신규" && body?.status !== "확인완료") {
    return NextResponse.json({ error: "잘못된 상태 값입니다." }, { status: 400 });
  }

  try {
    await updateInquiryStatus(id, body.status);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to update inquiry status", error);
    return NextResponse.json({ error: "상태 변경 중 오류가 발생했습니다." }, { status: 500 });
  }
}
