import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Calendar,
  ClipboardList,
  RefreshCw,
  Search,
  ShieldCheck,
} from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { getUploadUrl } from "../api/client";
import { INCOMING_REQUESTS } from "../data/marketplaceData";
import { getRoleLabel } from "../utils/formatters";

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState("new");
  const [available, setAvailable] = useState(true);

  const firstName = user?.name?.split(" ")[0] || "there";
  const roleLabel = getRoleLabel(user?.role);
  const avatarUrl = getUploadUrl(user?.profile_picture);
  const initials = (user?.name || "Sipalu User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  async function handleRefresh() {
    setRefreshing(true);
    try {
      await refreshUser();
    } finally {
      setRefreshing(false);
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-100 bg-brand-50 text-base font-bold text-brand-700">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={user?.name || "User avatar"}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.12em] text-brand-600 uppercase">
              Sipalu · {roleLabel} workspace
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Namaste, {firstName}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={refreshing}
            aria-label="Refresh account"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-brand-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
          </button>
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-brand-50"
          >
            <Bell className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mb-6 rounded-2xl bg-brand-50 p-6">
        <h2 className="text-lg font-bold text-slate-900">
          Your local work, organised.
        </h2>
        <p className="mt-1 text-sm text-brand-900/80">
          {user?.role === "admin"
            ? "Monitor users, manage live service listings, and keep the Sipalu marketplace trusted."
            : user?.role === "provider"
              ? "68 jobs done · 4.9 from 42 job reviews"
              : "Browse verified local providers, compare itemised quotes, and track jobs in one place."}
        </p>

        {user?.role === "provider" ? (
          <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-4">
            <span className="text-sm font-medium text-brand-700">
              Available for new requests
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={available}
              onClick={() => setAvailable((prev) => !prev)}
              className={`relative h-6 w-11 rounded-full transition-colors ${
                available ? "bg-brand-600" : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                  available ? "left-[22px]" : "left-0.5"
                }`}
              />
            </button>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button as={Link} to="/services">
              <Search className="h-4 w-4" />
              Explore services
            </Button>
            <Button as={Link} to="/post-job" variant="outline">
              Post a job request
            </Button>
            {user?.role === "admin" && (
              <Button as={Link} to="/admin/users" variant="outline">
                <ShieldCheck className="h-4 w-4" />
                Manage users
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-5 grid grid-cols-3 gap-2">
            {[
              { id: "new", label: "New · 2" },
              { id: "quoted", label: "Quoted · 1" },
              { id: "active", label: "Active · 1" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-11 rounded-xl text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-brand-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-brand-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              {user?.role === "provider"
                ? "Incoming requests"
                : "Recent job activity"}
            </h2>
            <span className="text-xs font-semibold text-brand-600">
              Nearest first
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {INCOMING_REQUESTS.map((req) => (
              <Card key={req.id} className="p-5 hover:shadow-md">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    {req.age}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {req.id}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {req.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {req.customer} · {req.ward}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {req.distance}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-slate-700">
                      {req.visit}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600">
                      Customer budget: {req.budget}
                    </p>
                  </div>
                  {req.image && (
                    <div className="h-18 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                      <img
                        src={req.image}
                        alt={req.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-4">
                  <Button
                    as={Link}
                    to={`/jobs/${req.id}`}
                    variant={req.primary ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                  >
                    {req.primary ? "View request & send quote" : "View request"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Next confirmed job
            </h2>
            <Link
              to="/availability"
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              View calendar
            </Link>
          </div>
          <Card className="p-5">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Shower fitting
              </h3>
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                Accepted
              </span>
            </div>
            <p className="text-xs text-slate-600">
              Mon, 5 Oct · 9–11 AM · Ward 10
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Nisha Thapa · SP-1037 · Rs 2,200
            </p>
          </Card>

          <Card className="space-y-2.5 p-5">
            <h3 className="text-sm font-bold text-slate-900">Quick links</h3>
            <Link
              to="/bookings"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
            >
              <ClipboardList className="h-4 w-4 text-brand-600" />
              My jobs &amp; quotes
            </Link>
            <Link
              to="/availability"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
            >
              <Calendar className="h-4 w-4 text-brand-600" />
              Availability calendar
            </Link>
            <Link
              to="/providers/ramesh-karki"
              className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-brand-50 hover:text-brand-700"
            >
              <Search className="h-4 w-4 text-brand-600" />
              Featured provider profile
            </Link>
          </Card>
        </div>
      </div>
    </Container>
  );
}
