import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Camera,
  ChevronRight,
  ClipboardList,
  FileText,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  MessageSquare,
  Shield,
  User,
} from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { getUploadUrl } from "../api/client";
import { updateProfile } from "../api/auth";
import { getRoleLabel } from "../utils/formatters";

export default function Profile() {
  const { user, logout, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [profileFile, setProfileFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!profileFile) return undefined;
    const url = URL.createObjectURL(profileFile);
    return () => URL.revokeObjectURL(url);
  }, [profileFile]);

  function handleProfileFileChange(e) {
    const file = e.target.files?.[0] || null;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setProfileFile(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  }

  const avatarUrl = previewUrl || getUploadUrl(user?.profile_picture);
  const initials = (user?.name || "Sipalu User")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  async function handleSaveProfile(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const formData = new FormData();
      if (name.trim()) formData.append("name", name.trim());
      if (profileFile) formData.append("profile_picture", profileFile);
      await updateProfile(formData);
      await refreshUser();
      setProfileFile(null);
      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  }

  async function handleConfirmLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <Container className="py-8 sm:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your account
        </h1>
        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-brand-50"
        >
          <Bell className="h-4 w-4" />
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-brand-100 bg-brand-50 text-base font-bold text-brand-700">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={user?.name || "Profile avatar"}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold text-slate-900">
                  {user?.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {getRoleLabel(user?.role)} account
                </p>
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {user?.email}
                </p>
              </div>
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400" />
              <span>Ward 10 · New Baneshwor, Kathmandu</span>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="mb-3 text-sm font-bold text-slate-900">
              Update profile
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <Alert type="error">{error}</Alert>
              <Alert type="success">{success}</Alert>
              <Input
                id="profile-name"
                label="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="profile-upload"
                  className="text-sm font-medium text-slate-700"
                >
                  Change photo
                </label>
                <div className="flex items-center gap-2">
                  <Camera className="h-4 w-4 shrink-0 text-slate-400" />
                  <input
                    id="profile-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleProfileFileChange}
                    className="block w-full text-xs text-slate-600 file:mr-2.5 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-brand-700"
                  />
                </div>
              </div>
              <Button type="submit" disabled={saving} className="w-full">
                {saving ? "Saving..." : "Save changes"}
              </Button>
            </form>
          </Card>

          <p className="text-center text-[11px] leading-relaxed text-slate-400">
            Sipalu · Local skills. Real trust.
            <br />
            Version 1.0 · Kathmandu, Nepal
          </p>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-8">
          <Card className="divide-y divide-slate-100 overflow-hidden">
            {[
              {
                icon: User,
                title: "Personal details",
                subtitle: "Name, mobile number and address",
                to: "/dashboard",
              },
              {
                icon: ClipboardList,
                title: "My jobs",
                subtitle: "View and manage your job requests",
                to: "/bookings",
              },
              {
                icon: FileText,
                title: "Documents & job photos",
                subtitle: "Manage uploaded photos, IDs, and PDFs",
                to: "/documents",
              },
              {
                icon: MessageSquare,
                title: "My verified reviews",
                subtitle: "Reviews linked to completed work",
                to: "/jobs/SP-1042",
              },
              {
                icon: Heart,
                title: "Saved providers",
                subtitle: "2 local professionals",
                to: "/providers/ramesh-karki",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream-50"
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className="h-5 w-5 text-brand-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500">{item.subtitle}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </Link>
              );
            })}
          </Card>

          <Card className="divide-y divide-slate-100 overflow-hidden">
            {[
              {
                icon: Bell,
                title: "Notifications",
                subtitle: "Job updates and new quotes",
              },
              {
                icon: HelpCircle,
                title: "Help & support",
                subtitle: "Get help with a job or a provider",
              },
              {
                icon: Shield,
                title: "Privacy & safety",
                subtitle: null,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-cream-50"
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className="h-5 w-5 text-brand-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {item.title}
                      </p>
                      {item.subtitle && (
                        <p className="text-xs text-slate-500">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              );
            })}
          </Card>

          <Card className="overflow-hidden">
            <button
              type="button"
              onClick={() => setShowSignOutModal(true)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-red-50/50"
            >
              <div className="flex items-center gap-3.5">
                <LogOut className="h-5 w-5 text-red-600" />
                <span className="text-sm font-semibold text-red-600">
                  Sign out
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          </Card>
        </div>
      </div>

      {showSignOutModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signout-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <Card className="w-full max-w-sm p-6 shadow-xl">
            <h2
              id="signout-title"
              className="text-lg font-bold text-slate-900"
            >
              Sign out of Sipalu?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              You can sign back in anytime to view your jobs, quotes, and saved
              providers.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowSignOutModal(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="danger"
                onClick={handleConfirmLogout}
              >
                Sign out
              </Button>
            </div>
          </Card>
        </div>
      )}
    </Container>
  );
}
