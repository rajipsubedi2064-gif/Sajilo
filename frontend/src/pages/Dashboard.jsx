import { Calendar, ShieldCheck, User } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  const createdAt = user?.created_at
    ? new Date(user.created_at).toLocaleString()
    : "N/A";

  return (
    <section className="py-12">
      <Container>
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider text-brand-600 uppercase">
            Sipalu Account
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Manage your Sipalu profile and view your account details.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Full Name</p>
                <p className="text-base font-semibold text-slate-900">
                  {user?.name}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Role</p>
                <p className="text-base font-semibold capitalize text-slate-900">
                  {user?.role}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Calendar className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Account Created
                </p>
                <p className="text-base font-semibold text-slate-900">
                  {createdAt}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
