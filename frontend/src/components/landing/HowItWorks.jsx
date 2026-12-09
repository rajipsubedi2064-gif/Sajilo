import Container from "../layout/Container";
import Card from "../ui/Card";

const steps = [
  {
    number: "01",
    title: "Describe the job",
    text: "Tell local providers what you need, where you're based, and when you'd like the work done.",
  },
  {
    number: "02",
    title: "Compare quotes",
    text: "Review prices, what's included, and past customer feedback before you choose.",
  },
  {
    number: "03",
    title: "Track the work",
    text: "Follow the job in one place and leave a verified review when it's complete.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 bg-white py-14 sm:py-18"
    >
      <Container>
        <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-600 uppercase">
          HOW IT WORKS
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          From request to done.
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.number} className="p-6">
              <p className="text-xs font-semibold text-brand-600">
                {step.number}
              </p>
              <h3 className="mt-3 text-base font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.text}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
