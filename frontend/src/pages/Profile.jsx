import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user } = useAuth();

  return (
    <Container className="py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
        <p className="mt-1 text-sm text-slate-600">
          Your Sipalu account details and role information.
        </p>
      </div>

      <Card className="max-w-xl p-6">
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="flex justify-between py-3">
            <dt className="font-medium text-slate-500">Full Name</dt>
            <dd className="font-semibold text-slate-900">{user?.name}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="font-medium text-slate-500">Email</dt>
            <dd className="text-slate-900">{user?.email}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="font-medium text-slate-500">Account Role</dt>
            <dd className="capitalize font-semibold text-brand-700">
              {user?.role}
            </dd>
          </div>
        </dl>
      </Card>
    </Container>
  );
}
