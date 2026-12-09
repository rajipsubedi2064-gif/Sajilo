import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "For providers", href: "/#for-providers" },
];

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-xl font-bold tracking-tight text-brand-600">
            sipalu
          </span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-brand-600/85 uppercase">
            LOCAL SKILLS. REAL TRUST.
          </span>
        </Link>

        {!isAuthPage && (
          <>
            <nav className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 md:flex">
              {user ? (
                <>
                  <span className="text-sm text-slate-600">
                    Signed in as{" "}
                    <strong className="font-semibold text-slate-900">
                      {user.name}
                    </strong>{" "}
                    <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
                      {user.role}
                    </span>
                  </span>
                  <Button type="button" variant="outline" onClick={onLogout}>
                    Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Button as={Link} to="/login" variant="ghost">
                    Sign in
                  </Button>
                  <Button as={Link} to="/register">
                    Create account
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              className="min-h-10 rounded-lg px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
            >
              {open ? "Close" : "Menu"}
            </button>
          </>
        )}
      </Container>

      {!isAuthPage && open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              {user ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setOpen(false);
                    onLogout();
                  }}
                >
                  Sign out ({user.name})
                </Button>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="outline"
                    onClick={() => setOpen(false)}
                  >
                    Sign in
                  </Button>
                  <Button
                    as={Link}
                    to="/register"
                    onClick={() => setOpen(false)}
                  >
                    Create account
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
