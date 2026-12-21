import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, SlidersHorizontal, Star } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import Spinner from "../components/ui/Spinner";
import { useAuth } from "../hooks/useAuth";
import {
  createService,
  deleteService,
  getServices,
  updateService,
} from "../api/services";
import {
  FEATURED_PROVIDERS,
  SERVICE_CATEGORIES,
} from "../data/marketplaceData";

const CATEGORIES = [
  "Plumbing",
  "Electrical",
  "Repair & Renovation",
  "Appliance Repairs",
  "Carpentry",
  "Painting",
];

const emptyForm = {
  title: "",
  category: "Plumbing",
  description: "",
  price: "",
  location: "Ward 10, New Baneshwor",
  status: "active",
};

export default function Services() {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const loadServices = useCallback(async () => {
    setError("");
    try {
      const data = await getServices({ search, category: categoryFilter });
      setServices(data.services || []);
    } catch (err) {
      setError(err.message || "Failed to load services");
    } finally {
      setLoading(false);
    }
  }, [search, categoryFilter]);

  useEffect(() => {
    let cancelled = false;
    getServices({ search, category: categoryFilter })
      .then((data) => {
        if (!cancelled) {
          setServices(data.services || []);
          setError("");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || "Failed to load services");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [search, categoryFilter]);

  function openCreateForm() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
    setError("");
    setSuccess("");
  }

  function openEditForm(service) {
    setEditingId(service.id);
    setForm({
      title: service.title,
      category: service.category,
      description: service.description,
      price: String(service.price),
      location: service.location || "Kathmandu",
      status: service.status || "active",
    });
    setShowForm(true);
    setError("");
    setSuccess("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");
    try {
      const payload = {
        ...form,
        price: Number(form.price),
      };
      if (editingId) {
        await updateService(editingId, payload);
        setSuccess("Service updated successfully.");
      } else {
        await createService(payload);
        setSuccess("Service created successfully.");
      }
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
      await loadServices();
    } catch (err) {
      setError(err.message || "Failed to save service");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setError("");
    setSuccess("");
    try {
      await deleteService(id);
      setSuccess("Service deleted successfully.");
      await loadServices();
    } catch (err) {
      setError(err.message || "Failed to delete service");
    }
  }

  return (
    <div className="pb-14">
      <section className="bg-brand-900 py-10 sm:py-12">
        <Container>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            What service do you need?
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              loadServices();
            }}
            className="mt-5 flex max-w-2xl items-center gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Plumber, electrician, cleaner..."
                className="h-12 w-full rounded-xl bg-white pr-4 pl-11 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500"
              />
            </div>
            <button
              type="submit"
              aria-label="Search services"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition-colors hover:bg-brand-500"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </Container>
      </section>

      <Container className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-slate-700 uppercase">
            Service categories
          </p>
          <button
            type="button"
            onClick={() => setCategoryFilter("all")}
            className="text-xs font-semibold text-brand-600 hover:underline"
          >
            See all
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = categoryFilter === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() =>
                  setCategoryFilter(active ? "all" : cat.name)
                }
                className={`group overflow-hidden rounded-2xl border bg-white text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${
                  active
                    ? "border-brand-600 ring-2 ring-brand-600/20"
                    : "border-slate-200/80"
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-sm font-semibold text-slate-900">
                    {cat.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl bg-brand-50 px-6 py-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Not sure where to start?
            </h2>
            <p className="mt-0.5 text-sm text-slate-600">
              Describe your job and let local providers quote for you.
            </p>
          </div>
          <Button as={Link} to="/post-job" size="lg">
            Post a job request
          </Button>
        </div>

        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Local providers near you
            </h2>
            <Link
              to="/providers/ramesh-karki"
              className="text-xs font-semibold text-brand-600 hover:underline"
            >
              View featured profile
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {FEATURED_PROVIDERS.map((provider) => (
              <Card
                key={provider.id}
                className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center hover:shadow-md"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                    {provider.initials}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {provider.name}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {provider.trade} · {provider.area}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {provider.rating} · {provider.completedJobs} jobs done
                    </p>
                  </div>
                </div>
                <Button
                  as={Link}
                  to={`/providers/${provider.id}`}
                  variant="outline"
                  size="sm"
                >
                  View profile
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Listed services
              </h2>
              <p className="text-sm text-slate-600">
                Manage and browse live service listings powered by Sipalu.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  aria-label="Filter by category"
                  className="h-10 rounded-lg border border-slate-200 bg-white pr-3 pl-8 text-sm text-slate-800 outline-none focus:border-brand-600"
                >
                  <option value="all">All categories</option>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <Button onClick={openCreateForm}>
                <Plus className="h-4 w-4" />
                Add Service
              </Button>
            </div>
          </div>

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

          {showForm && (
            <Card className="mb-6 p-6">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                {editingId ? "Edit service" : "Create new service"}
              </h3>
              <form
                onSubmit={handleSubmit}
                className="grid gap-4 sm:grid-cols-2"
              >
                <Input
                  id="service-title"
                  label="Service title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Emergency pipe repair"
                  required
                />
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="service-category"
                    className="text-sm font-medium text-slate-700"
                  >
                    Category
                  </label>
                  <select
                    id="service-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-600"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <Input
                  id="service-price"
                  label="Price (Rs)"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="1450"
                  required
                />
                <Input
                  id="service-location"
                  label="Location / Ward"
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="Ward 10, New Baneshwor"
                  required
                />
                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label
                    htmlFor="service-description"
                    className="text-sm font-medium text-slate-700"
                  >
                    Description
                  </label>
                  <textarea
                    id="service-description"
                    rows={3}
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Describe what is included, tools, and availability..."
                    required
                    className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-600"
                  />
                </div>
                <div className="flex items-center gap-3 sm:col-span-2">
                  <Button type="submit" disabled={submitting}>
                    {submitting
                      ? "Saving..."
                      : editingId
                        ? "Update service"
                        : "Create service"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {loading ? (
            <Spinner label="Loading services..." />
          ) : services.length === 0 ? (
            <Card className="p-8 text-center text-sm text-slate-600">
              No live listings yet. Click <strong>Add Service</strong> above to
              publish the first service.
            </Card>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const canModify =
                  user?.id === service.user_id || user?.role === "admin";
                return (
                  <Card
                    key={service.id}
                    className="flex flex-col justify-between p-5 hover:shadow-md"
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                          {service.category}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          Rs {Number(service.price).toLocaleString()}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-slate-900">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 text-sm text-slate-600">
                        {service.description}
                      </p>
                      <p className="mt-3 text-xs text-slate-500">
                        {service.location}
                        {service.provider_name
                          ? ` · By ${service.provider_name}`
                          : ""}
                      </p>
                    </div>
                    {canModify && (
                      <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditForm(service)}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                          onClick={() => handleDelete(service.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </section>
      </Container>
    </div>
  );
}
