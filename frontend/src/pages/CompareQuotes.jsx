import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { SAMPLE_JOB } from "../data/marketplaceData";

export default function CompareQuotes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(SAMPLE_JOB.quotes[0].id);

  const selectedQuote =
    SAMPLE_JOB.quotes.find((q) => q.id === selectedId) || SAMPLE_JOB.quotes[0];
  const jobId = id || SAMPLE_JOB.id;

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow={`${SAMPLE_JOB.title.toUpperCase()} · ${jobId}`}
        title="Compare your quotes"
        subtitle="2 quotes for the same job and preferred time. All prices below are in Nepali rupees."
        backTo={`/jobs/${jobId}`}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="p-5 sm:p-6 lg:col-span-8">
          <div className="grid grid-cols-2 gap-4">
            {SAMPLE_JOB.quotes.map((quote) => {
              const active = quote.id === selectedId;
              return (
                <button
                  key={quote.id}
                  type="button"
                  onClick={() => setSelectedId(quote.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? "border-brand-600 bg-brand-50/70 ring-1 ring-brand-600"
                      : "border-slate-200 bg-cream-50 hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-700 shadow-xs">
                      {quote.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {quote.providerName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {quote.rating} · {quote.completedJobs} jobs
                      </p>
                    </div>
                  </div>
                  <p
                    className={`mt-2.5 text-xs font-semibold ${
                      active ? "text-brand-700" : "text-slate-500"
                    }`}
                  >
                    {active ? "Selected quote" : "Tap to select"}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 divide-y divide-slate-100 text-sm">
            {[
              {
                label: "LABOUR · APPROX. 2 HOURS",
                render: (q) => `Rs ${q.labour.toLocaleString()}`,
              },
              {
                label: "PARTS · PVC JOINT & SEAL",
                render: (q) => `Rs ${q.parts.toLocaleString()}`,
              },
              {
                label: "VISIT FEE",
                render: (q) => `Rs ${q.visitFee.toLocaleString()}`,
              },
              {
                label: "TOTAL · ALL FEES INCLUDED",
                render: (q) => `Rs ${q.total.toLocaleString()}`,
                highlight: true,
              },
              { label: "INCLUDED SCOPE", render: (q) => q.scope },
              { label: "VISIT · TUE, 6 OCT", render: (q) => q.visit },
              { label: "Work guarantee", render: (q) => q.guarantee },
            ].map((row) => (
              <div key={row.label} className="py-4">
                <p className="mb-1.5 text-[10px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                  {row.label}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {SAMPLE_JOB.quotes.map((q) => (
                    <p
                      key={q.id}
                      className={
                        row.highlight
                          ? `text-xl font-bold ${
                              q.id === selectedId
                                ? "text-brand-700"
                                : "text-slate-900"
                            }`
                          : "text-sm text-slate-800"
                      }
                    >
                      {row.render(q)}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="flex items-start gap-2.5 rounded-2xl bg-brand-50 p-5 text-xs leading-relaxed text-brand-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <div>
              <p className="text-sm font-bold text-brand-700">
                Agree before anything changes
              </p>
              <p className="mt-1">
                Any extra parts or work need your approval. Both quotes are
                valid until {SAMPLE_JOB.quotesCloseAt}.
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            className="w-full"
            onClick={() =>
              navigate(`/jobs/${jobId}`, {
                state: { status: "in_progress", quote: selectedQuote },
              })
            }
          >
            Accept {selectedQuote.providerName.split(" ")[0]}&apos;s quote · Rs{" "}
            {selectedQuote.total.toLocaleString()}
          </Button>
          <p className="text-center text-xs text-slate-500">
            No payment now. Confirm the work before paying.
          </p>
        </div>
      </div>
    </Container>
  );
}
