import { db } from "./index";
import { posts, user } from "./schema";

async function seed() {
  console.log("Seeding database...");

  // Check if seed user already exists
  const existingUsers = await db.select().from(user).limit(1);
  if (existingUsers.length > 0) {
    console.log("Database already seeded, skipping.");
    process.exit(0);
  }

  // Create a demo user (password would be set via Better Auth in real usage)
  const [demoUser] = await db
    .insert(user)
    .values({
      id: "seed-user-1",
      name: "Demo User",
      email: "demo@example.com",
      emailVerified: true,
    })
    .returning();

  // Create some demo posts
  await db.insert(posts).values([
    {
      title: "Welcome to Starter Template",
      content: "This is a demo post created by the seed script.",
      authorId: demoUser!.id,
    },
    {
      title: "Getting Started",
      content: "Check out the README for setup instructions and documentation.",
      authorId: demoUser!.id,
    },
  ]);

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
