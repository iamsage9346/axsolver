import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Inquiry, InquiryStatus, NewInquiry } from "./types";

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "inquiries.json");

async function readAll(): Promise<Inquiry[]> {
  try {
    const raw = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Inquiry[];
  } catch {
    return [];
  }
}

async function writeAll(inquiries: Inquiry[]) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(inquiries, null, 2), "utf-8");
}

export async function listInquiries(): Promise<Inquiry[]> {
  const inquiries = await readAll();
  return inquiries.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function createInquiry(input: NewInquiry): Promise<Inquiry> {
  const inquiries = await readAll();
  const inquiry: Inquiry = {
    id: randomUUID(),
    created_at: new Date().toISOString(),
    status: "신규",
    ...input,
  };
  inquiries.push(inquiry);
  await writeAll(inquiries);
  return inquiry;
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const inquiries = await readAll();
  const next = inquiries.map((inquiry) => (inquiry.id === id ? { ...inquiry, status } : inquiry));
  await writeAll(next);
}
