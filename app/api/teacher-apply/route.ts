import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";

import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const formData = await request.formData();

  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const qualification = String(formData.get("qualification") ?? "").trim();
  const experience = String(formData.get("experience") ?? "").trim();
  const subjects = String(formData.get("subjects") ?? "").trim();
  const languages = String(formData.get("languages") ?? "").trim();
  const timings = String(formData.get("timings") ?? "").trim();
  const introduction = String(formData.get("introduction") ?? "").trim();

  const cv = formData.get("cv");

  if (
    !fullName ||
    !email ||
    !phone ||
    !qualification ||
    !experience ||
    !subjects ||
    !languages ||
    !timings ||
    !introduction ||
    !(cv instanceof File) ||
    cv.size === 0
  ) {
    redirect("/teacher-apply?error=missing_fields");
  }

  const supabase = getSupabaseAdminClient();

  const cleanFileName = cv.name.replace(/\s+/g, "-").toLowerCase();
  const cvPath = `teacher-cv/${Date.now()}-${randomUUID()}-${cleanFileName}`;

  const { error: uploadError } = await supabase.storage
    .from("teacher-cv")
    .upload(cvPath, cv, { contentType: cv.type || "application/octet-stream", upsert: false });

  if (uploadError) {
    redirect("/teacher-apply?error=upload_failed");
  }

  const { error: insertError } = await supabase.from("teacher_applications").insert({
    full_name: fullName,
    email,
    phone,
    qualification,
    experience,
    subjects,
    languages,
    timings,
    introduction,
    cv_path: cvPath,
  });

  if (insertError) {
    redirect("/teacher-apply?error=save_failed");
  }

  redirect("/teacher-apply?submitted=1");
}
