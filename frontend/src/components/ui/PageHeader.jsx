import { ArrowLeft, MoreHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  backTo,
  rightAction,
}) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          {backTo !== undefined && (
            <button
              type="button"
              onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
              aria-label="Go back"
              className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-white hover:text-brand-700"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div>
            {eyebrow && (
              <p className="text-[11px] font-semibold tracking-[0.12em] text-brand-600 uppercase">
                {eyebrow}
              </p>
            )}
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="shrink-0">
          {rightAction ?? (
            <button
              type="button"
              aria-label="More options"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-white hover:text-slate-900"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
