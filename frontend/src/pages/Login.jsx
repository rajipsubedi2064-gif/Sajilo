import { useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const { setUser } = useOutletContext() ?? {};

  const [form, setForm] = useState({
    email: location.state?.registeredEmail || "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [infoMessage, setInfoMessage] = useState(
    location.state?.successMessage || "",
  );
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    setInfoMessage("");

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setServerError(data.message || "Invalid email or password");
        return;
      }

      if (setUser && data.user) {
        setUser(data.user);
      }
      navigate("/");
    } catch {
      setServerError("Network error. Make sure the backend server is running.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Sign in"
      trustNote="Your contact details stay private until you accept a quote."
      footer={
        <>
          New to Sipalu?{" "}
          <Link
            to="/register"
            className="font-semibold text-brand-600 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="success">{infoMessage}</Alert>
        <Alert type="error">{serverError}</Alert>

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

        <div className="flex flex-col gap-1.5">
          <PasswordInput
            id="password"
            name="password"
            label="Password"
            placeholder="Enter your password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setInfoMessage(
                  "Password reset is not configured yet. Please contact support.",
                )
              }
              className="text-xs font-medium text-brand-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>

        <Button type="submit" disabled={submitting} className="mt-1 w-full">
          <ArrowRight className="h-4 w-4" />
          {submitting ? "Signing in..." : "Sign in securely"}
        </Button>
      </form>
    </AuthCard>
  );
}
