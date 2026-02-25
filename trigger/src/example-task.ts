import { task, logger } from "@trigger.dev/sdk/v3";
import { db, schema } from "@repo/db";
import { eq } from "drizzle-orm";

export const welcomeEmailTask = task({
  id: "welcome-email",
  maxDuration: 60,
  run: async (payload: { userId: string }) => {
    const [user] = await db
      .select()
      .from(schema.user)
      .where(eq(schema.user.id, payload.userId))
      .limit(1);

    if (!user) {
      logger.error("User not found", { userId: payload.userId });
      return { success: false };
    }

    // Replace with your email sending logic
    logger.info("Sending welcome email", {
      to: user.email,
      name: user.name,
    });

    // Simulate email sending
    await new Promise((resolve) => setTimeout(resolve, 1000));

    logger.info("Welcome email sent successfully", { to: user.email });

    return { success: true, email: user.email };
  },
});
