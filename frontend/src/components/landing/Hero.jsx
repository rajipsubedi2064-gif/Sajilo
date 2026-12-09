import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

const trustItems = [
  {
    title: "Local providers",
    description: "Find skilled help near home.",
  },
  {
    title: "Clear quotes",
    description: "Compare the scope and price before you choose.",
  },
  {
    title: "Verified reviews",
    description: "Read feedback tied to completed jobs.",
  },
];

export default function Hero() {
  return (
    <section id="top" className="bg-cream-50">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-600 uppercase">
              THE LOCAL SERVICES MARKETPLACE
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Good help,
              <br />
              close to home.
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
              Find skilled local providers, compare clear quotes, and book with
              confidence.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button as={Link} to="/register?role=customer">
                Find a service
              </Button>
              <Button as="a" href="#how-it-works" variant="outline">
                How it works
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
              <img
                src="/images/hero-plumber.jpg"
                alt="Local plumber repairing a kitchen sink faucet with a homeowner"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>

      <div className="border-y border-brand-100/80 bg-brand-50">
        <Container className="grid gap-6 py-5 sm:grid-cols-3">
          {trustItems.map((item) => (
            <div key={item.title}>
              <h2 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </Container>
      </div>
    </section>
  );
}
