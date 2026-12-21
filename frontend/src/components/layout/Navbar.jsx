import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Calendar,
  ClipboardList,
  FileText,
  Heart,
  Inbox,
  Menu,
  Search,
  ShieldCheck,
  User,
  Wallet,
  X,
} from "lucide-react";
import Container from "./Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

const publicLinks = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "For providers", href: "/#for-providers" },
];

function getAppNavLinks(role) {
  if (role === "provider") {
    return [
      { label: "Requests", to: "/dashboard", icon: Inbox },
      { label: "Calendar", to: "/availability", icon: Calendar },
      { label: "Services", to: "/services", icon: Wallet },
      { label: "Uploads", to: "/documents", icon: FileText },
      { label: "Account", to: "/profile", icon: User },
    ];
  }
  if (role === "admin") {
    return [
      { label: "Explore", to: "/services", icon: Search },
      { label: "My jobs", to: "/bookings", icon: ClipboardList },
      { label: "Uploads", to: "/documents", icon: FileText },
      { label: "Users", to: "/admin/users", icon: ShieldCheck },
      { label: "Account", to: "/profile", icon: User },
    ];
  }
  return [
    { label: "Explore", to: "/services", icon: Search },
    { label: "My jobs", to: "/bookings", icon: ClipboardList },
    { label: "Uploads", to: "/documents", icon: FileText },
    { label: "Saved", to: "/providers/ramesh-karki", icon: Heart },
    { label: "Account", to: "/profile", icon: User },
  ];
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isAuthPage = pathname === "/login" || pathname === "/register";
  const appLinks = user ? getAppNavLinks(user.role) : [];

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex flex-col leading-none">
          <span className="text-xl font-bold tracking-tight text-brand-600">
            sipalu
          </span>
          {!user && (
            <span className="mt-0.5 text-[9px] font-semibold tracking-[0.14em] text-brand-600/85 uppercase">
              LOCAL SKILLS. REAL TRUST.
            </span>
          )}
        </Link>

        {!isAuthPage && !user && (
          <>
            <nav className="hidden items-center gap-7 md:flex">
              {publicLinks.map((link) => (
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
              <Button as={Link} to="/login" variant="ghost">
                Sign in
              </Button>
              <Button as={Link} to="/register">
                Create account
              </Button>
            </div>
          </>
        )}

        {!isAuthPage && user && (
          <nav
            aria-label="Workspace navigation"
            className="hidden items-center gap-1.5 md:flex"
          >
            {appLinks.map(({ label, to, icon: Icon }) => {
              const active =
                pathname === to ||
                (to === "/bookings" && pathname.startsWith("/jobs"));
              return (
                <Link
                  key={to}
                  to={to}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-brand-50 font-semibold text-brand-700"
                      : "text-slate-600 hover:bg-cream-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
        )}

        {!isAuthPage && (
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        )}
      </Container>

      {!isAuthPage && open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {user ? (
              <>
                {appLinks.map(({ label, to, icon: Icon }) => {
                  const active = pathname === to;
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${
                        active
                          ? "bg-brand-50 font-semibold text-brand-700"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </Link>
                  );
                })}
                <div className="mt-2 border-t border-slate-100 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                  >
                    Sign out
                  </Button>
                </div>
              </>
            ) : (
              <>
                {publicLinks.map((link) => (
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
                </div>
              </>
            )}
          </Container>
        </div>
      )}
    </header>
  );
}
