import { EMAIL_SIGNATURE_LOGO_BASE64 } from "@/data/email-signature-logo-base64";

export async function GET() {
  return new Response(Buffer.from(EMAIL_SIGNATURE_LOGO_BASE64, "base64"), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
