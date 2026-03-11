import Link from "next/link";
import Image from "next/image";

const features = [
  {
    icon: "📝",
    title: "Post a Job in Minutes",
    description:
      "Fill in your job details — role, location, pay, and requirements. No complicated forms, just what matters.",
  },
  {
    icon: "🔳",
    title: "Get a Printable QR Flyer",
    description:
      "Instantly generate a clean, print-ready flyer with a QR code. Stick it in your window, pin it on a board — done.",
  },
  {
    icon: "📲",
    title: "Applicants Scan & Apply",
    description:
      "Job seekers scan the QR code with their phone and apply on the spot. No app downloads, no friction.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up as a vendor in under a minute. No credit card required.",
  },
  {
    number: "02",
    title: "Post your job",
    description:
      "Add your job details and let QR-Hire generate your flyer automatically.",
  },
  {
    number: "03",
    title: "Print & hire",
    description:
      "Print the flyer, place it anywhere, and start receiving applications right away.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-16 px-4 py-20 lg:flex-row lg:py-28">
        {/* Copy */}
        <div className="flex-1 text-center lg:text-left">
          <span className="inline-block rounded-full border border-primary/30 bg-primary-light px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Hiring made simple
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Hire Local Talent <br />
            <span className="text-primary">With a QR Flyer</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted lg:mx-0 mx-auto">
            Post a job, generate a printable QR flyer, and let applicants apply
            by scanning - all in minutes. No app, no complexity.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              href="/signup"
              className="rounded-lg bg-primary px-6 py-3 font-medium text-white hover:bg-primary-hover transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-border px-6 py-3 font-medium text-muted hover:text-foreground hover:border-foreground/20 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Hero image placeholder */}
        <div className="flex-1 w-full">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            <Image
              src="https://placehold.co/640x420/dbeafe/2563eb?text=QR+Flyer+Preview"
              alt="QR flyer preview"
              width={640}
              height={420}
              className="w-full object-cover"
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">
              Everything you need to hire locally
            </h2>
            <p className="mt-3 text-muted">
              From job post to printed flyer — QR-Hire handles it all.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-background p-7 hover:shadow-sm transition-shadow"
              >
                <div className="mb-4 text-4xl">{f.icon}</div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-foreground">How it works</h2>
          <p className="mt-3 text-muted">
            Three steps from signup to your first application.
          </p>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-6">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left"
            >
              {/* Step number + connector line */}
              <div className="flex items-center gap-4 w-full justify-center lg:justify-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block flex-1 h-px bg-border" />
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-1 text-sm text-muted leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Flyer mockup */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <Image
            src="https://placehold.co/1200x480/f8fafc/64748b?text=Flyer+%26+Dashboard+Mockup"
            alt="Dashboard and flyer mockup"
            width={1200}
            height={480}
            className="w-full object-cover"
            unoptimized
          />
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="bg-primary">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold text-white">
            Ready to hire smarter?
          </h2>
          <p className="mt-3 text-primary-light">
            Join vendors already using QR-Hire to find great local talent.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3 font-semibold text-primary hover:bg-primary-light transition-colors"
          >
            Create Your Free Account
          </Link>
        </div>
      </section>
    </div>
  );
}
