import { useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  Calendar,
  CheckCircle2,
  Lock,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Star,
  Wrench,
} from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import JobProgress from "../components/ui/JobProgress";
import { SAMPLE_JOB } from "../data/marketplaceData";

const STATUS_CONFIG = {
  requested: {
    step: 1,
    title: "Requested",
    description:
      "Your request is with nearby plumbers. Compare quotes before you choose.",
    icon: Send,
  },
  accepted: {
    step: 2,
    title: "Accepted",
    description:
      "Ramesh accepted your booking for Tue, 6 Oct · 10:00 AM–12:00 PM.",
    icon: CheckCircle2,
  },
  in_progress: {
    step: 3,
    title: "In progress",
    description:
      "Ramesh is on site and repairing the joint. No extra work without your approval.",
    icon: Wrench,
  },
  done: {
    step: 4,
    title: "Done",
    description:
      "Repair completed and confirmed by you. Your work record is ready.",
    icon: CheckCircle2,
  },
};

export default function JobStatus() {
  const { id } = useParams();
  const location = useLocation();
  const [status, setStatus] = useState(location.state?.status || "requested");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.requested;
  const StatusIcon = config.icon;
  const selectedQuote = location.state?.quote || SAMPLE_JOB.quotes[0];
  const jobId = id || SAMPLE_JOB.id;

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow={`${jobId} · CUSTOMER`}
        title="Your job"
        backTo="/bookings"
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {Object.entries(STATUS_CONFIG).map(([key, item]) => (
          <button
            key={key}
            type="button"
            onClick={() => setStatus(key)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              status === key
                ? "bg-brand-600 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-brand-50 hover:text-brand-700"
            }`}
          >
            Preview: {item.title}
          </button>
        ))}
      </div>

      <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl bg-brand-50 px-6 py-5">
        <div>
          <h2 className="text-lg font-bold text-brand-700">{config.title}</h2>
          <p className="mt-0.5 text-sm text-brand-900/80">
            {config.description}
          </p>
        </div>
        <StatusIcon className="h-6 w-6 shrink-0 text-brand-700" />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <JobProgress currentStep={config.step} />

          <Card className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                {SAMPLE_JOB.category}
              </span>
              <span className="text-xs font-medium text-slate-400">{jobId}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {location.state?.jobTitle || SAMPLE_JOB.title}
            </h3>
            <div className="mt-3 space-y-1.5 text-sm text-slate-600">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-slate-400" />
                {SAMPLE_JOB.area}
              </p>
              <p className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                {SAMPLE_JOB.visit}
              </p>
            </div>
          </Card>

          {status === "done" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                    <img
                      src="/images/service-plumbing.jpg"
                      alt="Before repair"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">
                    Before · 3 Oct
                  </p>
                </div>
                <div>
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                    <img
                      src="/images/hero-plumber.jpg"
                      alt="After repair"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500">After · 6 Oct</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-xs text-brand-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <div>
                  <p className="font-semibold">You can leave a verified review</p>
                  <p className="mt-0.5 text-brand-900/80">
                    You confirmed this completed job on 6 Oct. Your review will
                    be linked to {jobId}.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-5 lg:col-span-5">
          {status === "requested" ? (
            <>
              <Card className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Your quotes are ready
                  </h3>
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    2 received
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {SAMPLE_JOB.quotes.map((q) => (
                    <li key={q.id} className="flex items-center justify-between">
                      <span>{q.providerName}</span>
                      <span className="font-semibold text-slate-900">
                        Rs {q.total.toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                  <p>Request posted · {SAMPLE_JOB.postedAt}</p>
                  <p className="mt-0.5">
                    Quotes close · {SAMPLE_JOB.quotesCloseAt}
                  </p>
                </div>
              </Card>

              <div className="flex items-start gap-2.5 rounded-xl bg-brand-50 px-4 py-3 text-xs text-brand-900">
                <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span>
                  Reviews unlock only after a job is marked done and you confirm
                  completion.
                </span>
              </div>

              <Button
                as={Link}
                to={`/jobs/${jobId}/quotes`}
                size="lg"
                className="w-full"
              >
                Compare 2 quotes
              </Button>
            </>
          ) : (
            <>
              <Card className="p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                    {selectedQuote.initials}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {selectedQuote.providerName}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {status === "done"
                        ? "Completed on 6 Oct · 11:40 AM"
                        : "Your chosen service provider"}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-600">
                    {status === "done" ? "Final cost" : "Agreed total"}
                  </span>
                  <span className="text-lg font-bold text-slate-900">
                    Rs {selectedQuote.total.toLocaleString()}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Joint replacement, seal, drain test &amp; clean-up.
                  <br />
                  Labour {selectedQuote.labour} · Parts {selectedQuote.parts} ·
                  Visit {selectedQuote.visitFee}
                </p>
              </Card>

              {status === "done" ? (
                reviewSubmitted ? (
                  <div className="rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-700">
                    Thank you! Your verified review has been saved.
                  </div>
                ) : (
                  <Button
                    type="button"
                    size="lg"
                    className="w-full"
                    onClick={() => setReviewSubmitted(true)}
                  >
                    <Star className="h-4 w-4" />
                    Leave a verified review
                  </Button>
                )
              ) : (
                <>
                  <Card className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-slate-900">
                        Latest update
                      </h3>
                      <span className="text-xs text-slate-400">
                        {SAMPLE_JOB.latestUpdate.time}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-700">
                      {SAMPLE_JOB.latestUpdate.text}
                    </p>
                    <p className="mt-2 text-xs text-slate-500">
                      {SAMPLE_JOB.latestUpdate.meta}
                    </p>
                  </Card>
                  <div className="grid grid-cols-2 gap-3">
                    <Button type="button" variant="outline" size="lg">
                      <MessageSquare className="h-4 w-4" />
                      Message
                    </Button>
                    <Button type="button" size="lg">
                      <Phone className="h-4 w-4" />
                      Call {selectedQuote.providerName.split(" ")[0]}
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </Container>
  );
}
