import { Check } from "lucide-react";

const STEPS = [
  { id: 1, key: "requested", label: "Requested" },
  { id: 2, key: "accepted", label: "Accepted" },
  { id: 3, key: "in_progress", label: "In progress" },
  { id: 4, key: "done", label: "Done" },
];

export default function JobProgress({ currentStep = 1 }) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="mb-5 text-sm font-semibold text-slate-900">
        Job progress
      </h2>
      <div className="grid grid-cols-4 gap-2">
        {STEPS.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          return (
            <div key={step.key} className="flex flex-col items-center gap-2 text-center">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isCompleted || isActive
                    ? "bg-brand-600 text-white"
                    : "bg-cream-100 text-slate-500"
                }`}
              >
                {isCompleted ? <Check className="h-4 w-4 stroke-[2.5]" /> : step.id}
              </div>
              <span
                className={`text-xs font-medium ${
                  isCompleted || isActive ? "text-brand-700" : "text-slate-500"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
