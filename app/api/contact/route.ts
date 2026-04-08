import { redirect } from "next/navigation";

import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const formData = await request.formData();

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!fullName || !email || !phone || !subject || !message) {
    redirect("/contact?error=missing_fields");
  }

  const supabase = getSupabaseAdminClient();
  const { error } = await supabase.from("contact_messages").insert({
    full_name: fullName,
    email,
    phone,
    subject,
    message,
  });

  if (error) {
    redirect("/contact?error=save_failed");
  }

  redirect("/contact?submitted=1");
}
