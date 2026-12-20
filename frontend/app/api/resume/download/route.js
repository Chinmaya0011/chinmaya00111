import { serveProtectedResume } from "@/lib/resumeDelivery";

export async function GET(request) {
  return serveProtectedResume(request, "download");
}
