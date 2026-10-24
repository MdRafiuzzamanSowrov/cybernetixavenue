import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface LearnerEmail {
  id: string;
  email: string | null;
}

// Admin-only: lists auth user emails (learners' emails are not stored in public tables).
export const listLearnerEmails = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<LearnerEmail[]> => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleError || !isAdmin) return [];

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const emails: LearnerEmail[] = [];
    for (let page = 1; ; page++) {
      const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page, perPage: 500 });
      if (error) throw new Error(error.message);
      for (const u of data.users) emails.push({ id: u.id, email: u.email ?? null });
      if (!data.users.length || data.users.length < 500) break;
    }
    return emails;
  });
