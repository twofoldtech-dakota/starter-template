"use server";

import { revalidatePath } from "next/cache";
import { db, schema } from "@repo/db";
import { createPostSchema } from "@repo/validators";
import { requireSession } from "@/lib/auth-helpers";

export async function createPost(formData: FormData) {
  const { user } = await requireSession();

  const data = {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
  };

  const result = createPostSchema.safeParse(data);
  if (!result.success) {
    return { error: result.error.errors[0]?.message ?? "Invalid input" };
  }

  await db.insert(schema.posts).values({
    title: result.data.title,
    content: result.data.content,
    authorId: user.id,
  });

  revalidatePath("/dashboard");
  return { success: true };
}
