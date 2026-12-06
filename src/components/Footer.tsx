import { ArrowRight, ArrowUp } from "lucide-react";
import Logo from "./Logo";

const exploreLinks = [
  { label: "Features", href: "#features" },
  { label: "Courses", href: "#courses" },
  { label: "Testimonials", href: "#testimonials" },
];

const academyLinks = [
  { label: "Pricing", href: "#pricing" },
  { label: "Get in touch", href: "#contact" },
];

function Footer() {
  return (
    <footer className="site-footer relative overflow-hidden border-t border-surface-border bg-dark-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.7fr_1fr] lg:gap-12">
          <div>
            <a href="#home" className="group inline-flex items-center gap-2.5">
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent-blue shadow-lg shadow-primary/20 transition-transform group-hover:-translate-y-0.5">
                <Logo className="h-8 w-8 text-white" />
              </span>
              <span className="text-lg font-bold tracking-tight text-text-primary">
                Sardar<span className="text-primary-light">Balnour</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-text-secondary">
              Learn modern web development through practical courses, hands-on
              projects, and a community that helps you grow.
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="text-sm font-semibold text-text-primary">Explore</h2>
            <ul className="mt-4 space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Academy">
            <h2 className="text-sm font-semibold text-text-primary">Academy</h2>
            <ul className="mt-4 space-y-3">
              {academyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-cta rounded-2xl border border-surface-border bg-surface p-5">
            <h2 className="text-sm font-semibold text-text-primary">
              Ready to start learning?
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-secondary">
              Find a course and take the next step in your coding journey.
            </p>
            <a
              href="#courses"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-light transition-colors hover:text-primary"
            >
              Browse courses
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-surface-border pt-5 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Sardar Balnour. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 self-start transition-colors hover:text-text-primary sm:self-auto"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
