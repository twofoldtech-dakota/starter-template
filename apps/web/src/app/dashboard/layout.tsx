import { requireSession } from "@/lib/auth-helpers";
import { UserMenu } from "@/components/auth/user-menu";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireSession();

  return (
    <div className="min-h-screen">
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <UserMenu name={user.name} email={user.email} image={user.image} />
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
