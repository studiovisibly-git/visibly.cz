import { forwardInquiry } from "@/lib/inquiry-proxy";

export function POST(request: Request) {
  return forwardInquiry(request, "measurement");
}
