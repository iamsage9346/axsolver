import { NextResponse } from "next/server";
import { createInquiry } from "@/lib/inquiries";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.company !== "string" ||
    typeof body.contact !== "string" ||
    typeof body.message !== "string" ||
    !body.name.trim() ||
    !body.company.trim() ||
    !body.contact.trim() ||
    !body.message.trim()
  ) {
    return NextResponse.json({ error: "필수 항목을 모두 입력해 주세요." }, { status: 400 });
  }

  try {
    const inquiry = await createInquiry({
      name: body.name.trim(),
      company: body.company.trim(),
      contact: body.contact.trim(),
      message: body.message.trim(),
    });
    return NextResponse.json({ inquiry }, { status: 201 });
  } catch (error) {
    console.error("Failed to create inquiry", error);
    return NextResponse.json({ error: "문의 접수 중 오류가 발생했습니다." }, { status: 500 });
  }
}
