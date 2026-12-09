import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import FeatureCard from "./FeatureCard";

const services = [
  {
    title: "Plumbing",
    description: "Pipes, leaks & fixtures",
    image: "/images/service-plumbing.jpg",
  },
  {
    title: "Electrical",
    description: "Wiring, repairs & installs",
    image: "/images/service-electrical.jpg",
  },
  {
    title: "Repair & Renovation",
    description: "Walls, ceilings & more",
    image: "/images/service-renovation.jpg",
  },
  {
    title: "Appliance Repairs",
    description: "AC, washers & more",
    image: "/images/service-appliance.jpg",
  },
];

export default function Features() {
  return (
    <section id="services" className="scroll-mt-16 bg-cream-50 py-14 sm:py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-brand-600 uppercase">
              EXPLORE SERVICES
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What can we help with?
            </h2>
          </div>
          <Button
            as={Link}
            to="/register?role=customer"
            variant="outline"
            className="self-start sm:self-auto"
          >
            Browse all services
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <FeatureCard
              key={service.title}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
