export type InquiryStatus = "신규" | "확인완료";

export type Inquiry = {
  id: string;
  created_at: string;
  name: string;
  company: string;
  contact: string;
  message: string;
  status: InquiryStatus;
};

export type NewInquiry = {
  name: string;
  company: string;
  contact: string;
  message: string;
};
