export default function AboutPage() {
    // Optional: if you're already using lucide-react elsewhere
// import { ShieldCheck, KeyRound, FileSignature, BadgeCheck } from "lucide-react";

return (
  <section className="mx-auto max-w-5xl px-4 py-10">
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* subtle gradient top border */}
      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-teal-400" />

      <div className="prose prose-slate max-w-none p-6 sm:p-10">
        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">
          <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
            About DocSeal
          </span>
        </h1>

        <p className="!mt-0 text-slate-600">
          <strong>Trust shouldn’t be hard.</strong> We built <strong>DocSeal</strong> to make
          professional-grade document signing feel effortless. Behind the scenes it’s real
          public-key cryptography; up front, it’s a clean workflow anyone can follow.
        </p>

        {/* Feature grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="group rounded-xl border border-slate-200 p-4 transition hover:shadow">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              {/* <KeyRound className="h-5 w-5" /> */}
              <span>Create keys you control</span>
            </div>
            <p className="m-0 text-sm text-slate-600">
              Generate RSA 3072/4096 key pairs locally on the server.
            </p>
          </div>

          <div className="group rounded-xl border border-slate-200 p-4 transition hover:shadow">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              {/* <BadgeCheck className="h-5 w-5" /> */}
              <span>Get a certificate</span>
            </div>
            <p className="m-0 text-sm text-slate-600">
              Standards-based CSR → certificate → chain, ready for distribution.
            </p>
          </div>

          <div className="group rounded-xl border border-slate-200 p-4 transition hover:shadow">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              {/* <FileSignature className="h-5 w-5" /> */}
              <span>Sign your file</span>
            </div>
            <p className="m-0 text-sm text-slate-600">
              Produce a portable signature bundle that travels with the document.
            </p>
          </div>

          <div className="group rounded-xl border border-slate-200 p-4 transition hover:shadow">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              {/* <ShieldCheck className="h-5 w-5" /> */}
              <span>Verify anywhere</span>
            </div>
            <p className="m-0 text-sm text-slate-600">
              Recipients can confirm integrity and origin.
            </p>
          </div>
        </div>

        {/* Security callout */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <p className="m-0 text-sm">
            <strong>Security first:</strong> Private keys are stored only on the server and are
            never returned to the client.
          </p>
        </div>

        {/* Tech stack chips */}
        <h3 className="mt-8">Tech Stack</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
            Backend: Spring Boot 3
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
            JPA
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
            PostgreSQL
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
            Frontend: React + Vite
          </span>
          <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm">
            Tailwind CSS
          </span>
        </div>

        {/* CTA */}
        <div className="mt-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition"
          >
            Get started
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeWidth="1.5" d="M13.5 4.5L21 12l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
);


}