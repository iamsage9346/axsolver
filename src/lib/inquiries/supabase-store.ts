import { createClient } from "@supabase/supabase-js";
import type { Inquiry, InquiryStatus, NewInquiry } from "./types";

function getClient() {
  const url = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) return null;

  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

export function isSupabaseConfigured() {
  return getClient() !== null;
}

export async function listInquiries(): Promise<Inquiry[]> {
  const client = getClient();
  if (!client) throw new Error("Supabase가 설정되어 있지 않습니다.");

  const { data, error } = await client
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data as Inquiry[];
}

export async function createInquiry(input: NewInquiry): Promise<Inquiry> {
  const client = getClient();
  if (!client) throw new Error("Supabase가 설정되어 있지 않습니다.");

  const { data, error } = await client
    .from("inquiries")
    .insert({ ...input, status: "신규" })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Inquiry;
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const client = getClient();
  if (!client) throw new Error("Supabase가 설정되어 있지 않습니다.");

  const { error } = await client.from("inquiries").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
}
