import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section id="for-providers" className="scroll-mt-16 bg-white pb-16 pt-4">
      <Container className="space-y-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-900 px-8 py-9 text-white sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-100/80 uppercase">
              FOR LOCAL PROVIDERS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Put your skills to work.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-brand-100/85">
              Find local job requests, send quotes, and manage your availability.
            </p>
          </div>

          <Button
            as={Link}
            to="/register?role=provider"
            variant="light"
            className="shrink-0"
          >
            Offer a service
          </Button>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-100 bg-brand-50/70 px-8 py-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Need a hand around the house?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Create a Sipalu account to post a job and compare quotes.
            </p>
          </div>

          <Button as={Link} to="/register" className="shrink-0">
            Create account
          </Button>
        </div>
      </Container>
    </section>
  );
}
