import Container from "../components/layout/Container";
import Card from "../components/ui/Card";

const sampleBookings = [
  {
    id: "BK-104",
    service: "Emergency Pipe Leak Repair",
    provider: "Ramesh Shrestha",
    date: "2026-12-18",
    status: "Confirmed",
    price: "NPR 1,500",
  },
  {
    id: "BK-105",
    service: "AC Servicing & Gas Refill",
    provider: "Sita Gurung",
    date: "2026-12-20",
    status: "Pending",
    price: "NPR 2,200",
  },
];

export default function Bookings() {
  return (
    <Container className="py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
        <p className="mt-1 text-sm text-slate-600">
          Track your scheduled home service appointments.
        </p>
      </div>

      <div className="grid gap-4">
        {sampleBookings.map((booking) => (
          <Card
            key={booking.id}
            className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="text-xs font-semibold text-slate-400">
                {booking.id} · {booking.date}
              </div>
              <h2 className="mt-0.5 text-base font-semibold text-slate-900">
                {booking.service}
              </h2>
              <p className="text-sm text-slate-600">
                Provider: {booking.provider}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-900">
                {booking.price}
              </span>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {booking.status}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
