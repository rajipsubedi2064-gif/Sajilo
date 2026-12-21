import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import Spinner from "../components/ui/Spinner";
import PageHeader from "../components/ui/PageHeader";
import { useAuth } from "../hooks/useAuth";
import { getUploadUrl } from "../api/client";
import {
  deleteAdminUser,
  getAdminUsers,
  updateUserRole,
} from "../api/admin";

const ROLES = ["customer", "provider", "admin"];

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUsers = useCallback(async () => {
    try {
      const data = await getAdminUsers();
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    getAdminUsers()
      .then((data) => {
        if (!cancelled) setUsers(data.users || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load users");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleRoleChange(id, role) {
    setError("");
    setSuccess("");
    try {
      await updateUserRole(id, role);
      setSuccess("User role updated.");
      await loadUsers();
    } catch (err) {
      setError(err.message || "Failed to update role");
    }
  }

  async function handleDelete(id) {
    setError("");
    setSuccess("");
    try {
      await deleteAdminUser(id);
      setSuccess("User deleted.");
      await loadUsers();
    } catch (err) {
      setError(err.message || "Failed to delete user");
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow="Admin workspace"
        title="User management"
        subtitle="Admin-only view to inspect accounts, update roles, and remove users."
      />

      {error && (
        <div className="mb-4">
          <Alert type="error">{error}</Alert>
        </div>
      )}
      {success && (
        <div className="mb-4">
          <Alert type="success">{success}</Alert>
        </div>
      )}

      {loading ? (
        <Spinner label="Loading users..." />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-cream-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => {
                const avatar = getUploadUrl(u.profile_picture);
                const isSelf = currentUser?.id === u.id;
                return (
                  <tr key={u.id} className="hover:bg-cream-50/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                          {avatar ? (
                            <img
                              src={avatar}
                              alt={u.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            (u.name || "U")[0].toUpperCase()
                          )}
                        </div>
                        <span className="font-semibold text-slate-900">
                          {u.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{u.email}</td>
                    <td className="px-4 py-3">
                      <select
                        aria-label={`Role for ${u.name}`}
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold capitalize text-brand-700 outline-none focus:border-brand-600"
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-slate-500">
                      {new Date(u.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        disabled={isSelf}
                        onClick={() => handleDelete(u.id)}
                        title={
                          isSelf
                            ? "You cannot delete your own account"
                            : "Delete user"
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </Container>
  );
}
