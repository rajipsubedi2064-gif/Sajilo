import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShieldCheck,
  Star,
} from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import PageHeader from "../components/ui/PageHeader";
import { FEATURED_PROVIDERS } from "../data/marketplaceData";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const SUNDAY_DATES = new Set([4, 11, 18, 25]);

export default function ProviderProfile() {
  const { id } = useParams();
  const provider =
    FEATURED_PROVIDERS.find((p) => p.id === id) || FEATURED_PROVIDERS[0];

  const [saved, setSaved] = useState(false);
  const [selectedDay, setSelectedDay] = useState(6);
  const [selectedSlot, setSelectedSlot] = useState(provider.availableSlots[0]);

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader title="Provider profile" backTo="/services" />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-8">
          <Card className="p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-50 text-base font-bold text-brand-700">
                  {provider.initials}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {provider.name}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {provider.trade} · {provider.area}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSaved((prev) => !prev)}
                aria-label={saved ? "Remove from saved" : "Save provider"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-brand-600 transition-colors hover:bg-brand-50"
              >
                <Heart
                  className={`h-5 w-5 ${saved ? "fill-brand-600" : ""}`}
                />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-700">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>
                {provider.rating} · {provider.reviewCount} verified reviews
              </span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-slate-100 pt-5">
              <div>
                <p className="text-xl font-bold text-slate-900">
                  {provider.completedJobs}
                </p>
                <p className="text-xs text-slate-500">completed jobs</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">
                  {provider.experience}
                </p>
                <p className="text-xs text-slate-500">in the trade</p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">
                  {provider.onTime}
                </p>
                <p className="text-xs text-slate-500">on-time arrivals</p>
              </div>
            </div>
          </Card>

          <div>
            <h3 className="text-base font-bold text-slate-900">
              Skills &amp; experience
            </h3>
            <p className="mt-1.5 text-sm text-slate-600">{provider.bio}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {provider.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Recent work</h3>
              <span className="text-xs font-semibold text-brand-600">
                See all 18
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {provider.recentWork.map((work) => (
                <div key={work.title}>
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{work.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Reviews from real jobs
              </h3>
              <span className="text-xs font-semibold text-brand-600">
                All {provider.reviewCount}
              </span>
            </div>
            {provider.reviews.map((review) => (
              <Card key={review.author} className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-slate-900">
                    {review.author}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {review.rating}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-brand-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {review.job}
                </p>
              </Card>
            ))}
            <p className="mt-2.5 text-xs text-slate-500">
              Only customers with a completed Sipalu job can review.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-5 lg:col-span-4">
          <Card className="p-5">
            <h3 className="mb-3 text-base font-bold text-slate-900">Rates</h3>
            <dl className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Labour</dt>
                <dd className="font-semibold text-slate-900">
                  Rs {provider.labourRate} / hour
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Visit &amp; inspection</dt>
                <dd className="font-semibold text-slate-900">
                  Rs {provider.visitFee}
                </dd>
              </div>
            </dl>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Final job quotes include labour, parts and the visit fee.
            </p>
          </Card>

          <Card className="p-5">
            <h3 className="text-base font-bold text-slate-900">Availability</h3>
            <div className="mt-3 flex items-center justify-between text-sm font-semibold text-slate-800">
              <span>October 2026</span>
              <div className="flex gap-1 text-slate-500">
                <ChevronLeft className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-medium text-slate-400">
              {WEEKDAYS.map((day, idx) => (
                <div key={`${day}-${idx}`} className="py-1">
                  {day}
                </div>
              ))}
              <div />
              <div />
              <div />
              {DAYS.map((day) => {
                const isSunday = SUNDAY_DATES.has(day);
                const isPast = day < 6;
                const isSelected = day === selectedDay;
                const available = !isSunday && !isPast;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={!available}
                    onClick={() => setSelectedDay(day)}
                    className={`h-8 rounded-md text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-brand-600 font-bold text-white"
                        : available
                          ? "bg-brand-50 text-slate-800 hover:bg-brand-100"
                          : "cursor-not-allowed text-slate-400"
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs border border-brand-600/40 bg-brand-50" />
                Available
              </span>
              <span>Sundays off</span>
            </div>

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-800">
                Selected · {selectedDay} Oct
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {provider.availableSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      selectedSlot === slot
                        ? "bg-brand-600 text-white"
                        : "bg-brand-50 text-brand-700 hover:bg-brand-100"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <p className="mt-2.5 text-xs text-slate-500">
                Choose a time when you request your job.
              </p>
            </div>
          </Card>

          <Button
            as={Link}
            to="/post-job"
            state={{ providerName: provider.name, slot: selectedSlot }}
            size="lg"
            className="w-full"
          >
            Request a quote from {provider.name.split(" ")[0]}
          </Button>
        </div>
      </div>
    </Container>
  );
}
