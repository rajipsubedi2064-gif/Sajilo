import { useState } from "react";
import { Bell, ChevronLeft, ChevronRight, Lock, Pencil, Plus } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import PageHeader from "../components/ui/PageHeader";
import { useAuth } from "../hooks/useAuth";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const SUNDAY_DATES = new Set([4, 11, 18, 25]);

export default function Availability() {
  const { user } = useAuth();
  const [selectedDay, setSelectedDay] = useState(6);
  const [isPublic, setIsPublic] = useState(true);

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow={`${(user?.name || "Ramesh Karki").toUpperCase()} · PROVIDER`}
        title="Your availability"
        rightAction={
          <button
            type="button"
            aria-label="Notifications"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-brand-50"
          >
            <Bell className="h-4 w-4" />
          </button>
        }
      />

      <div className="mb-5 flex max-w-2xl items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Public calendar · visible to customers
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={isPublic}
          onClick={() => setIsPublic((prev) => !prev)}
          className={`relative h-6 w-11 rounded-full transition-colors ${
            isPublic ? "bg-brand-600" : "bg-slate-300"
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
              isPublic ? "left-[22px]" : "left-0.5"
            }`}
          />
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between text-sm font-bold text-slate-900">
              <span>October 2026</span>
              <div className="flex gap-2 text-slate-500">
                <ChevronLeft className="h-4 w-4" />
                <ChevronRight className="h-4 w-4" />
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center text-xs font-medium text-slate-400">
              {WEEKDAYS.map((d, i) => (
                <div key={`${d}-${i}`} className="py-1">
                  {d}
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
                    onClick={() => setSelectedDay(day)}
                    className={`relative flex h-10 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-brand-600 text-white"
                        : available
                          ? "bg-brand-50 text-slate-800 hover:bg-brand-100"
                          : "text-slate-400 hover:bg-slate-100"
                    }`}
                  >
                    {day}
                    {(day === 5 || day === 6) && (
                      <span
                        className={`absolute bottom-1 h-1 w-1 rounded-full ${
                          isSelected ? "bg-white" : "bg-brand-600"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-xs border border-brand-600/40 bg-brand-50" />
                Available
              </span>
              <span>Sundays off</span>
            </div>
          </Card>
          <p className="mt-3 text-xs text-slate-500">
            Accepted jobs reserve their slots automatically. Message the
            customer before rescheduling a booking.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">
              Day · {selectedDay} October
            </h2>
            <span className="text-xs font-semibold text-brand-600">
              Edit day
            </span>
          </div>

          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                Booked · 10 AM–12 PM
              </span>
              <Lock className="h-4 w-4 text-slate-400" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              Fix kitchen sink leak
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Maya Shrestha · Ward 10 · SP-1042
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
              <span className="text-slate-600">Confirmed quote</span>
              <span className="font-bold text-slate-900">Rs 1,450</span>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Available hours
              </h3>
              <Pencil className="h-4 w-4 text-brand-600" />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                9 AM–10 AM
              </span>
              <span className="rounded-lg bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                2 PM–5 PM
              </span>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">
              12–2 PM blocked for break &amp; travel
            </p>
          </Card>

          <button
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-brand-700 shadow-xs transition-colors hover:bg-brand-50"
          >
            <Plus className="h-4 w-4" />
            Block time or add availability
          </button>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Weekly schedule
              </h3>
              <span className="text-xs font-semibold text-brand-600">Edit</span>
            </div>
            <p className="mt-2 text-sm text-slate-800">
              Monday–Saturday · 9 AM–5 PM
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Sunday off · 12–2 PM break each day
            </p>
          </Card>
        </div>
      </div>
    </Container>
  );
}
