import * as localStore from "./local-store";
import * as supabaseStore from "./supabase-store";

export type { Inquiry, InquiryStatus, NewInquiry } from "./types";

function getStore() {
  return supabaseStore.isSupabaseConfigured() ? supabaseStore : localStore;
}

export function listInquiries() {
  return getStore().listInquiries();
}

export function createInquiry(input: Parameters<typeof localStore.createInquiry>[0]) {
  return getStore().createInquiry(input);
}

export function updateInquiryStatus(
  id: string,
  status: Parameters<typeof localStore.updateInquiryStatus>[1],
) {
  return getStore().updateInquiryStatus(id, status);
}

export function isUsingSupabase() {
  return supabaseStore.isSupabaseConfigured();
}
