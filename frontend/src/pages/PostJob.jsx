import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Calendar, Lock, MapPin, Plus } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import PageHeader from "../components/ui/PageHeader";
import { createBooking } from "../api/bookings";

const SERVICE_TYPES = [
  "Plumbing",
  "Electrical",
  "Repair & Renovation",
  "Appliance Repairs",
  "Carpentry",
];

export default function PostJob() {
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    serviceType: "Plumbing",
    title: "Fix kitchen sink leak",
    description:
      "Water leaks from the pipe under my kitchen sink when the tap runs. Please replace the joint and check the drain.",
    ward: "Ward 10 · New Baneshwor",
    preferredVisit: location.state?.slot
      ? `Tue, 6 Oct · ${location.state.slot}`
      : "Tue, 6 Oct · 10 AM–12 PM",
    budget: "Rs 1,000–2,000",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const data = await createBooking({
        title: form.title,
        category: form.serviceType,
        description: form.description,
        ward: form.ward,
        preferredVisit: form.preferredVisit,
        budget: form.budget,
      });
      const id = data.booking?.id ? `SP-${data.booking.id}` : "SP-1042";
      navigate(`/jobs/${id}`, {
        state: { jobTitle: form.title, status: "requested" },
      });
    } catch (err) {
      setError(err.message || "Failed to post job request");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow="New job request"
        title="Tell us what needs fixing"
        subtitle="Share the details once. Nearby providers can send an itemised quote."
        backTo="/services"
      />
      {error && (
        <div className="mb-4">
          <Alert type="error">{error}</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-12">
        <Card className="p-6 lg:col-span-7">
          <div className="space-y-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="serviceType"
                className="text-sm font-semibold text-slate-800"
              >
                Service type
              </label>
              <select
                id="serviceType"
                value={form.serviceType}
                onChange={(e) =>
                  setForm({ ...form, serviceType: e.target.value })
                }
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-brand-600"
              >
                {SERVICE_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="jobTitle"
                className="text-sm font-semibold text-slate-800"
              >
                Job title
              </label>
              <input
                id="jobTitle"
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="jobDesc"
                className="text-sm font-semibold text-slate-800"
              >
                What&apos;s the problem?
              </label>
              <textarea
                id="jobDesc"
                rows={4}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                required
              />
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-800">
                Photos of the problem · 2 added
              </p>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/service-plumbing.jpg"
                    alt="Sink pipe photo 1"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src="/images/hero-plumber.jpg"
                    alt="Sink pipe photo 2"
                    className="h-full w-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  className="col-span-1 flex aspect-[4/3] items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-white text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-50 sm:col-span-2"
                >
                  <Plus className="h-4 w-4" />
                  Add
                </button>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex flex-col gap-5 lg:col-span-5">
          <Card className="space-y-5 p-6">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="ward"
                className="text-sm font-semibold text-slate-800"
              >
                Ward or area
              </label>
              <div className="relative">
                <input
                  id="ward"
                  type="text"
                  value={form.ward}
                  onChange={(e) => setForm({ ...form, ward: e.target.value })}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-10 pl-3.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                />
                <MapPin className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="visit"
                className="text-sm font-semibold text-slate-800"
              >
                Preferred visit
              </label>
              <div className="relative">
                <input
                  id="visit"
                  type="text"
                  value={form.preferredVisit}
                  onChange={(e) =>
                    setForm({ ...form, preferredVisit: e.target.value })
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-10 pl-3.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                />
                <Calendar className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="budget"
                className="text-sm font-semibold text-slate-800"
              >
                Budget (optional)
              </label>
              <input
                id="budget"
                type="text"
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 outline-none focus:border-brand-600"
              />
            </div>
          </Card>

          <div className="flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-xs leading-relaxed text-brand-900">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <span>
              Only your area is shared now. Your exact address and phone are
              shared with the provider you choose.
            </span>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Posting request..." : "Post request · Get local quotes"}
          </Button>
        </div>
      </form>
    </Container>
  );
}
