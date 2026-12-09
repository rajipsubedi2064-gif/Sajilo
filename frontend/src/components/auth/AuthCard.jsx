import { Lock } from "lucide-react";
import Container from "../layout/Container";

export default function AuthCard({
  title,
  children,
  footer,
  trustNote,
}) {
  return (
    <section className="min-h-[calc(100vh-4rem)] bg-cream-50 py-10 sm:py-16">
      <Container>
        <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Good help, close to
              <br />
              home.
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              Find local skills. Compare clear quotes. Trust work you can see.
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <img
                src="/images/hero-plumber.jpg"
                alt="Local plumber repairing a kitchen sink faucet with a homeowner"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="mx-auto w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {title}
              </h2>

              <div className="mt-5">{children}</div>

              {footer && (
                <p className="mt-5 text-center text-xs text-slate-500">
                  {footer}
                </p>
              )}

              {trustNote && (
                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  <span>{trustNote}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
