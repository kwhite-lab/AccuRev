import { useEffect } from "react";

export default function AccuRevMedicalWebsite() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-gradient-to-r from-teal-700 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-bold tracking-tight">AccuRev Medical</div>
            <div className="text-sm text-teal-100">ProfitFix for Urgent Care Revenue Recovery</div>
          </div>
          <a
            href="#contact"
            className="rounded-2xl bg-white px-5 py-2.5 font-semibold text-blue-700 shadow transition hover:shadow-md"
          >
            Book an Audit
          </a>
        </div>
      </header>

      <main>
        <section className="bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:py-24">
            <div>
              <div className="mb-5 inline-flex items-center rounded-full bg-teal-100 px-4 py-1.5 text-sm font-medium text-teal-800">
                3–5 Day Urgent Care Revenue Audit
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight lg:text-5xl">
                Recover $20K–$100K+ in missed urgent care revenue without adding staff.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                AccuRev Medical helps urgent care clinics uncover workflow breakdowns, missed CPT coding opportunities,
                and denied claims that were never appealed.
              </p>

              <div className="mt-6 rounded-2xl bg-slate-100 p-4">
                <div className="font-semibold">Led by Ms. K. White, RN, BSN</div>
                <div className="mt-1 text-sm text-slate-600">
                  10+ years in clinical informatics improving healthcare workflows, documentation, and revenue capture systems.
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="rounded-2xl bg-teal-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-teal-700"
                >
                  Book Call
                </a>
                <a
                  href="#services"
                  className="rounded-2xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-slate-400"
                >
                  See What We Fix
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-2xl font-bold text-blue-700">+25%</div>
                  <div className="mt-1 text-sm text-slate-600">Increase in captured revenue</div>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-2xl font-bold text-blue-700">30–60%</div>
                  <div className="mt-1 text-sm text-slate-600">Denials recovered after audit</div>
                </div>
                <div className="rounded-2xl bg-slate-100 p-4">
                  <div className="text-2xl font-bold text-blue-700">3–5 Days</div>
                  <div className="mt-1 text-sm text-slate-600">Fast audit turnaround</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl lg:p-8">
                <div className="text-sm font-semibold uppercase tracking-wide text-teal-700">What the audit reviews</div>
                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="font-semibold">Workflow Issues</div>
                    <div className="mt-1 text-sm text-slate-600">Front desk to billing gaps causing missed charges.</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="font-semibold">Missed CPT Codes</div>
                    <div className="mt-1 text-sm text-slate-600">Coding and documentation gaps reducing reimbursement.</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="font-semibold">Denial Appeals</div>
                    <div className="mt-1 text-sm text-slate-600">Unworked denials that can be recovered.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-slate-50 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">Exactly what we fix inside your clinic</h2>
              <p className="mt-4 text-lg text-slate-600">
                We focus on the specific breakdowns that cause urgent cares to miss revenue every day.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold">Broken Workflow</h3>
                <ul className="mt-4 space-y-2 text-slate-600">
                  <li>• Delays between front desk, providers, and billing</li>
                  <li>• Charges not captured during patient visits</li>
                  <li>• Inconsistent handoffs causing missed follow-ups</li>
                </ul>
                <p className="mt-4 text-sm text-slate-500">Result: Visits completed but revenue not fully captured.</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold">Missed CPT Revenue</h3>
                <ul className="mt-4 space-y-2 text-slate-600">
                  <li>• Undercoding or incomplete documentation</li>
                  <li>• Billable services not being coded</li>
                  <li>• Lack of awareness of CPT opportunities</li>
                </ul>
                <p className="mt-4 text-sm text-slate-500">Result: You’re seeing patients but leaving money on the table.</p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h3 className="text-xl font-semibold">Unworked Denials</h3>
                <ul className="mt-4 space-y-2 text-slate-600">
                  <li>• Denials not tracked or followed up</li>
                  <li>• Appeals not submitted or delayed</li>
                  <li>• No clear denial management process</li>
                </ul>
                <p className="mt-4 text-sm text-slate-500">Result: Revenue is written off that could have been recovered.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
              <div className="text-sm font-semibold uppercase tracking-wide text-teal-700">Case Study</div>
              <h3 className="mt-3 text-2xl font-bold">Urgent Care Clinic – Revenue Recovery in 30 Days</h3>
              <p className="mt-4 leading-7 text-slate-600">
                A mid-volume urgent care clinic was experiencing revenue loss due to missed CPT codes, inconsistent workflow,
                and unworked denials.
              </p>
              <ul className="mt-4 space-y-2 text-slate-700">
                <li>• Identified 18% of visits with missed CPT opportunities</li>
                <li>• Recovered 40% of previously unworked denials</li>
                <li>• Improved billing workflow efficiency within 2 weeks</li>
              </ul>
              <div className="mt-6 text-lg font-semibold text-blue-700">Result: +$42,000 recovered in 30 days</div>
            </div>
          </div>
        </section>

        <section className="bg-teal-700 text-white py-12">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <h3 className="text-2xl font-bold">See where your clinic may be losing revenue</h3>
            <p className="mt-3 text-teal-100">We’ll identify missed CPTs, workflow gaps, and denial opportunities in just a few days.</p>
            <a href="#contact" className="mt-6 inline-block bg-white text-teal-700 font-semibold px-8 py-3 rounded-2xl shadow hover:shadow-md transition">
              Book Your Audit
            </a>
          </div>
        </section>

        <section className="bg-slate-50 py-12">
          <div className="mx-auto max-w-5xl px-6 text-center">
            <p className="mx-auto max-w-3xl text-lg text-slate-700">
              After your audit, we offer implementation support for an additional fee (typically $2,000–$5,000+ depending on clinic size and scope) to fix workflow gaps, optimize CPT capture, and recover denied revenue.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 lg:py-20">
          <div className="mx-auto max-w-5xl px-6 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-lg font-medium text-slate-800">“We recovered over $28K in 6 weeks after fixing missed CPT codes and tightening our workflow.”</p>
              <div className="mt-3 text-sm text-slate-600">Practice Manager • Urgent Care</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-lg font-medium text-slate-800">“Denials we used to write off are now being recovered consistently—huge difference in monthly revenue.”</p>
              <div className="mt-3 text-sm text-slate-600">Billing Supervisor • Urgent Care</div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-lg font-medium text-slate-800">“Simple process, clear fixes, and immediate impact on collections.”</p>
              <div className="mt-3 text-sm text-slate-600">Operations Director • Urgent Care</div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 bg-white py-16 lg:py-20">
  <div className="mx-auto max-w-5xl px-6">

    {/* Headline + Trust */}
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold lg:text-4xl">
        Find Out Exactly How Much Revenue Your Clinic Is Losing in 3–5 Days
      </h2>
      <p className="mt-4 text-lg text-slate-600">
        No obligation. No disruption to your workflow. We pinpoint missed CPTs, workflow leaks, and recoverable denials.
      </p>

      {/* Micro proof */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-slate-600">
        <span className="bg-slate-100 px-4 py-2 rounded-full">✔ Avg. +$20K–$100K identified</span>
        <span className="bg-slate-100 px-4 py-2 rounded-full">✔ 3–5 day turnaround</span>
        <span className="bg-slate-100 px-4 py-2 rounded-full">✔ No added staff required</span>
      </div>
    </div>

    {/* Form Card */}
    <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-lg md:p-10">

      {/* Urgency */}
      <div className="mb-6 text-center">
        <div className="inline-block bg-teal-100 text-teal-800 text-sm font-semibold px-4 py-1.5 rounded-full">
          Limited audits accepted weekly
        </div>
        <p className="mt-3 text-sm text-slate-600">
          We only onboard a small number of clinics to ensure high-impact results.
        </p>
      </div>

      {/* HubSpot Form */}
      <div id="hubspot-form-container" className="space-y-5">
        <div
          className="hs-form-frame"
          data-region="na2"
          data-form-id="670c91ac-069d-4861-88d9-3f1bcac672ef"
          data-portal-id="245959455"
        ></div>
      </div>

      {/* Risk Reversal */}
      <div className="mt-6 text-center text-sm text-slate-600">
        No long-term contracts. Clear findings. Actionable fixes.
      </div>

      {/* Secondary CTA */}
      <div className="mt-6 text-center">
        <a
          href="#"
          className="inline-block text-sm font-semibold text-teal-700 hover:underline"
        >
          Prefer to talk first? Book a quick call instead →
        </a>
      </div>
    </div>

  </div>
</section>

      </main>
    </div>
  );
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js-na2.hsforms.net/forms/embed/245959455.js";
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);
}
