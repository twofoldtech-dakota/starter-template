import { desc, eq } from "drizzle-orm";
import { db, schema } from "@repo/db";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { requireSession } from "@/lib/auth-helpers";
import { CreatePostForm } from "./create-post-form";

export default async function DashboardPage() {
  const { user } = await requireSession();

  const posts = await db
    .select()
    .from(schema.posts)
    .where(eq(schema.posts.authorId, user.id))
    .orderBy(desc(schema.posts.createdAt));

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold">Welcome, {user.name}</h2>
        <p className="text-muted-foreground">Create and manage your posts.</p>
      </div>

      <CreatePostForm />

      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Your Posts</h3>
        {posts.length === 0 ? (
          <p className="text-muted-foreground">No posts yet. Create your first one above.</p>
        ) : (
          posts.map((post) => (
            <Card key={post.id}>
              <CardHeader>
                <CardTitle className="text-lg">{post.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{post.content}</p>
                <p className="mt-2 text-xs text-muted">
                  {post.createdAt.toLocaleDateString()}
                </p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
