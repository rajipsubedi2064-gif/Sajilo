import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, ChevronRight, MapPin, Plus, Trash2 } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import Spinner from "../components/ui/Spinner";
import PageHeader from "../components/ui/PageHeader";
import {
  deleteBooking,
  getBookings,
  updateBooking,
} from "../api/bookings";

const STATUS_OPTIONS = [
  "requested",
  "accepted",
  "in_progress",
  "done",
  "cancelled",
];

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadBookings = useCallback(async () => {
    try {
      const data = await getBookings();
      setBookings(data.bookings || []);
    } catch (err) {
      setError(err.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    getBookings()
      .then((data) => {
        if (!cancelled) setBookings(data.bookings || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load bookings");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleStatusChange(booking, nextStatus) {
    setError("");
    setSuccess("");
    try {
      await updateBooking(booking.id, {
        title: booking.title,
        category: booking.category,
        description: booking.description,
        ward: booking.ward,
        preferred_visit: booking.preferred_visit,
        budget: booking.budget,
        status: nextStatus,
      });
      setSuccess("Booking status updated.");
      await loadBookings();
    } catch (err) {
      setError(err.message || "Failed to update booking");
    }
  }

  async function handleDelete(id) {
    setError("");
    setSuccess("");
    try {
      await deleteBooking(id);
      setSuccess("Booking deleted.");
      await loadBookings();
    } catch (err) {
      setError(err.message || "Failed to delete booking");
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow="Customer workspace"
        title="My jobs"
        subtitle="Track your requests, compare quotes, and manage live bookings."
        rightAction={
          <Button as={Link} to="/post-job">
            <Plus className="h-4 w-4" />
            Post a job
          </Button>
        }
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
        <Spinner label="Loading your jobs..." />
      ) : bookings.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-slate-600">
            You haven&apos;t posted any job requests yet.
          </p>
          <Button as={Link} to="/post-job" className="mt-4">
            <Plus className="h-4 w-4" />
            Post your first job
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {bookings.map((job) => (
            <Card key={job.id} className="p-5 hover:shadow-md sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      {job.category}
                    </span>
                    <span className="rounded-full bg-cream-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">
                      {job.status.replace("_", " ")}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      SP-{job.id}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {job.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-600">
                    {job.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.ward}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {job.preferred_visit}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                  <span className="text-base font-bold text-slate-900">
                    {job.budget}
                  </span>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label={`Update status for ${job.title}`}
                      value={job.status}
                      onChange={(e) => handleStatusChange(job, e.target.value)}
                      className="h-8 rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 outline-none focus:border-brand-600"
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s.replace("_", " ")}
                        </option>
                      ))}
                    </select>
                    <Button
                      as={Link}
                      to={`/jobs/SP-${job.id}`}
                      state={{ status: job.status, jobTitle: job.title }}
                      variant="outline"
                      size="sm"
                    >
                      View
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Button>
                    <button
                      type="button"
                      onClick={() => handleDelete(job.id)}
                      aria-label={`Delete ${job.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}
