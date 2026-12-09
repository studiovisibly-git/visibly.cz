import { forwardInquiry } from "@/lib/inquiry-proxy";

export function GET(request: Request) {
  return forwardInquiry(request, "inbox");
}
