import { Link, useLocation } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  const { pathname } = useLocation();
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <footer className="border-t border-slate-200/80 bg-white py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">
        <Link to="/" className="flex flex-col leading-none text-center sm:text-left">
          <span className="text-lg font-bold tracking-tight text-brand-600">
            sipalu
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-brand-600/80 uppercase">
            LOCAL SKILLS. REAL TRUST.
          </span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600">
          <a href="/#services" className="hover:text-brand-600">
            Services
          </a>
          <a href="/#how-it-works" className="hover:text-brand-600">
            How it works
          </a>
          <a href="/#for-providers" className="hover:text-brand-600">
            For providers
          </a>
          <Link to="/login" className="hover:text-brand-600">
            Sign in
          </Link>
        </nav>

        <p className="text-xs text-slate-500">Local skills. Real trust.</p>
      </Container>
    </footer>
  );
}
