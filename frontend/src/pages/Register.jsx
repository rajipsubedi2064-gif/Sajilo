import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Mail, X } from "lucide-react";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { validateRegister } from "../utils/validators";

const ROLE_OPTIONS = [
  { value: "customer", label: "Find a service" },
  { value: "provider", label: "Offer a service" },
  { value: "admin", label: "Admin" },
];

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = ROLE_OPTIONS.some(
    (opt) => opt.value === searchParams.get("role"),
  )
    ? searchParams.get("role")
    : "customer";

  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: initialRole,
    acceptedTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(data.message || "Could not create account");
        return;
      }

      navigate("/login", {
        state: {
          registeredEmail: data.user?.email || form.email,
          successMessage: "Account created! Please sign in.",
        },
      });
    } catch {
      setServerError("Network error. Make sure the backend server is running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create an account"
      trustNote="Use an email address you can access."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-600 hover:underline"
          >
            Sign in
          </Link>
        </>
      }
    >
      <div
        role="tablist"
        aria-label="Account role"
        className="mb-5 grid grid-cols-3 rounded-lg bg-cream-100 p-1"
      >
        {ROLE_OPTIONS.map((option) => {
          const active = form.role === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setForm({ ...form, role: option.value })}
              className={`rounded-md px-2 py-2 text-xs font-semibold transition-all ${
                active
                  ? "bg-white text-brand-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>

        <Input
          id="name"
          name="name"
          label="Full name"
          placeholder="Enter your full name"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          rightIcon={<Mail className="h-4 w-4" />}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <div className="flex flex-col gap-1">
          <label
            htmlFor="acceptedTerms"
            className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600"
          >
            <input
              id="acceptedTerms"
              name="acceptedTerms"
              type="checkbox"
              checked={form.acceptedTerms}
              onChange={handleChange}
              aria-invalid={errors.acceptedTerms ? "true" : "false"}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-brand-600"
            />
            <span className="leading-relaxed">
              I agree to Sipalu&apos;s{" "}
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                className="font-semibold text-brand-600 hover:underline"
              >
                Terms &amp; Conditions
              </button>{" "}
              and{" "}
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                className="font-semibold text-brand-600 hover:underline"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="text-xs text-red-600">{errors.acceptedTerms}</p>
          )}
        </div>

        <Button type="submit" disabled={submitting} className="mt-1 w-full">
          <ArrowRight className="h-4 w-4" />
          {submitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      {showTermsModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
        >
          <div className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <h3
                  id="terms-modal-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Terms &amp; Conditions
                </h3>
                <p className="text-xs text-slate-500">
                  Sipalu — Local skills. Real trust.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                aria-label="Close terms and conditions"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <p>
                <strong className="text-slate-900">1. Account accuracy:</strong>{" "}
                You agree to provide accurate name and email details and keep
                your login credentials confidential.
              </p>
              <p>
                <strong className="text-slate-900">2. Service marketplace:</strong>{" "}
                Customers describe jobs honestly and providers submit clear,
                transparent quotes before work begins.
              </p>
              <p>
                <strong className="text-slate-900">3. Respectful conduct:</strong>{" "}
                Harassment, fraudulent listings, or misuse of contact details
                results in account suspension.
              </p>
              <p>
                <strong className="text-slate-900">4. Privacy:</strong> Your
                contact details stay private until a quote is accepted, and your
                password is stored securely in hashed form.
              </p>
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowTermsModal(false)}
              >
                Close
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setForm((prev) => ({ ...prev, acceptedTerms: true }));
                  setErrors((prev) => ({ ...prev, acceptedTerms: undefined }));
                  setShowTermsModal(false);
                }}
              >
                I agree
              </Button>
            </div>
          </div>
        </div>
      )}
    </AuthCard>
  );
}
