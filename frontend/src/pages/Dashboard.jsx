import { Calendar, Mail, RefreshCw, ShieldCheck, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { formatDateTime, getRoleLabel } from "../utils/formatters";

const ROLE_GUIDES = {
  customer: {
    title: "Customer Workspace",
    description:
      "Browse verified local professionals, compare quotes, and keep track of your upcoming service bookings.",
  },
  provider: {
    title: "Provider Workspace",
    description:
      "Manage your offered services, respond to customer requests quickly, and build trust with completed jobs.",
  },
  admin: {
    title: "Admin Workspace",
    description:
      "Monitor platform activity, review service provider accounts, and maintain community safety standards.",
  },
};

export default function Dashboard() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);

  const createdAt = formatDateTime(user?.created_at);
  const roleLabel = getRoleLabel(user?.role);
  const guide = ROLE_GUIDES[user?.role] || ROLE_GUIDES.customer;

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await refreshUser();
    } finally {
      setRefreshing(false);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <section className="py-12">
      <Container>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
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
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              disabled={refreshing}
              onClick={handleRefresh}
            >
              <RefreshCw
                className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
              />
              {refreshing ? "Refreshing..." : "Refresh"}
            </Button>
            <Button type="button" variant="ghost" onClick={handleLogout}>
              Sign Out
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500">Email</p>
                <p className="truncate text-base font-semibold text-slate-900">
                  {user?.email}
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
                <p className="text-base font-semibold text-slate-900">
                  {roleLabel}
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

        <Card className="mt-6 p-6">
          <h2 className="text-lg font-semibold text-slate-900">
            {guide.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{guide.description}</p>
        </Card>
      </Container>
    </section>
  );
}
